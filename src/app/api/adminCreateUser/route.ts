export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { prisma } = await import("@/lib/prisma");
  const memberExpireDate = new Date();
  memberExpireDate.setMonth(memberExpireDate.getMonth() + 12);
  const freeTrialExpireDate = new Date();
  freeTrialExpireDate.setMonth(freeTrialExpireDate.getMonth() + 3);

  try {
    const { name, email, phone, hasXfinity, allowContact, address, freeTrial } =
      await request.json();
    console.log(
      name,
      email,
      phone,
      hasXfinity,
      allowContact,
      address,
      freeTrial,
      "dados do novo usuário"
    );

    if (!name || !email || !phone) {
      return new Response(
        JSON.stringify({ error: "Name, email, and phone are required" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
    const newUser = await prisma.client.create({
      data: {
        name,
        email,
        address: address,
        cellphone: phone,
        member: true,
        promotion: allowContact,
        xfinityTV: hasXfinity,
        became_member: new Date(),
        member_expire_date: freeTrial ? freeTrialExpireDate : memberExpireDate,
      },
    });

    return new Response(JSON.stringify(newUser), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Erro ao criar usuário:", error);

    return new Response(JSON.stringify({ error: "Erro ao criar usuário" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
