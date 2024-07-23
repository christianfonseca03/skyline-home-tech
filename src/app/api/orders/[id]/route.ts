import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const user = await prisma.client.findUnique({
    where: {
      clerk_user_id: params.id,
    },
  });

  const orders = await prisma.order.findMany({
    where: {
      id: user?.id,
    },
  });
  return Response.json(orders);
}
