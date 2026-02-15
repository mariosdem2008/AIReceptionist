import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const tiers = [
  {
    name: "Starter",
    price: "EUR 199/month",
    subtitle: "For small hotels (10-30 rooms)",
    includes: [
      "1 AI receptionist line",
      "Up to 200 calls/month",
      "Booking capture + SMS confirmation",
      "Basic FAQ + availability check",
      "Human escalation",
    ],
    overage: "EUR 0.90 per extra call",
    bestFor: "small boutique hotels",
  },
  {
    name: "Growth",
    price: "EUR 499/month",
    subtitle: "For serious hotels (30-80 rooms)",
    includes: [
      "Up to 600 calls/month",
      "Payment link sending",
      "WhatsApp + SMS automation",
      "Reservation holds",
      "Basic analytics dashboard",
    ],
    overage: "EUR 0.70 per extra call",
    bestFor: "hotels doing volume",
  },
  {
    name: "Pro",
    price: "EUR 999/month",
    subtitle: "For resorts + multi-property",
    includes: [
      "Up to 2,000 calls/month",
      "Multi-language support",
      "Custom policies per season",
      "CRM + PMS integrations",
      "Priority support",
    ],
    overage: "EUR 0.50 per extra call",
    bestFor: "high-revenue operators",
  },
];

export default function PricingSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <h2 className="font-[family-name:var(--font-playfair)] text-3xl text-slate-900 sm:text-4xl">
          Pilot pricing for early hotels
        </h2>
        <p className="mt-3 text-slate-600">Choose a plan based on your call volume and property complexity.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {tiers.map((tier) => (
          <Card key={tier.name} className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl text-slate-900">
                {tier.name} - {tier.price}
              </CardTitle>
              <CardDescription>{tier.subtitle}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm text-slate-700">
                {tier.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 text-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
                <p>
                  <strong>Overages:</strong> {tier.overage}
                </p>
                <p className="mt-1">
                  <strong>Best for:</strong> {tier.bestFor}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6 border-amber-200 bg-amber-50 shadow-sm">
        <CardHeader>
          <CardTitle className="text-2xl text-amber-900">Mandatory setup fee: EUR 500-EUR 2,000 (one-time)</CardTitle>
          <CardDescription className="text-amber-800">
            Every collaborator has different needs, so onboarding cost depends on implementation complexity.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-amber-900">
          <p>- EUR 500: basic hotel booking policies</p>
          <p>- EUR 1,000: real hotel policies + training</p>
          <p>- EUR 2,000: PMS integration + multi-language setup</p>
          <div className="pt-3">
            <Button asChild className="bg-slate-900 text-white hover:bg-slate-800">
              <a href="mailto:hello@aireceptionist.hotels?subject=Pricing%20discussion">Request pricing call</a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
