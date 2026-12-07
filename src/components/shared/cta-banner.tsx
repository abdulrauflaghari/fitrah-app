import { Button } from "@/components/ui/button";
import { SectionShell } from "@/components/shared/section-shell";

export function CtaBanner() {
  return (
    <SectionShell className="bg-emerald-900 text-white">
      <div className="text-center">
        <h2 className="text-3xl font-semibold">Ready to Start Their Journey?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-emerald-100">
          Give your child the gift of knowledge. Join thousands of happy families on
          Fitrah today and get your first class completely free.
        </p>
        <div className="mt-8">
          <Button href="/contact" variant="outline" className="border-white text-white hover:bg-white/10">
            Book a free trial
          </Button>
        </div>
      </div>
    </SectionShell>
  );
}