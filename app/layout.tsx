import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const publicVapiKey = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY;
const publicAssistantId = process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID;

export const metadata: Metadata = {
  title: "Hotel AI Receptionist Demo",
  description:
    "Voice AI receptionist for hotels that answers calls 24/7, captures booking leads, and helps convert more direct reservations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${playfair.variable} font-sans`}
        data-vapi-key={publicVapiKey ? "configured" : "missing"}
        data-vapi-assistant={publicAssistantId ? "configured" : "missing"}
      >
        {children}
      </body>
    </html>
  );
}
