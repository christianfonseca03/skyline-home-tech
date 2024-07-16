import { WebhookEvent } from "@clerk/nextjs/server";
import { headers } from "next/headers";
import { Webhook } from "svix";

const webhookSecret = process.env.CLERK_WEBHOOK_SECRET!;

async function validateRequest(request: Request) {
  const payloadString = await request.text();
  const headerPayload = headers();

  const svixHeaders = {
    "svix-id": headerPayload.get("svix-id")!,
    "svix-timestamp": headerPayload.get("svix-timestamp")!,
    "svix-signature": headerPayload.get("svix-signature")!,
  };

  const wh = new Webhook(webhookSecret);
  return wh.verify(payloadString, svixHeaders) as WebhookEvent;
}

export async function POST(request: Request) {
  const { type, data } = await validateRequest(request);
  const { prisma } = await import("@/lib/prisma");

  if (type === "user.created") {
    try {
      await prisma.client.create({
        data: {
          clerk_user_id: data.id,
          name: `${data.first_name} ${data.last_name}`,
          email: data.email_addresses[0].email_address,
          cellphone: data.phone_numbers[0]?.phone_number,
        },
      });
    } catch (err) {
      return Response.json({ message: "User creation failed." });
    }
  }

  return Response.json({ message: "User sucessfully created." });
}
