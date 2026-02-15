"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import VapiVoiceCall from "@/components/VapiVoiceCall";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type DemoSectionProps = {
  autoStartToken: number;
};

export default function DemoSection({ autoStartToken }: DemoSectionProps) {
  return (
    <section id="demo" className="scroll-mt-20 bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Card className="overflow-hidden border-slate-800 bg-slate-900 text-slate-100 shadow-2xl">
          <CardHeader className="space-y-4">
            <Badge className="w-fit bg-cyan-600 text-white">Live Demo</Badge>
            <CardTitle className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl">
              Try it now - Aurora Bay Hotel, Limassol (Demo)
            </CardTitle>
            <CardDescription className="max-w-3xl text-slate-300">
              This is a fictional demo property so hotel owners can experience a full booking-style call flow before
              launching at their own hotel.
            </CardDescription>
            <p className="text-sm text-amber-300">Current live AI and demo conversations support English only.</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-2xl border border-slate-700 bg-gradient-to-b from-white to-slate-50 p-3 sm:p-5">
              <VapiVoiceCall autoStartToken={autoStartToken} />
            </div>
            <div className="grid gap-3 text-sm text-slate-200 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-700 bg-slate-800/80 p-3">
                <p className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  1. Click
                </p>
                <p className="mt-1 text-slate-300">Start the live call with one tap.</p>
              </div>
              <div className="rounded-lg border border-slate-700 bg-slate-800/80 p-3">
                <p className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  2. Allow microphone
                </p>
                <p className="mt-1 text-slate-300">Grant browser mic permission when prompted.</p>
              </div>
              <div className="rounded-lg border border-slate-700 bg-slate-800/80 p-3">
                <p className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  3. Speak naturally
                </p>
                <p className="mt-1 text-slate-300">Talk like you would to a real receptionist.</p>
              </div>
            </div>
            <p className="flex items-center gap-2 text-xs text-slate-400">
              <ArrowRight className="h-3.5 w-3.5" />
              Demo environment only. No real reservations or payments are processed.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
