import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "../../../lib/prisma";
import { clerkClient, WebhookEvent } from "@clerk/nextjs/server";

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { type, data } = req.body as WebhookEvent;

  if (type === "user.created" || type === "user.updated") {
    const userId = data.id;
    const user = await clerkClient.users.getUser(userId);

    const firstName = user.firstName || "";
    const lastName = user.lastName || "";
    const email = user.emailAddresses[0].emailAddress;

    const existingUser = await prisma.client.findUnique({
      where: { clerk_user_id: userId },
    });

    if (!existingUser) {
      await prisma.client.create({
        data: {
          name: `${firstName} ${lastName}`,
          email: email,
          clerk_user_id: userId,
        },
      });
    } else {
      await prisma.client.update({
        where: { clerk_user_id: userId },
        data: {
          name: `${firstName} ${lastName}`,
          email: email,
        },
      });
    }
  }

  return res.status(200).json({ message: "Success" });
};

export default handler;
