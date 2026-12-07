import { createFileRoute } from "@tanstack/react-router";
import { Eye, Target, Gem, CheckCircle2 } from "lucide-react";
import { PageHero, SectionTitle, meta } from "@/components/site";

export const Route = createFileRoute("/about")({
  head: () => meta("About Us — iTrade Supplies Limited", "Our story, vision, mission and values as a Malawian international trading company."),
  component: About,
});

const model = [
  "Deep sourcing relationships with producers and cooperatives.",
  "Experience in agricultural export standards and building materials procurement.",
  "Efficient documentation and customs handling to minimise delays.",
  "Ability to supply both bulk commodity orders and smaller, packaged shipments.",
  "Responsive commercial team and reliable logistics partners.",
];

function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Built on trust, driven by trade.">
        An international trading company specialising in agricultural exports and building materials imports.
      </PageHero>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2">
        <SectionTitle eyebrow="Our story" title="From sole proprietor to Limited Company" />
        <div className="space-y-4 text-muted-foreground">
          <p>Established in 2024 as a sole proprietor, iTrade Supplies was upgraded to a Limited Company in 2025 under the Companies Act, No. 15 of 2013 in Malawi, as a Private Limited by Shares company (Company No. COY-RQU6EPN).</p>
          <p>We specialise in end-to-end international trade: exporting high-quality farm produce to Zimbabwe, South Africa and China, and importing assorted building materials from the same countries — delivering consistent quality, timely logistics and compliant trade services.</p>
        </div>
      </section>
      <section className="bg-muted">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-24 md:grid-cols-3">
          {[
            { i: Eye, t: "Vision", d: "To be a trusted global trading partner recognised for dependable supply chains, ethical sourcing and client-focused service." },
            { i: Target, t: "Mission", d: "To reliably supply high-quality agricultural exports and building materials that meet international standards while creating value for producers, customers and stakeholders." },
            { i: Gem, t: "Core values", d: "Integrity, reliability, quality, sustainability and partnership." },
          ].map((c) => (
            <div key={c.t} className="rounded-2xl bg-card p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient text-primary-foreground"><c.i className="h-6 w-6" /></span>
              <h3 className="mt-5 text-2xl font-bold text-navy">{c.t}</h3>
              <p className="mt-3 text-muted-foreground">{c.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionTitle eyebrow="Business model" title="How we deliver" />
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {model.map((m) => (
            <li key={m} className="flex gap-3 rounded-xl border border-border p-5">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-primary" /> <span>{m}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
