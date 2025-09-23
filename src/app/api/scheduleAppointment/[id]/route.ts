export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { prisma } = await import("@/lib/prisma");

  const {
    cartItems,
    cartPrice,
    cartDuration,
  }: { cartItems: any[]; cartPrice: number; cartDuration: number } =
    await request.json();

  const id = Number(params.id);
  if (isNaN(id)) {
    return new Response(JSON.stringify({ error: "ID inválido" }), {
      status: 400,
    });
  }

  const user = await prisma.client.findUnique({
    where: { id },
  });

  await prisma.order.create({
    data: {
      client_id: id,
      order_date: new Date(),
      total_value: cartPrice,
      items: cartItems,
      status: "Scheduled",
      duration: Math.round(cartDuration),
    },
  });

  // Retornando um objeto JSON com a URL para a página de agendamento
  return Response.json({ 
    url: "/appointment" 
  });
}
