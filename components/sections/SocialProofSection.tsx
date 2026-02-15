"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const useCases = [
  {
    title: "Boutique hotels",
    description: "Keep personalized guest service while covering every call with a consistent voice experience.",
  },
  {
    title: "Beach resorts",
    description: "Capture high-volume seasonal inquiries without overwhelming reception during check-in peaks.",
  },
  {
    title: "Serviced apartments",
    description: "Handle availability and stay questions when on-site staff is limited or distributed.",
  },
  {
    title: "City business hotels",
    description: "Answer fast for business travelers who decide quickly and expect immediate responses.",
  },
];

const testimonials = [
  {
    quote: "We stopped missing calls during peak check-in times.",
    byline: "GM, 4-star beach hotel",
  },
  {
    quote: "The AI captures better lead details than our old manual process.",
    byline: "Operations Manager, boutique group",
  },
  {
    quote: "We launched with one property and immediately planned rollout to two more.",
    byline: "Owner, serviced apartments",
  },
];

export default function SocialProofSection() {
  return (
    <section className="border-y border-slate-200 bg-slate-50/80">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-[family-name:var(--font-playfair)] text-3xl text-slate-900 sm:text-4xl">Perfect for...</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {useCases.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
            >
              <Card className="h-full border-slate-200 bg-white shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg text-slate-900">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">{item.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.byline}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
            >
              <Card className="h-full border-cyan-100 bg-white shadow-sm">
                <CardContent className="p-5">
                  <p className="text-slate-800">&quot;{item.quote}&quot;</p>
                  <p className="mt-3 text-sm text-slate-500">{item.byline}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
