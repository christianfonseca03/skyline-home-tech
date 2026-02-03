import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  requireClient,
  getOrCreateOpenCart,
  getOpenCart,
  recalc,
  CartItem,
} from "@/lib/cart";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const client = await requireClient();
    const cart = await getOpenCart(client.id);
    if (!cart) {
      return NextResponse.json({
        items: [],
        total_value: 0,
        duration: 0,
        status: "Cart",
      });
    }
    return NextResponse.json({
      id: cart.id,
      items: cart.items ?? [],
      total_value: cart.total_value ?? 0,
      duration: cart.duration ?? 0,
      status: cart.status,
    });
  } catch (e: any) {
    const msg = e?.message || "Unauthorized";
    const status =
      msg === "Not authenticated"
        ? 401
        : msg === "Client not registered"
        ? 403
        : 500;
    return NextResponse.json({ error: msg }, { status });
  }
}

type Body =
  | { action: "add"; item: Omit<CartItem, "quantity"> }
  | { action: "inc"; id: number }
  | { action: "dec"; id: number }
  | { action: "remove"; id: number }
  | { action: "clear" };

export async function POST(req: Request) {
  try {
    const client = await requireClient();
    const body = (await req.json()) as Body;

    let cart = await getOpenCart(client.id);
    let items: CartItem[] = (cart?.items as CartItem[]) ?? [];

    switch (body.action) {
      case "add": {
        if (!cart) {
          cart = await getOrCreateOpenCart(client.id);
          items = [];
        }
        const n = body.item;
        const idx = items.findIndex((i) => i.id === n.id);
        if (idx >= 0) {
          items[idx].quantity += 1;
        } else {
          items.push({ ...n, quantity: 1 });
        }
        break;
      }
      case "inc": {
        if (!cart) {
          return NextResponse.json({ error: "No open cart" }, { status: 400 });
        }
        const id = (body as any).id;
        items = items.map((i) =>
          i.id === id ? { ...i, quantity: i.quantity + 1 } : i
        );
        break;
      }
      case "dec": {
        if (!cart) {
          return NextResponse.json({ error: "No open cart" }, { status: 400 });
        }
        const id = (body as any).id;
        items = items
          .map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i))
          .filter((i) => i.quantity > 0);
        break;
      }
      case "remove": {
        if (!cart) {
          return NextResponse.json({ error: "No open cart" }, { status: 400 });
        }
        const id = (body as any).id;
        items = items.filter((i) => i.id !== id);
        break;
      }
      case "clear": {
        if (!cart) {
          return NextResponse.json({
            items: [],
            total_value: 0,
            duration: 0,
            status: "Cart",
          });
        }
        items = [];
        break;
      }
      default:
        return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }

    const { total, duration } = recalc(items);

    const updated = await prisma.order.update({
      where: { id: cart!.id },
      data: { items, total_value: total, duration },
    });

    return NextResponse.json({
      id: updated.id,
      items: updated.items,
      total_value: updated.total_value,
      duration: updated.duration,
      status: updated.status,
    });
  } catch (e: any) {
    const msg = e?.message || "Internal error";
    const status =
      e?.code === "P2025"
        ? 404
        : msg === "Not authenticated"
        ? 401
        : msg === "Client not registered"
        ? 403
        : 500;
    return NextResponse.json({ error: msg }, { status });
  }
}
