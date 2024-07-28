export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { prisma } = await import("@/lib/prisma");
  const user = await prisma.client.findUnique({
    where: {
      clerk_user_id: params.id,
    },
  });

  return Response.json(user);
}
