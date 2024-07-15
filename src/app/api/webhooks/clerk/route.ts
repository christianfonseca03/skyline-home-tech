// import { WebhookEvent } from "@clerk/nextjs/server";
const { WebhookEvent } = require("@clerk/nextjs/server");
const { prisma } = require("../../../../lib/prisma");
const { Webhook } = require("svix");
const { headers } = require("next/headers");
const { NextResponse } = require("next/server");

export async function POST(req: Request) {
  console.log("aqui 1");
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;
  if (!WEBHOOK_SECRET) {
    throw new Error(
      "Please add WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local"
    );
  }

  const headerPayload = headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");
  console.log("aqui 2");
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new NextResponse("Error occured -- no svix headers", {
      status: 400,
    });
  }
  console.log("aqui 3");
  const payload = await req.json();
  console.log("aqui 4");
  const body = JSON.stringify(payload);
  console.log("aqui 5");
  const wh = new Webhook(WEBHOOK_SECRET);
  let evt: typeof WebhookEvent;
  console.log("aqui 6");
  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as typeof WebhookEvent;
    console.log("aqui 7");
  } catch (err) {
    console.error("Error verifying webhook:", err);
    return new NextResponse("Error occured", {
      status: 400,
    });
  }
  const { id } = evt.data;
  const eventType = evt.type;
  console.log("aqui 8");
  if (eventType === "user.created") {
    try {
      await prisma.client.create({
        data: {
          clerk_user_id: payload.data.id,
          name: `${payload.data.first_name} ${payload.data.last_name}`,
          email: payload.data.email_addresses[0].email_address,
          cellphone: payload.data.phone_numbers[0].phone_number,
        },
      });
      console.log("New client created.");
    } catch (err) {
      console.error("Error creating client:", err);
      return new NextResponse("Error creating client", {
        status: 500,
      });
    }
  }

  return new NextResponse("user created", { status: 200 });
}
