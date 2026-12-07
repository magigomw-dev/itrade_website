import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Wheat, HardHat, ShieldCheck, FileCheck2, Truck, Handshake } from "lucide-react";
import port from "@/assets/port.jpg.asset.json";
import produce from "@/assets/produce.jpg.asset.json";
import materials from "@/assets/materials.jpg.asset.json";
import { SectionTitle, meta } from "@/components/site";

export const Route = createFileRoute("/")({
  head: () => meta("iTrade Supplies Limited — Your Trusted Import & Export Partner", "Malawian exporter of groundnuts and pigeon peas and importer of quality building materials, trading with Zimbabwe, South Africa and China."),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img src={port.url} alt="Container ship at a port at golden hour" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/85 to-navy/30" />
        <div className="mx-auto max-w-7xl px-5 pt-28 pb-24 text-navy-foreground md:pt-40 md:pb-28">
          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.05] md:text-7xl">
            Moving Malawi’s best <span className="text-secondary">to the world.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-navy-foreground/80">
            iTrade Supplies Limited exports premium groundnuts and pigeon peas and imports quality building materials — with consistent quality, timely logistics and fully compliant trade.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 font-semibold text-primary-foreground shadow-elegant">
              Request a quote <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/products" className="inline-flex items-center gap-2 rounded-full border border-navy-foreground/30 px-7 py-3.5 font-semibold hover:bg-navy-foreground/10">
              Our products
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-16 pb-24">
        <SectionTitle eyebrow="What we do" title="End-to-end international trade" sub="From farm gate to construction site, we handle sourcing, quality, documentation and freight." />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            { img: produce, icon: Wheat, t: "Agricultural exports", d: "Bulk and containerized shipments of groundnuts and pigeon peas — sourced, cleaned, graded, packed and shipped to international standards.", alt: "Groundnuts and pigeon peas in jute sacks" },
            { img: materials, icon: HardHat, t: "Building materials imports", d: "Decorative and electrical supplies, solar backup, steel rebars, roofing sheets, tiles, plumbing fixtures and general hardware.", alt: "Building materials in a warehouse" },
          ].map((c) => (
            <Link to="/products" key={c.t} className="group overflow-hidden rounded-2xl border border-border bg-card">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={c.img.url} alt={c.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-7">
                <c.icon className="h-8 w-8 text-primary" />
                <h3 className="mt-4 text-2xl font-bold text-navy">{c.t}</h3>
                <p className="mt-2 text-muted-foreground">{c.d}</p>
                <span className="mt-4 inline-flex items-center gap-1 font-semibold text-secondary">Learn more <ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-muted">
        <div className="mx-auto max-w-7xl px-5 py-24">
          <SectionTitle eyebrow="Why iTrade" title="A partner you can rely on" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { i: Handshake, t: "Deep sourcing", d: "Strong relationships with producers and cooperatives." },
              { i: ShieldCheck, t: "Quality assured", d: "In-house QC and third-party lab testing, aflatoxin tests on request." },
              { i: FileCheck2, t: "Smooth paperwork", d: "Efficient documentation and customs handling to minimise delays." },
              { i: Truck, t: "Reliable logistics", d: "Bulk orders or smaller packaged shipments, origin to destination." },
            ].map((f) => (
              <div key={f.t} className="rounded-2xl bg-card p-7 transition hover:-translate-y-1 hover:shadow-elegant">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient text-primary-foreground"><f.i className="h-6 w-6" /></span>
                <h3 className="mt-5 text-lg font-bold text-navy">{f.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <SectionTitle eyebrow="Trade corridors" title="Malawi ⇄ Zimbabwe · South Africa · China" sub="We export high-quality farm produce to these markets and import building materials from the same countries — serving food processors, wholesalers, traders, contractors and developers." />
          <div className="grid grid-cols-3 gap-4">
            {[["ZW", "Zimbabwe"], ["ZA", "South Africa"], ["CN", "China"]].map(([c, n]) => (
              <div key={c} className="rounded-2xl border border-border p-6 text-center">
                <div className="font-display text-4xl font-extrabold text-gradient">{c}</div>
                <div className="mt-2 text-sm text-muted-foreground">{n}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-brand-gradient p-10 text-primary-foreground md:p-16">
          <h2 className="max-w-2xl text-3xl font-bold md:text-5xl">Ready to source or ship your next consignment?</h2>
          <p className="mt-4 max-w-xl text-primary-foreground/85">Tell us your grades, volumes and delivery terms — our commercial team responds fast.</p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-card px-7 py-3.5 font-semibold text-navy">
            Talk to our team <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
