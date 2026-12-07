import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, Phone, Globe, Facebook, Send } from "lucide-react";
import { PageHero, meta } from "@/components/site";

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact — iTrade Supplies Limited", "Get in touch with iTrade Supplies Limited for quotes on groundnuts, pigeon peas and building materials."),
  component: Contact,
});

const field = "w-full rounded-xl border border-input bg-card px-4 py-3 outline-hidden focus:ring-3 focus:ring-ring/40";

function Contact() {
  const [f, setF] = useState({ name: "", email: "", topic: "Export enquiry", message: "" });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const to = f.topic === "General enquiry" ? "info@itrademw.com" : "md@itrademw.com";
    const body = `${f.message}\n\n— ${f.name} (${f.email})`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(f.topic + " from " + f.name)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s trade together.">
        Share your product, grade, volume and preferred delivery terms and we’ll get back to you quickly.
      </PageHero>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-24 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          {[
            { i: Mail, l: "General enquiries", v: "info@itrademw.com", h: "mailto:info@itrademw.com" },
            { i: Mail, l: "Sales & exports", v: "md@itrademw.com", h: "mailto:md@itrademw.com" },
            { i: Phone, l: "Phone", v: "+265 88 186 3128", h: "tel:+265881863128" },
            { i: Phone, l: "Phone", v: "+265 999 037 415", h: "tel:+265999037415" },
            { i: Globe, l: "Website", v: "www.itrademw.com", h: "https://www.itrademw.com" },
            { i: Facebook, l: "Facebook & Instagram", v: "iTrade Supplies Limited", h: "" },
          ].map((c) => (
            <a key={c.v} href={c.h || undefined} className="flex items-center gap-4 rounded-2xl border border-border p-5 transition hover:border-primary">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gradient text-primary-foreground"><c.i className="h-5 w-5" /></span>
              <span><span className="block text-xs uppercase tracking-wider text-muted-foreground">{c.l}</span><span className="font-semibold text-navy">{c.v}</span></span>
            </a>
          ))}
        </div>
        <form onSubmit={submit} className="space-y-4 rounded-3xl bg-muted p-8 md:p-10">
          <h2 className="text-2xl font-bold text-navy">Request a quote</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1 text-sm font-medium">Name<input required className={field} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
            <label className="space-y-1 text-sm font-medium">Email<input required type="email" className={field} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
          </div>
          <label className="block space-y-1 text-sm font-medium">Topic
            <select className={field} value={f.topic} onChange={(e) => setF({ ...f, topic: e.target.value })}>
              <option>Export enquiry</option><option>Building materials</option><option>Trade services</option><option>General enquiry</option>
            </select>
          </label>
          <label className="block space-y-1 text-sm font-medium">Message<textarea required rows={6} className={field} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} placeholder="Product, grade, quantity, destination, delivery terms…" /></label>
          <button className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 font-semibold text-primary-foreground shadow-elegant"><Send className="h-4 w-4" /> Send message</button>
        </form>
      </section>
    </>
  );
}
