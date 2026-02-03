import { auth } from "@clerk/nextjs/server";
import { prisma } from "./prisma";

export async function requireClient() {
  const { userId } = auth();
  if (!userId) throw new Error("Not authenticated");

  const client = await prisma.client.findUnique({
    where: { clerk_user_id: userId },
  });

  if (!client) {
    // Mantemos explícito para facilitar debug/logs caso falte o “sync” do usuário
    throw new Error("Client not registered");
  }

  return client;
}

export async function getOrCreateOpenCart(clientId: number) {
  // Primeiro, vamos pegar todos os carrinhos abertos para este cliente
  const openCarts = await prisma.order.findMany({
    where: { client_id: clientId, status: "Cart" },
    orderBy: { order_date: "desc" },
  });

  if (openCarts.length === 0) {
    // Se não há carrinhos, cria um novo
    return prisma.order.create({
      data: {
        client_id: clientId,
        items: [],
        total_value: 0,
        duration: 0,
        status: "Cart",
      },
    });
  }

  if (openCarts.length === 1) {
    // Se há apenas um carrinho, retorna ele
    return openCarts[0];
  }

  // Se há múltiplos carrinhos, mantém apenas o mais recente e remove os outros
  const [latestCart, ...oldCarts] = openCarts;

  // Remove os carrinhos antigos
  if (oldCarts.length > 0) {
    await prisma.order.deleteMany({
      where: {
        id: { in: oldCarts.map((cart) => cart.id) },
      },
    });
  }

  return latestCart;
}

export async function getOpenCart(clientId: number) {
  const openCarts = await prisma.order.findMany({
    where: { client_id: clientId, status: "Cart" },
    orderBy: { order_date: "desc" },
  });
  return openCarts[0] ?? null;
}

export type CartItem = {
  id: number;
  name: string;
  price: number | string;
  quantity: number;
  duration: number;
};

export function recalc(items: CartItem[]) {
  const total = items.reduce((sum, it) => {
    const p = typeof it.price === "string" ? parseFloat(it.price) : it.price;
    return sum + p * it.quantity;
  }, 0);
  const duration = items.reduce((sum, it) => {
    const d = it.duration ? Math.ceil(it.duration) : 0;
    return sum + d * it.quantity;
  }, 0);
  return { total: Number(total.toFixed(2)), duration };
}
