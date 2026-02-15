import { NextRequest, NextResponse } from "next/server";
import { sendBookingNotificationEmail, type BookingEmailPayload } from "@/lib/resend";

type BookingWebhookBody = Partial<BookingEmailPayload> & {
  recordingUrl?: string;
};

function validate(body: BookingWebhookBody) {
  const required: Array<keyof BookingEmailPayload> = [
    "bookingRef",
    "guestName",
    "guestPhone",
    "guestEmail",
    "roomName",
    "checkIn",
    "checkOut",
    "adults",
    "children",
    "totalPrice",
    "depositAmount",
  ];

  const missing = required.filter((key) => body[key] === undefined || body[key] === null || body[key] === "");
  return missing;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as BookingWebhookBody;
    const missing = validate(body);

    if (missing.length) {
      return NextResponse.json(
        { success: false, error: `Missing fields: ${missing.join(", ")}` },
        { status: 400 },
      );
    }

    const payload: BookingEmailPayload = {
      bookingRef: String(body.bookingRef),
      guestName: String(body.guestName),
      guestPhone: String(body.guestPhone),
      guestEmail: String(body.guestEmail),
      roomName: String(body.roomName),
      checkIn: String(body.checkIn),
      checkOut: String(body.checkOut),
      adults: Number(body.adults),
      children: Number(body.children),
      totalPrice: Number(body.totalPrice),
      depositAmount: Number(body.depositAmount),
      recordingUrl: body.recordingUrl ? String(body.recordingUrl) : undefined,
    };

    const result = await sendBookingNotificationEmail(payload);

    return NextResponse.json({
      success: true,
      message: "Booking email sent",
      emailId: result.data?.id || null,
    });
  } catch (error) {
    console.error("booking-webhook error:", error);
    return NextResponse.json(
      { success: false, error: "Could not process booking webhook" },
      { status: 500 },
    );
  }
}
