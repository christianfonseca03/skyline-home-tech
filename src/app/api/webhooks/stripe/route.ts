import Stripe from "stripe";
import { headers } from "next/headers";
import { buffer } from "stream/consumers";

const endpointSecret =
  "whsec_c3ba29b30420f1a01d2470f830d4db045da2302fd94d9e71d6efeb7f30714635"!;

const stripe = new Stripe(process.env.STRIPE_SECRET_TEST_KEY!);

export async function POST(req: any) {
  const { prisma } = await import("@/lib/prisma");

  const rawBody = await buffer(req.body);
  const sig = req.headers.get("stripe-signature");
  try {
    let event;
    try {
      event = stripe.webhooks.constructEvent(rawBody, sig!, endpointSecret);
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
