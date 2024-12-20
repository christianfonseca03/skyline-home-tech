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
      await prisma.client.upsert({
        where: { email: data.email_addresses[0].email_address },
        update: {
          clerk_user_id: data.id,
        },
        create: {
          clerk_user_id: data.id,
          name: `${data.first_name} ${data.last_name}`,
          email: data.email_addresses[0].email_address,
          cellphone: data.phone_numbers[0]?.phone_number,
        },
      });
      return Response.json({
        message: "User successfully created or updated.",
      });
    } catch (err) {
      console.error("Error in user creation/updating:", err);
      return Response.json(
        { message: "User creation/updating failed." },
        { status: 500 }
      );
    }
  }

  return Response.json({ message: "Event type not handled." });
}
