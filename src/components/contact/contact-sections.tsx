import { contactChannels, contactHero } from "@/content/contact";
import { SectionHeading } from "@/components/shared/section-heading";
import { SectionShell } from "@/components/shared/section-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function ContactPageSections() {
  return (
    <>
      <SectionShell className="bg-emerald-50">
        <SectionHeading title={contactHero.title} description={contactHero.description} />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {contactChannels.map((channel) => (
            <Card key={channel.id}>
              <h3 className="font-semibold text-emerald-950">{channel.title}</h3>
              <p className="mt-2 font-medium text-emerald-800">{channel.value}</p>
              <p className="mt-2 text-sm text-emerald-900/70">{channel.note}</p>
            </Card>
          ))}
        </div>
      </SectionShell>

      <SectionShell>
        <SectionHeading
          title="Request Information"
          description="Fill out the form below and we'll send you a tailored curriculum overview."
        />
        <form className="mx-auto mt-10 max-w-xl space-y-4">
          <input
            className="w-full rounded-xl border border-emerald-200 px-4 py-3 text-sm"
            placeholder="Parent name"
            name="name"
          />
          <input
            className="w-full rounded-xl border border-emerald-200 px-4 py-3 text-sm"
            placeholder="Email"
            type="email"
            name="email"
          />
          <textarea
            className="min-h-32 w-full rounded-xl border border-emerald-200 px-4 py-3 text-sm"
            placeholder="Tell us about your child and goals"
            name="message"
          />
          <Button className="w-full sm:w-auto">Send request</Button>
        </form>
      </SectionShell>
    </>
  );
}