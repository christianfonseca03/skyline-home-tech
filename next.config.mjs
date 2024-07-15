// next.config.mjs
import dotenv from "dotenv";

dotenv.config();

export default {
  reactStrictMode: true,
  serverRuntimeConfig: {
    // Will only be available on the server side
    CLERK_WEBHOOK_SECRET: process.env.CLERK_WEBHOOK_SECRET,
  },
  publicRuntimeConfig: {
    // Will be available on both server and client
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY:
      process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
  },
};
