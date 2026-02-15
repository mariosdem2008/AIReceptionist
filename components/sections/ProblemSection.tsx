"use client";

import { motion } from "framer-motion";
import { AlertCircle, Clock3, PhoneMissed, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const pains = [
  {
    icon: PhoneMissed,
    title: "Missed calls = lost bookings",
    description: "When reception misses a call, the guest often books elsewhere within minutes.",
  },
  {
    icon: Users,
    title: "Staff overloaded at peak hours",
    description: "Check-in rush and operational tasks leave little time for consistent phone handling.",
  },
  {
    icon: Clock3,
    title: "Guests expect instant answers 24/7",
    description: "Travelers call late, early, and across time zones. Owners still need every lead captured.",
  },
  {
    icon: AlertCircle,
    title: "Inconsistent lead capture",
    description: "Without a structured call flow, details like dates and contact info are often incomplete.",
  },
];

export default function ProblemSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <h2 className="font-[family-name:var(--font-playfair)] text-3xl text-slate-900 sm:text-4xl">
          Why hotel phones are broken
        </h2>
        <p className="mt-3 text-slate-600">
          Owners, GMs, and operations teams should not lose revenue because the phone rings at the wrong moment.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {pains.map((pain, index) => (
          <motion.div
            key={pain.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
          >
            <Card className="h-full border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <pain.icon className="h-5 w-5 text-cyan-700" />
                <CardTitle className="text-lg text-slate-900">{pain.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">{pain.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
