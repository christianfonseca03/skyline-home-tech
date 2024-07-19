import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  console.log({ id: params.id });
  const user = await prisma.client.findUnique({
    where: {
      clerk_user_id: params.id,
    },
  });

  const isMember = user?.member ?? false;

  return Response.json({ isMember });
}
