import { NextResponse, NextRequest } from "next/server";
import { clerkMiddleware, getAuth } from "@clerk/nextjs/server";
import { prisma } from "./lib/prisma";
import { clerkClient } from "@clerk/nextjs/server";

const syncUser = async (req: NextRequest) => {
  const { userId } = getAuth(req);

  if (userId) {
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
};

export default clerkMiddleware((auth, req) => {
  syncUser(req);
  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};
