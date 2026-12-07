import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, FlaskConical, Leaf, FileCheck2, Anchor } from "lucide-react";
import { PageHero, SectionTitle, meta } from "@/components/site";

export const Route = createFileRoute("/compliance")({
  head: () => meta("Quality & Compliance — iTrade Supplies Limited", "Certificates, permits, quality control, sustainability and logistics at iTrade Supplies Limited."),
  component: Compliance,
});

const certs = [
  { t: "Certificate of Incorporation", d: "Private Limited by Shares, Companies Act No. 15 of 2013", n: "Company No. COY-RQU6EPN", date: "Issued 03 Dec 2025, Blantyre" },
  { t: "MRA Tax Clearance Certificate", d: "Malawi Revenue Authority, Domestic Taxes Division", n: "MRA/BSTO/TCC/067834 · TIN 71109831", date: "Valid to 31 Mar 2027" },
  { t: "Export Licence — Groundnuts → China", d: "2,000 MT, Ministry of Industrialisation, Business, Trade and Tourism", n: "Serial No. 0003127", date: "Valid to 21 Jul 2027" },
  { t: "Export Licence — Pigeon peas → China", d: "2,000 MT, Ministry of Industrialisation, Business, Trade and Tourism", n: "Serial No. 0003131", date: "Valid to 23 Jul 2027" },
  { t: "Export Licence — Groundnuts → Zimbabwe", d: "2,000 MT, Ministry of Industrialisation, Business, Trade and Tourism", n: "Serial No. 0003121", date: "Valid to 21 Jul 2027" },
  { t: "Export Licence — Groundnuts → South Africa", d: "2,000 MT, Ministry of Industrialisation, Business, Trade and Tourism", n: "Serial No. 0003122", date: "Valid to 21 Jul 2027" },
];

function Compliance() {
  return (
    <>
      <PageHero eyebrow="Quality & compliance" title="Licensed, certified, accountable.">
        Full export and import regulatory compliance, with the documentation to prove it.
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { i: FlaskConical, t: "Quality control", d: "In-house QC and third-party laboratory testing for agricultural exports and imported materials." },
            { i: FileCheck2, t: "Compliance", d: "Certificates of origin, phytosanitary and quality certificates, plus customs clearance experience." },
            { i: Leaf, t: "Sustainability", d: "Ethical sourcing, farmer partnerships to improve yields and post-harvest handling, and reduced packaging waste and emissions." },
          ].map((c) => (
            <div key={c.t} className="rounded-2xl border border-border p-8">
              <c.i className="h-9 w-9 text-primary" />
              <h3 className="mt-4 text-xl font-bold text-navy">{c.t}</h3>
              <p className="mt-2 text-muted-foreground">{c.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-muted">
        <div className="mx-auto max-w-7xl px-5 py-24">
          <SectionTitle eyebrow="Certificates & permits" title="Our credentials" />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {certs.map((c) => (
              <div key={c.n} className="flex flex-col rounded-2xl bg-card p-7">
                <BadgeCheck className="h-8 w-8 text-secondary" />
                <h3 className="mt-4 font-bold text-navy">{c.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
                <div className="mt-auto pt-5 text-sm">
                  <div className="font-mono text-xs text-primary">{c.n}</div>
                  <div className="text-muted-foreground">{c.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionTitle eyebrow="Logistics & operations" title="Origin to destination" sub="Integrated supply chain management with shipping lines, freight forwarders, customs brokers and warehousing partners." />
        <div className="mt-10 flex flex-wrap gap-3">
          {["FOB", "CIF", "CNF", "DAP"].map((t) => (
            <span key={t} className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 font-display font-bold text-primary-foreground"><Anchor className="h-4 w-4" />{t}</span>
          ))}
        </div>
      </section>
    </>
  );
}
