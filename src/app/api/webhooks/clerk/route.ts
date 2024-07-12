"use client";

import { WebhookEvent } from "@clerk/nextjs/server";
import { prisma } from "../../../../lib/prisma";

export async function POST(request: Request) {
  const payload: WebhookEvent = await request.json();
  if (payload.type !== "user.created")
    return new Response("not a new user", { status: 200 });
  const email = payload.data.email_addresses[0].email_address;
  await prisma.client.create({
    data: {
      clerk_user_id: payload.data.id,
      name: `${payload.data.first_name} ${payload.data.last_name}`,
      email: email,
      cellphone: payload.data.phone_numbers[0].phone_number,
    },
  });
  return new Response("user created", { status: 200 });
}
