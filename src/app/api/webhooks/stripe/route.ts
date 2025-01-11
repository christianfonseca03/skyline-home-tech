import Stripe from "stripe";
import { buffer } from "stream/consumers";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: any) {
  const { prisma } = await import("@/lib/prisma");

  const rawBody = await buffer(req.body);
  const sig = req.headers.get("stripe-signature");
  try {
    let event;
    try {
      event = stripe.webhooks.constructEvent(
        rawBody,
        sig!,
        process.env.STRIPE_WEBHOOK_SECRET!
      );
    } catch (err: any) {
      return Response.json({ error: "Webhook Error" });
    }
    switch (event.type) {
      case "checkout.session.completed":
        if (
          event.data.object.mode === "subscription" &&
          event.data.object.payment_status === "paid" &&
          event.data.object.metadata
        ) {
          const userId = event.data.object.metadata.clerk_user_id;
          await prisma.client.update({
            where: {
              clerk_user_id: userId,
            },
            data: {
              member: true,
              became_member: new Date(),
            },
          });
        } else if (
          event.data.object.mode === "payment" &&
          event.data.object.payment_status === "paid" &&
          event.data.object.metadata
        ) {
          const clientId = event.data.object.metadata.client_id;
          const price = event.data.object.metadata.fullPrice;
          const items = event.data.object.metadata.items;
          const duration = event.data.object.metadata.duration;
          const parsedItems = JSON.parse(items);
          await prisma.order.create({
            data: {
              client_id: Number(clientId),
              order_date: new Date(),
              total_value: Number(price),
              items: parsedItems,
              status: "Pending",
              ...(duration ? { duration: Number(duration) } : {}),
            },
          });
        }
        break;
      default:
        console.log(`unhandled event type ${event.type}`);
    }
    return Response.json({});
  } catch (e) {
    return Response.json({ error: "webhook error" });
  }
}
