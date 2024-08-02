export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const stripe = require("stripe")(process.env.STRIPE_SECRET_TEST_KEY);
  const session = await stripe.checkout.sessions.create({
    success_url: "http://localhost:3000/membership",
    line_items: [
      {
        price: "price_1PiivaRtu34R8IRXVbkPDcs4",
        quantity: 1,
      },
    ],
    mode: "subscription",
    payment_method_types: ["card"],
    metadata: {
      clerk_user_id: params.id,
    },
  });
  return new Response(JSON.stringify(session));
}
