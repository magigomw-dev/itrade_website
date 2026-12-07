import { createFileRoute } from "@tanstack/react-router";
import { Wheat, Bean, HardHat, Search, ShieldCheck, FileText, Truck, Landmark, Users } from "lucide-react";
import produce from "@/assets/produce.jpg.asset.json";
import materials from "@/assets/materials.jpg.asset.json";
import { PageHero, SectionTitle, meta } from "@/components/site";

export const Route = createFileRoute("/products")({
  head: () => meta("Products & Services — iTrade Supplies Limited", "Groundnuts, pigeon peas, building materials and trade services from iTrade Supplies Limited."),
  component: Products,
});

const materialsList = ["Decorative", "Electrical", "Solar backup solutions", "Steel rebars", "Roofing sheets", "Tiles", "Plumbing fixtures", "General hardware"];

function Products() {
  return (
    <>
      <PageHero eyebrow="Products & services" title="Quality goods, both directions.">
        Export-grade commodities out of Malawi, and dependable building materials in.
      </PageHero>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2">
        <img src={produce.url} alt="Groundnuts and pigeon peas" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-elegant" />
        <div>
          <SectionTitle eyebrow="Export" title="Agricultural commodities" sub="Sourcing, cleaning, grading, packaging, quality control, export documentation and freight forwarding." />
          <div className="mt-8 space-y-4">
            <div className="flex gap-4 rounded-xl border border-border p-5">
              <Wheat className="h-7 w-7 shrink-0 text-primary" />
              <div><h3 className="font-bold text-navy">Groundnuts (peanuts)</h3><p className="text-sm text-muted-foreground">Raw and shelled, sizes and grades to buyer specification, stored and packed to international export standards — moisture control and aflatoxin testing on request.</p></div>
            </div>
            <div className="flex gap-4 rounded-xl border border-border p-5">
              <Bean className="h-7 w-7 shrink-0 text-primary" />
              <div><h3 className="font-bold text-navy">Pigeon peas</h3><p className="text-sm text-muted-foreground">Whole pigeon peas, graded and dried, packed in bulk bags or consumer packaging per buyer requirements.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2">
          <div>
            <SectionTitle eyebrow="Import" title="Building materials" sub="Compliant with relevant national and industry standards, for contractors, wholesalers, retailers and project developers." />
            <div className="mt-8 flex flex-wrap gap-2">
              {materialsList.map((m) => (
                <span key={m} className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-medium"><HardHat className="h-4 w-4 text-secondary" />{m}</span>
              ))}
            </div>
          </div>
          <img src={materials.url} alt="Building materials warehouse" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-elegant" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionTitle eyebrow="Trade services" title="Support across the whole deal" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { i: Search, t: "Market sourcing" }, { i: Users, t: "Supplier vetting" }, { i: ShieldCheck, t: "Quality assurance" },
            { i: FileText, t: "Customs clearance support" }, { i: Truck, t: "Logistics coordination" }, { i: Landmark, t: "Trade finance facilitation" },
          ].map((s) => (
            <div key={s.t} className="flex items-center gap-4 rounded-2xl border border-border p-6 transition hover:border-primary">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground"><s.i className="h-6 w-6" /></span>
              <span className="font-semibold text-navy">{s.t}</span>
            </div>
          ))}
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-navy p-8 text-navy-foreground">
            <h3 className="text-xl font-bold">Export markets</h3>
            <p className="mt-2 text-navy-foreground/75">Food processors, wholesalers and commodity traders in Africa, South Asia, the Middle East and Europe.</p>
          </div>
          <div className="rounded-2xl bg-brand-gradient p-8 text-primary-foreground">
            <h3 className="text-xl font-bold">Import clients</h3>
            <p className="mt-2 text-primary-foreground/85">Construction contractors, building material wholesalers, retailers and project developers.</p>
          </div>
        </div>
      </section>
    </>
  );
}
