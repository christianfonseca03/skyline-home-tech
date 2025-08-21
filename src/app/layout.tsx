import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { CartProvider } from "./components/utils/useCart";
import QueryProvider from "./components/utils/QueryProvider";
import AnalyticsProvider from "./components/utils/AnalyticsProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Skyline Home Tech",
  description: "Unlimited In-Home Tech Services",
  icons: {
    icon: "./favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <CartProvider>
      <ClerkProvider>
        <html lang="en" data-theme="mytheme">
          <body className={inter.className}>
            <QueryProvider>
              <AnalyticsProvider />
              {children}
            </QueryProvider>
          </body>
        </html>
      </ClerkProvider>
    </CartProvider>
  );
}
