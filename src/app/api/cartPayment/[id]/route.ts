export async function POST(
  request: Request,
  { params }: { params: { id: number } }
) {
  const stripe = require("stripe")(process.env.STRIPE_SECRET_TEST_KEY);
  const { cartItems, cartPrice }: { cartItems: any[]; cartPrice: number } =
    await request.json();
  console.log(cartItems, "vamo ve qual foi");
  console.log(cartPrice, "preço");
  const lineItems = cartItems.map(
    (item: { id: number; name: string; price: number; quantity: number }) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    })
  );
  const session = await stripe.checkout.sessions.create({
    success_url: "http://localhost:3000/myAccount",
    line_items: lineItems,
    mode: "payment",
    payment_method_types: ["card"],
    metadata: {
      client_id: params.id,
      items: JSON.stringify(cartItems),
      fullPrice: cartPrice
    },
  });
  return new Response(JSON.stringify(session));
}
