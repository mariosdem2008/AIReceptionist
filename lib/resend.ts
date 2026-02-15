import { Resend } from "resend";

export type BookingEmailPayload = {
  bookingRef: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  totalPrice: number;
  depositAmount: number;
  recordingUrl?: string;
};

const resendApiKey = process.env.RESEND_API_KEY || "";
const recipient = process.env.YOUR_EMAIL || "";

const resend = resendApiKey ? new Resend(resendApiKey) : null;

export async function sendBookingNotificationEmail(payload: BookingEmailPayload) {
  if (!resend) {
    throw new Error("RESEND_API_KEY is missing");
  }
  if (!recipient) {
    throw new Error("YOUR_EMAIL is missing");
  }

  const subject = `New Voice Demo Booking - ${payload.bookingRef}`;
  const text = [
    "NEW VOICE DEMO BOOKING",
    `Booking Ref: ${payload.bookingRef}`,
    `Guest: ${payload.guestName}`,
    `Phone: ${payload.guestPhone}`,
    `Email: ${payload.guestEmail}`,
    `Room: ${payload.roomName}`,
    `Stay: ${payload.checkIn} to ${payload.checkOut}`,
    `Guests: ${payload.adults} adults, ${payload.children} children`,
    `Total: EUR ${payload.totalPrice.toFixed(2)} | Deposit: EUR ${payload.depositAmount.toFixed(2)}`,
    `Call recording: ${payload.recordingUrl || "Not provided"}`,
  ].join("\n");

  return resend.emails.send({
    from: "Hotel AI Demo <onboarding@resend.dev>",
    to: [recipient],
    subject,
    text,
  });
}
