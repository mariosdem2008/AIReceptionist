"use client";

import { motion } from "framer-motion";
import { Contact, PhoneCall, ReceiptText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const steps = [
  {
    icon: PhoneCall,
    title: "1. Add a 'Call Receptionist' button to your site",
    description: "Launch quickly on your current website with a simple button and branded call entry point.",
  },
  {
    icon: Contact,
    title: "2. AI answers like your front desk",
    description: "It captures dates, nights, guests, room type, and contact details in a booking-first conversation.",
  },
  {
    icon: ReceiptText,
    title: "3. You get qualified booking leads + payment links",
    description: "Your team receives structured lead details so follow-up and conversion are immediate.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="border-y border-slate-200 bg-slate-50/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-[family-name:var(--font-playfair)] text-3xl text-slate-900 sm:text-4xl">How it works</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
            >
              <Card className="h-full border-slate-200 bg-white shadow-sm">
                <CardHeader>
                  <step.icon className="h-5 w-5 text-emerald-700" />
                  <CardTitle className="text-lg text-slate-900">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">{step.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
