import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "../../../lib/prisma";
import { Webhook, WebhookRequiredHeaders } from "svix";
import { buffer } from "micro";

export const config = {
  api: {
    bodyParser: false,
  },
};

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const payload = await buffer(req);
  const headers = req.headers as unknown as WebhookRequiredHeaders;

  const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET || "");
  let msg;

  try {
    msg = wh.verify(payload.toString(), headers);
  } catch (err) {
    console.error("Webhook verification failed:", err);
    return res.status(400).json({ message: "Invalid signature" });
  }

  // Verificação do tipo de msg
  if (
    typeof msg === "object" &&
    msg !== null &&
    "type" in msg &&
    "data" in msg
  ) {
    const eventType = (msg as any).type;
    const user = (msg as any).data;

    if (eventType === "user.created") {
      const { id, first_name, last_name, email_addresses } = user;
      const email = email_addresses[0].email_address;

      try {
        await prisma.client.create({
          data: {
            clerk_user_id: id,
            name: `${first_name} ${last_name}`,
            email: email,
          },
        });
        return res.status(200).json({ message: "User created" });
      } catch (err) {
        console.error("Error creating user in database:", err);
        return res.status(500).json({ message: "Internal server error" });
      }
    } else {
      return res.status(200).json({ message: "Event type not handled" });
    }
  } else {
    return res.status(400).json({ message: "Invalid message format" });
  }
};

export default handler;
