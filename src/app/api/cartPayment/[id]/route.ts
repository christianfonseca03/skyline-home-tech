export async function POST(
  request: Request,
  { params }: { params: { id: number } }
) {
  const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
  const { cartItems, cartPrice, cartDuration }: { cartItems: any[]; cartPrice: number, cartDuration: number } =
    await request.json();

  const lineItems = cartItems.map(
    (item: { id: number; name: string; price: number; quantity: number }) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    })
  );
  const session = await stripe.checkout.sessions.create({
    success_url: "https://www.skylinehometech.com/appointment",
    line_items: lineItems,
    mode: "payment",
    payment_method_types: ["card"],
    consent_collection: {
      promotions: "auto",
    },
    metadata: {
      client_id: params.id,
      items: JSON.stringify(cartItems),
      fullPrice: cartPrice,
      duration: cartDuration
    },
  });
  return new Response(JSON.stringify(session));
}
