import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireClient, getOpenCart } from "@/lib/cart";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const client = await requireClient();
    const cart = await getOpenCart(client.id);

    if (!cart) {
      return NextResponse.json(
        { error: "No open cart to finalize" },
        { status: 400 }
      );
    }
    const items = (cart.items as any[]) ?? [];
    if (!items.length) {
      return NextResponse.json(
        { error: "Cart is empty" },
        { status: 400 }
      );
    }

    const updated = await prisma.order.update({
      where: { id: cart.id },
      data: {
        status: "Scheduled",
        order_date: new Date(),
      },
    });

    return NextResponse.json({
      id: updated.id,
      items: updated.items,
      total_value: updated.total_value,
      duration: updated.duration,
      status: updated.status,
      order_date: updated.order_date,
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
