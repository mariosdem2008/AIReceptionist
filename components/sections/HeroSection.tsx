"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, PhoneCall } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type HeroSectionProps = {
  onTestLive: () => void;
};

export default function HeroSection({ onTestLive }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-cyan-50 via-white to-white">
      <div className="absolute -left-12 top-16 h-56 w-56 rounded-full bg-cyan-200/40 blur-3xl" />
      <div className="absolute -right-12 top-12 h-64 w-64 rounded-full bg-emerald-200/40 blur-3xl" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <Badge className="w-fit bg-slate-900 text-white">AI Receptionist for Hotels</Badge>
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
            AI Receptionist for Hotels - Answer Every Call, 24/7
          </h1>
          <p className="max-w-xl text-lg text-slate-600">
            Give guests a real voice conversation that handles bookings, FAQs, and lead capture like an experienced
            front desk agent, even outside office hours.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 bg-slate-900 text-white hover:bg-slate-800 sm:w-auto">
              <a href="mailto:hello@aireceptionist.hotels?subject=Book%20a%2015-minute%20demo">
                Book a 15-minute demo
              </a>
            </Button>
            <Button
              onClick={onTestLive}
              size="lg"
              variant="outline"
              className="h-12 border-cyan-200 text-cyan-900 sm:w-auto"
            >
              Test Live Receptionist
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="border-slate-300 text-slate-700">
              Built for boutique and resort hotels
            </Badge>
            <Badge variant="outline" className="border-slate-300 text-slate-700">
              Works from your existing website
            </Badge>
            <Badge variant="outline" className="border-slate-300 text-slate-700">
              Pilot one property, then scale
            </Badge>
            <Badge variant="outline" className="border-amber-300 text-amber-800">
              Current AI demo supports English only
            </Badge>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hidden lg:block"
        >
          <Card className="border-cyan-100 bg-white/90 shadow-xl">
            <CardHeader>
              <CardTitle className="text-slate-900">Live Call Demo</CardTitle>
              <CardDescription>Preview the exact guest experience before your pilot launch.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-900">Aurora Bay Hotel - Limassol (Demo)</p>
                <p className="mt-2 text-sm text-slate-600">
                  The AI greets guests, collects dates, guests, room preference, and contact details in one flow.
                </p>
              </div>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
                  No app install required
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
                  Works in browser with one click
                </li>
              </ul>
              <Button onClick={onTestLive} className="h-12 w-full bg-emerald-600 hover:bg-emerald-700">
                <PhoneCall className="mr-2 h-4 w-4" />
                Open Demo Section
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
