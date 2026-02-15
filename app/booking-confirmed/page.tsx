import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type BookingConfirmedPageProps = {
  searchParams: Promise<{
    ref?: string;
    guest?: string;
    room?: string;
    checkIn?: string;
    checkOut?: string;
    total?: string;
    deposit?: string;
  }>;
};

export default async function BookingConfirmedPage({ searchParams }: BookingConfirmedPageProps) {
  const resolved = await searchParams;
  const ref = resolved.ref || "AUR-0000";
  const guest = resolved.guest || "Demo Guest";
  const room = resolved.room || "Deluxe Sea View";
  const checkIn = resolved.checkIn || "2026-02-16";
  const checkOut = resolved.checkOut || "2026-02-18";
  const total = resolved.total || "280";
  const deposit = resolved.deposit || "140";

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center px-4 py-12 sm:px-6">
      <Card className="w-full border-emerald-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl text-emerald-700">
            <CheckCircle2 className="h-6 w-6" />
            Payment successful
          </CardTitle>
          <CardDescription>Booking confirmed! Reference {ref}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-xl border bg-slate-50 p-4 text-sm">
            <p><strong>Guest:</strong> {guest}</p>
            <p><strong>Room:</strong> {room}</p>
            <p><strong>Stay:</strong> {checkIn} to {checkOut}</p>
            <p><strong>Total:</strong> EUR {total}</p>
            <p><strong>Deposit paid:</strong> EUR {deposit}</p>
          </div>
          <Button asChild className="bg-slate-900 hover:bg-slate-800">
            <a href="/">Back to demo</a>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
