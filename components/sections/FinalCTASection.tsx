import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type FinalCTASectionProps = {
  onTestLive: () => void;
};

export default function FinalCTASection({ onTestLive }: FinalCTASectionProps) {
  return (
    <section className="bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 to-slate-800 p-8 text-slate-100 shadow-xl">
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl">See it handle your hotel's calls</h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            Start with one property, measure booking lift and response time, then scale across your portfolio.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 bg-emerald-600 text-white hover:bg-emerald-700 sm:w-auto">
              <a href="mailto:hello@aireceptionist.hotels?subject=Book%20a%2015-minute%20demo">
                Book a 15-minute demo
              </a>
            </Button>
            <Button
              onClick={onTestLive}
              size="lg"
              variant="outline"
              className="h-12 border-slate-600 bg-transparent text-slate-100 hover:bg-slate-800 sm:w-auto"
            >
              Test the live receptionist again
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
