"use client";

import { motion } from "framer-motion";
import { Globe2, Hotel, Languages, PlugZap, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Hotel,
    title: "24/7 coverage without extra staff",
    description: "Handle every inbound call, including nights and weekends, without expanding front desk shifts.",
  },
  {
    icon: ShieldCheck,
    title: "Booking-focused flow",
    description: "Guided conversations capture dates, guests, room preference, and contact details every time.",
  },
  {
    icon: Globe2,
    title: "Website button or dedicated number",
    description: "Start from your current website and optionally route calls through a dedicated line.",
  },
  {
    icon: Languages,
    title: "Multilingual ready",
    description: "Serve international guests with voice experiences tailored to your target markets.",
  },
  {
    icon: PlugZap,
    title: "Ready for PMS and payment integrations",
    description: "Pilot quickly now, then connect PMS, CRM, and payment workflows as your rollout expands.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <h2 className="font-[family-name:var(--font-playfair)] text-3xl text-slate-900 sm:text-4xl">
          Built for real hotels, not chatbots
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
          >
            <Card className="h-full border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <feature.icon className="h-5 w-5 text-cyan-700" />
                <CardTitle className="text-lg text-slate-900">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">{feature.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
