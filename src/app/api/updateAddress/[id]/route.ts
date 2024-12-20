export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { prisma } = await import("@/lib/prisma");
  try {
    const { address } = await request.json();
    console.log(address, "endereçooo");

    const user = await prisma.client.findUnique({
      where: {
        clerk_user_id: params.id,
      },
    });

    if (!user || !user.clerk_user_id) {
      return new Response(JSON.stringify({ error: "Usuário não encontrado" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    const updatedAddress = await prisma.client.update({
      where: {
        clerk_user_id: user.clerk_user_id,
      },
      data: {
        address: address || user.address,
      },
    });

    return new Response(JSON.stringify(updatedAddress), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Erro ao atualizar usuário:", error);

    return new Response(
      JSON.stringify({ error: "Erro ao atualizar usuário" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
