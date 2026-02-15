"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Vapi from "@vapi-ai/web";
import { AlertTriangle, CheckCircle2, Copy, Loader2, Mic, PhoneOff, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type CallStatus = "idle" | "calling" | "active" | "ended";
type CheckoutStatus = "none" | "processing" | "ready";

type TranscriptMessage = {
  text: string;
  from: "user" | "ai" | "system";
};

type VapiMessagePayload = {
  type?: string;
  role?: string;
  transcript?: string;
  transcriptType?: "partial" | "final" | string;
  text?: string;
  message?: { role?: string; content?: string | Array<{ text?: string }> };
  call?: { recordingUrl?: string };
};

type BookingLead = {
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

type VapiVoiceCallProps = {
  autoStartToken: number;
};

function randomBookingRef() {
  return `AUR-${Math.floor(1000 + Math.random() * 9000)}`;
}

function addDays(base: Date, days: number) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function extractLeadFromTranscript(transcript: TranscriptMessage[]): Omit<BookingLead, "bookingRef"> {
  const all = transcript.map((t) => t.text).join(" ");
  const lower = all.toLowerCase();

  const email = all.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0] || "guest@example.com";
  const phone = all.match(/(\+?\d[\d\s-]{7,}\d)/)?.[0]?.replace(/\s+/g, "") || "+35799111222";

  const nameMatch = all.match(/my name is\s+([a-z ,.'-]+)/i) || all.match(/this is\s+([a-z ,.'-]+)/i);
  const guestName = nameMatch?.[1]?.split(/[,.]/)[0]?.trim() || "Demo Guest";

  const adults = Number(lower.match(/(\d+)\s*adult/)?.[1] || 2);
  const children = Number(lower.match(/(\d+)\s*child/)?.[1] || 0);
  const roomName = lower.includes("suite") ? "Premium Suite" : "Deluxe Sea View";
  const pricePerNight = roomName === "Premium Suite" ? 220 : 140;

  const today = new Date();
  const checkIn = lower.includes("tomorrow") ? addDays(today, 1) : addDays(today, 2);
  const checkOut = addDays(new Date(checkIn), 2);
  const totalPrice = pricePerNight * 2;

  return {
    guestName,
    guestPhone: phone,
    guestEmail: email,
    roomName,
    checkIn,
    checkOut,
    adults,
    children,
    totalPrice,
    depositAmount: Number((totalPrice * 0.5).toFixed(2)),
  };
}

export default function VapiVoiceCall({ autoStartToken }: VapiVoiceCallProps) {
  const router = useRouter();
  const [status, setStatus] = useState<CallStatus>("idle");
  const [checkoutStatus, setCheckoutStatus] = useState<CheckoutStatus>("none");
  const [transcript, setTranscript] = useState<TranscriptMessage[]>([]);
  const [error, setError] = useState("");
  const [isAssistantSpeaking, setIsAssistantSpeaking] = useState(false);
  const [volumeLevel, setVolumeLevel] = useState(0);
  const [bookingLead, setBookingLead] = useState<BookingLead | null>(null);
  const [emailSent, setEmailSent] = useState(false);
  const [copyDone, setCopyDone] = useState(false);

  const vapiRef = useRef<Vapi | null>(null);
  const startedByTokenRef = useRef(0);
  const lastTranscriptRef = useRef("");
  const recordingUrlRef = useRef<string | undefined>(undefined);
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);

  const hasEnvVars =
    Boolean(process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY) &&
    Boolean(process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID);

  const statusLabel = useMemo(() => {
    if (status === "calling") return "Connecting";
    if (status === "active") return isAssistantSpeaking ? "Assistant speaking" : "Listening";
    if (status === "ended") return "Call ended";
    return "Ready";
  }, [isAssistantSpeaking, status]);

  const appendTranscript = (msg: TranscriptMessage) => {
    const normalized = `${msg.from}:${msg.text.trim().toLowerCase()}`;
    if (!msg.text.trim() || lastTranscriptRef.current === normalized) return;
    lastTranscriptRef.current = normalized;
    setTranscript((prev) => [...prev, msg]);
  };

  const getTranscriptFromMessage = (payload: VapiMessagePayload): TranscriptMessage | null => {
    if (payload.call?.recordingUrl) {
      recordingUrlRef.current = payload.call.recordingUrl;
    }

    if (payload.transcriptType && payload.transcriptType !== "final") return null;

    const eventType = payload.type?.toLowerCase();
    const ignoredTypes = new Set(["status-update", "speech-update", "metadata", "tool-calls"]);
    if (eventType && ignoredTypes.has(eventType)) return null;

    const text =
      payload.transcript ||
      payload.text ||
      (typeof payload.message?.content === "string"
        ? payload.message.content
        : payload.message?.content?.[0]?.text) ||
      "";

    if (!text.trim()) return null;

    const role = (payload.role || payload.message?.role || "").toLowerCase();
    const from: TranscriptMessage["from"] =
      role === "assistant" || role === "bot" ? "ai" : role === "system" ? "system" : "user";

    return { text: text.trim(), from };
  };

  const startCall = async () => {
    setError("");
    setCheckoutStatus("none");
    setBookingLead(null);
    setEmailSent(false);

    if (!hasEnvVars) {
      setError("Missing Vapi env vars. Add NEXT_PUBLIC_VAPI_PUBLIC_KEY and NEXT_PUBLIC_VAPI_ASSISTANT_ID.");
      appendTranscript({
        from: "system",
        text: "Setup needed: add your Vapi keys in .env.local and restart the dev server.",
      });
      return;
    }

    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setError("Microphone permission blocked. Click Allow microphone in Chrome and try again.");
      return;
    }

    if (!vapiRef.current) {
      vapiRef.current = new Vapi(process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY as string);

      vapiRef.current.on("call-start", () => {
        setStatus("active");
        appendTranscript({ from: "system", text: "Connected to Nina, AI receptionist." });
      });

      vapiRef.current.on("call-end", () => {
        setStatus("ended");
        setIsAssistantSpeaking(false);
        setVolumeLevel(0);
        appendTranscript({ from: "system", text: "Call finished. Preparing booking summary..." });

        const lead = extractLeadFromTranscript(transcript);
        setBookingLead({
          bookingRef: randomBookingRef(),
          ...lead,
          recordingUrl: recordingUrlRef.current,
        });
      });

      vapiRef.current.on("speech-start", () => setIsAssistantSpeaking(true));
      vapiRef.current.on("speech-end", () => setIsAssistantSpeaking(false));
      vapiRef.current.on("volume-level", (volume: number) => setVolumeLevel(volume));

      vapiRef.current.on("message", (data: unknown) => {
        const parsed = getTranscriptFromMessage(data as VapiMessagePayload);
        if (!parsed) return;
        appendTranscript(parsed);
      });

      vapiRef.current.on("error", (err: unknown) => {
        console.error(err);
        setError("Vapi call error. Check assistant configuration and browser permissions.");
      });
    }

    setTranscript([]);
    lastTranscriptRef.current = "";
    recordingUrlRef.current = undefined;
    setStatus("calling");

    try {
      await vapiRef.current.start(process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID as string);
    } catch (err) {
      console.error("Vapi error:", err);
      setError("Could not start call. Verify Vapi assistant ID and public key.");
      setStatus("idle");
    }
  };

  const finalizeBooking = async () => {
    if (!bookingLead) return;

    setCheckoutStatus("processing");
    try {
      const res = await fetch("/api/booking-webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingLead),
      });
      const json = (await res.json()) as { success?: boolean };
      if (!res.ok || !json.success) {
        throw new Error("Booking webhook failed");
      }
      setEmailSent(true);
      setCheckoutStatus("ready");
    } catch (err) {
      console.error(err);
      setError("Booking captured but email failed. Check API key and recipient email.");
      setCheckoutStatus("ready");
    }
  };

  const simulatePaymentSuccess = () => {
    if (!bookingLead) return;
    const params = new URLSearchParams({
      ref: bookingLead.bookingRef,
      guest: bookingLead.guestName,
      room: bookingLead.roomName,
      total: String(bookingLead.totalPrice),
      deposit: String(bookingLead.depositAmount),
      checkIn: bookingLead.checkIn,
      checkOut: bookingLead.checkOut,
    });
    router.push(`/booking-confirmed?${params.toString()}`);
  };

  const copySummary = async () => {
    if (!bookingLead) return;
    const summary = [
      `Booking Ref: ${bookingLead.bookingRef}`,
      `Guest: ${bookingLead.guestName}`,
      `Phone: ${bookingLead.guestPhone}`,
      `Email: ${bookingLead.guestEmail}`,
      `${bookingLead.roomName} | ${bookingLead.checkIn} to ${bookingLead.checkOut}`,
      `${bookingLead.adults} adults, ${bookingLead.children} children`,
      `Total: EUR ${bookingLead.totalPrice} | Deposit: EUR ${bookingLead.depositAmount}`,
    ].join("\n");
    await navigator.clipboard.writeText(summary);
    setCopyDone(true);
    setTimeout(() => setCopyDone(false), 1500);
  };

  const endCall = () => vapiRef.current?.stop();

  useEffect(() => {
    if (autoStartToken > 0 && startedByTokenRef.current !== autoStartToken) {
      startedByTokenRef.current = autoStartToken;
      void startCall();
    }
  }, [autoStartToken]);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcript]);

  useEffect(() => {
    return () => {
      vapiRef.current?.stop();
    };
  }, []);

  return (
    <section id="voice-demo" className="scroll-mt-20">
      <Card className="mx-auto max-w-3xl border-cyan-100 bg-white shadow-2xl">
        <CardHeader className="gap-4 border-b border-slate-100 bg-gradient-to-r from-cyan-50 via-white to-emerald-50">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Badge className="bg-slate-900">Live AI Receptionist Demo</Badge>
              <Badge variant="outline">Aurora Bay Hotel</Badge>
            </div>
            <Badge className={status === "active" ? "bg-emerald-600" : status === "calling" ? "bg-cyan-600" : "bg-slate-600"}>
              {statusLabel}
            </Badge>
          </div>
          <div>
            <CardTitle className="text-2xl text-slate-900">Call flow preview for hotel owners</CardTitle>
            <CardDescription className="text-slate-600">
              Nina collects booking details, then confirms a booking reference and payment step.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-5 p-5 sm:p-6">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-3 flex items-center justify-between text-xs text-slate-500">
              <span>Live activity meter</span>
              <span>{status === "active" ? "In call" : status === "calling" ? "Dialing" : "Standby"}</span>
            </div>
            <div className="flex h-10 items-end gap-1">
              {Array.from({ length: 18 }).map((_, index) => {
                const intensity = Math.max(0.2, Math.min(1, volumeLevel * 2.5));
                const dynamicHeight = status === "active" ? 10 + Math.floor((index % 6) * 5 * intensity) : 8;
                return (
                  <motion.span
                    key={`meter-${index}`}
                    animate={{
                      height: dynamicHeight,
                      opacity: status === "active" ? 0.5 + intensity * 0.5 : 0.25,
                    }}
                    transition={{ duration: 0.2 }}
                    className="w-1.5 rounded-full bg-gradient-to-t from-cyan-500 to-emerald-500"
                  />
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {status === "idle" && (
              <motion.div key="idle" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <Button onClick={() => void startCall()} className="h-16 w-full bg-emerald-600 text-lg font-semibold hover:bg-emerald-700">
                  <Mic className="mr-2 h-5 w-5" />
                  Call Receptionist
                </Button>
              </motion.div>
            )}

            {(status === "calling" || status === "active") && (
              <motion.div key="active" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-3">
                <Button onClick={endCall} variant="destructive" className="h-14 w-full text-base font-semibold">
                  <PhoneOff className="mr-2 h-5 w-5" />
                  End Call
                </Button>
                <div className="flex items-center justify-center gap-2 rounded-lg border border-cyan-100 bg-cyan-50 p-3 text-sm text-cyan-900">
                  {status === "active" ? (
                    <>
                      <ShieldCheck className="h-4 w-4" />
                      Live call active
                    </>
                  ) : (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Establishing secure voice connection
                    </>
                  )}
                </div>
              </motion.div>
            )}

            {status === "ended" && bookingLead && (
              <motion.div key="ended" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                <p className="flex items-center gap-2 text-lg font-semibold text-emerald-800">
                  <Sparkles className="h-5 w-5" />
                  Booking {bookingLead.bookingRef} captured
                </p>
                <p className="text-sm text-emerald-900">Nina: Booking confirmed. Check email for payment details.</p>
                <div className="rounded-xl border border-emerald-200 bg-white p-3 text-sm text-slate-700">
                  <p><strong>Guest:</strong> {bookingLead.guestName}</p>
                  <p><strong>Stay:</strong> {bookingLead.checkIn} to {bookingLead.checkOut}</p>
                  <p><strong>Room:</strong> {bookingLead.roomName}</p>
                  <p><strong>Total:</strong> EUR {bookingLead.totalPrice.toFixed(2)} | <strong>Deposit:</strong> EUR {bookingLead.depositAmount.toFixed(2)}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button onClick={() => void finalizeBooking()} disabled={checkoutStatus === "processing"} className="bg-slate-900 hover:bg-slate-800">
                    {checkoutStatus === "processing" ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Payment processing...
                      </>
                    ) : (
                      "Generate Payment Link + Send Email"
                    )}
                  </Button>
                  <Button onClick={() => void copySummary()} variant="outline">
                    <Copy className="mr-2 h-4 w-4" />
                    {copyDone ? "Copied" : "Copy Summary"}
                  </Button>
                </div>

                {checkoutStatus === "ready" && (
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-sm text-slate-700">
                      Fake Checkout: Pay 50% deposit (EUR {bookingLead.depositAmount.toFixed(2)}).
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {emailSent ? "Email notification sent to you successfully." : "Email failed. Check environment keys."}
                    </p>
                    <Button onClick={simulatePaymentSuccess} className="mt-3 w-full bg-emerald-600 hover:bg-emerald-700">
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Simulate Payment Successful
                    </Button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {error ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
              <AlertTriangle className="mr-2 inline h-4 w-4" />
              {error}
            </div>
          ) : null}

          <div className="rounded-2xl border border-slate-200 bg-white">
            <div className="border-b border-slate-100 px-4 py-3">
              <p className="text-sm font-medium text-slate-900">Conversation transcript</p>
            </div>
            <div className="max-h-96 space-y-2 overflow-y-auto bg-slate-50 p-4">
              {transcript.length === 0 ? <p className="text-sm text-slate-500">Transcript appears here once the call starts.</p> : null}
              {transcript.map((msg, i) => (
                <div key={`${msg.from}-${i}`} className={msg.from === "user" ? "text-right" : "text-left"}>
                  <span
                    className={`inline-block max-w-[90%] rounded-2xl px-3 py-2 text-sm ${
                      msg.from === "ai"
                        ? "bg-slate-900 text-white"
                        : msg.from === "system"
                          ? "bg-amber-100 text-amber-900"
                          : "bg-white text-slate-800 shadow-sm"
                    }`}
                  >
                    {msg.text}
                  </span>
                </div>
              ))}
              <div ref={transcriptEndRef} />
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
