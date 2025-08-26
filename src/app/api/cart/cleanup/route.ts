import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireClient } from "@/lib/cart";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const client = await requireClient();

    // Busca todos os carrinhos abertos para este cliente
    const openCarts = await prisma.order.findMany({
      where: { client_id: client.id, status: "Cart" },
      orderBy: { order_date: "desc" },
    });

    if (openCarts.length <= 1) {
      return NextResponse.json({
        message: "No duplicate carts found",
        cartCount: openCarts.length,
      });
    }

    // Mantém apenas o carrinho mais recente
    const [latestCart, ...oldCarts] = openCarts;

    // Remove os carrinhos antigos
    const deleteResult = await prisma.order.deleteMany({
      where: {
        id: { in: oldCarts.map((cart) => cart.id) },
      },
    });

    return NextResponse.json({
      message: "Duplicate carts cleaned up",
      deletedCount: deleteResult.count,
      remainingCartId: latestCart.id,
      cartCount: openCarts.length,
    });
  } catch (e: any) {
    const msg = e?.message || "Internal error";
    const status =
      msg === "Not authenticated"
        ? 401
        : msg === "Client not registered"
        ? 403
        : 500;
    return NextResponse.json({ error: msg }, { status });
  }
}
