export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { prisma } = await import("@/lib/prisma");

  // Mantemos a assinatura atual, mas não criamos pedido aqui.
  // O pedido será finalizado apenas após o agendamento, na sucessPage.
  const _ = await request.json();

  const id = Number(params.id);
  if (isNaN(id)) {
    return new Response(JSON.stringify({ error: "ID inválido" }), {
      status: 400,
    });
  }

  const user = await prisma.client.findUnique({
    where: { id },
  });

  // Retornando um objeto JSON com a URL para a página de agendamento
  return Response.json({ 
    url: "/appointment" 
  });
}
