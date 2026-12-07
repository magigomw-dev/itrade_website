import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, Mail, Phone, Globe, Facebook, Instagram } from "lucide-react";
import logo from "@/assets/itrade-logo.png";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products & Services" },
  { to: "/compliance", label: "Compliance" },
  { to: "/contact", label: "Contact" },
] as const;

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3">
      <span className="grid h-11 w-14 place-items-center rounded-lg bg-card p-1">
        <img src={logo} alt="iTrade Supplies Limited logo" className="h-full w-full object-contain" />
      </span>
      <span className="leading-tight">
        <span className={`block font-display text-lg font-bold ${light ? "text-navy-foreground" : "text-navy"}`}>
          <span className="text-secondary">iTrade</span>{" "}
          <span className="text-primary">Supplies</span>
        </span>
        <span className={`block text-[10px] font-bold uppercase tracking-[0.2em] ${light ? "text-navy-foreground/70" : "text-muted-foreground"}`}>
          Limited
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <Brand />
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
              className="rounded-full px-4 py-2 text-sm font-bold text-muted-foreground transition hover:text-foreground data-[status=active]:bg-accent data-[status=active]:text-accent-foreground">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="hidden rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-elegant lg:inline-flex">
          Request a quote
        </Link>
        <button className="lg:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-border px-5 py-3 lg:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 font-bold">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Brand light />
          <p className="mt-4 max-w-sm text-sm text-navy-foreground/70">
            Your trusted import and export partner — exporting Malawian groundnuts and pigeon peas, importing quality building materials.
          </p>
          <p className="mt-4 text-xs text-navy-foreground/50">Company No. COY-RQU6EPN · TIN 71109831</p>
        </div>
        <div>
          <h4 className="mb-3 font-semibold">Explore</h4>
          <ul className="space-y-2 text-sm text-navy-foreground/70">
            {nav.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-navy-foreground">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold">Contact</h4>
          <ul className="space-y-2 text-sm text-navy-foreground/70">
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0" /> info@itrademw.com</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0" /> md@itrademw.com</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0" /> +265 88 186 3128</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0" /> +265 999 037 415</li>
            <li className="flex gap-2"><Globe className="h-4 w-4 shrink-0" /> www.itrademw.com</li>
            <li className="flex gap-3 pt-1"><Facebook className="h-4 w-4" /><Instagram className="h-4 w-4" /> iTrade Supplies Limited</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-foreground/10 py-5 text-center text-xs text-navy-foreground/50">
        © {new Date().getFullYear()} iTrade Supplies Limited. All rights reserved.
        <p className="mt-1">Powered by Magigo Systems</p>
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy text-navy-foreground">
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-secondary/30 blur-3xl" />
      <div className="absolute -bottom-40 left-10 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 md:py-28">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold md:text-6xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-lg text-navy-foreground/75">{children}</div>}
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold text-navy md:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-muted-foreground">{sub}</p>}
    </div>
  );
}

export function meta(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
