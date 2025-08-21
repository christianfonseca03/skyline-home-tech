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
  const existing = await prisma.order.findFirst({
    where: { client_id: clientId, status: "Cart" },
  });
  if (existing) return existing;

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
