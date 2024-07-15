import { WebhookEvent } from "@clerk/nextjs/server";
import { prisma } from "../../../../lib/prisma"; // Verifique se este caminho está correto
import { Webhook } from "svix";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  console.log("Início do processamento do webhook");

  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;
  console.log("WEBHOOK_SECRET:", WEBHOOK_SECRET);

  if (!WEBHOOK_SECRET) {
    throw new Error(
      "Please add WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local"
    );
  }

  const headerPayload = headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  console.log("svix_id:", svix_id);
  console.log("svix_timestamp:", svix_timestamp);
  console.log("svix_signature:", svix_signature);

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new NextResponse("Error occured -- no svix headers", {
      status: 400,
    });
  }

  const payload = await req.json();
  console.log("Payload recebido:", payload);
  const body = JSON.stringify(payload);
  console.log("Body JSON stringificado:", body);

  const wh = new Webhook(WEBHOOK_SECRET);
  let evt: WebhookEvent;

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
    console.log("Webhook verificado com sucesso:", evt);
  } catch (err) {
    console.error("Erro ao verificar webhook:", err);
    return new NextResponse("Error occured", {
      status: 400,
    });
  }

  const { id } = evt.data;
  const eventType = evt.type;
  console.log("ID do evento:", id);
  console.log("Tipo de evento:", eventType);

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
      console.log("Novo cliente criado com sucesso.");
    } catch (err) {
      console.error("Erro ao criar cliente:", err);
      return new NextResponse("Erro ao criar cliente", {
        status: 500,
      });
    }
  }

  return new NextResponse("Usuário criado", { status: 200 });
}
