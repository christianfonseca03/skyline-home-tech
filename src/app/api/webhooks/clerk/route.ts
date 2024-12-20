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
    const email = data.email_addresses[0].email_address;
    const clerkUserId = data.id;

    try {
      const existingClient = await prisma.client.findUnique({
        where: { email },
      });

      if (existingClient) {
        await prisma.client.update({
          where: { email },
          data: { clerk_user_id: clerkUserId },
        });
        return Response.json({ message: "User updated successfully." });
      } else {
        await prisma.client.create({
          data: {
            clerk_user_id: clerkUserId,
            name: `${data.first_name} ${data.last_name}`,
            email: data.email_addresses[0].email_address,
            cellphone: data.phone_numbers[0]?.phone_number,
          },
        });
        return Response.json({ message: "User created successfully." });
      }
    } catch (err) {
      console.error("Error handling user.created event:", err);
      return Response.json(
        { message: "User creation/update failed." },
        { status: 500 }
      );
    }
  }

  return Response.json({ message: "Event type not handled." });
}
