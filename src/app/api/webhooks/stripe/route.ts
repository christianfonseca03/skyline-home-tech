import Stripe from "stripe";
import { buffer } from "stream/consumers";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export const runtime = {
  api: {
    bodyParser: false,
  },
};

export async function POST(req: any) {
  const { prisma } = await import("@/lib/prisma");

  const rawBody = await buffer(req.body);
  const sig = req.headers.get("stripe-signature");

  if (
    !process.env.STRIPE_SECRET_KEY ||
    !process.env.STRIPE_WEBHOOK_SECRET
  ) {
    console.error("Missing environment variables");
    return Response.json(
      { error: "Missing environment variables" },
      { status: 500 }
    );
  }

  if (!sig) {
    console.error("Missing Stripe signature header");
    return Response.json(
      { error: "Missing Stripe signature header" },
      { status: 400 }
    );
  }

  try {
    let event;
    try {
      event = stripe.webhooks.constructEvent(
        rawBody,
        sig!,
        process.env.STRIPE_WEBHOOK_SECRET!
      );
    } catch (err: any) {
      console.error("Error verifying webhook:", err.message);
      return Response.json(
        { error: "Webhook verification failed" },
        { status: 400 }
      );
    }

    console.log("Event received:", event);

    switch (event.type) {
      case "checkout.session.completed":
        console.log("Handling event: checkout.session.completed");
        const session = event.data.object;

        if (
          session.mode === "subscription" &&
          session.payment_status === "paid" &&
          session.metadata
        ) {
          const userId = session.metadata.clerk_user_id;
          await prisma.client.update({
            where: { clerk_user_id: userId },
            data: { member: true, became_member: new Date() },
          });
        } else if (
          session.mode === "payment" &&
          session.payment_status === "paid" &&
          session.metadata
        ) {
          const clientId = session.metadata.client_id;
          const price = session.metadata.fullPrice;
          const items = session.metadata.items;
          const duration = session.metadata.duration;

          console.log("Payment metadata:", {
            clientId,
            price,
            items,
            duration,
          });

          const parsedItems = JSON.parse(items);
          await prisma.order.create({
            data: {
              client_id: Number(clientId),
              order_date: new Date(),
              total_value: Number(price),
              items: parsedItems,
              status: "Pending",
              duration: Math.round(Number(duration)),
            },
          });
        }
        break;

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return Response.json({});
  } catch (err: any) {
    console.error("Webhook processing error:", err.message);
    return Response.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}
