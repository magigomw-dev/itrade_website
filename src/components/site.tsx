import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowRight, Menu, Mail, Phone, Globe, Facebook, Instagram } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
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
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-card text-navy shadow-sm transition hover:border-primary/40 hover:bg-accent hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={open}
            >
              <Menu aria-hidden="true" className="h-5 w-5" />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="flex w-[min(22rem,85vw)] flex-col gap-0 border-l border-border bg-background/95 p-0 backdrop-blur-xl"
          >
            <SheetHeader className="sr-only">
              <SheetTitle>Site navigation</SheetTitle>
              <SheetDescription>Choose a page or request a quote from iTrade Supplies Limited.</SheetDescription>
            </SheetHeader>
            <div className="border-b border-border bg-linear-to-br from-primary/10 via-background to-secondary/15 px-6 pb-6 pt-16">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Explore iTrade</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Moving Malawi’s best to the world.
              </p>
            </div>
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2 p-4">
              {nav.map((n) => (
                <SheetClose asChild key={n.to}>
                  <Link
                    to={n.to}
                    activeOptions={{ exact: true }}
                    className="group flex items-center justify-between rounded-xl border border-transparent px-4 py-3 text-sm font-bold text-muted-foreground transition duration-200 hover:translate-x-1 hover:border-primary/15 hover:bg-accent hover:text-accent-foreground data-[status=active]:border-primary/20 data-[status=active]:bg-accent data-[status=active]:text-accent-foreground"
                  >
                    <span>{n.label}</span>
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <div className="mt-auto border-t border-border p-6">
              <p className="text-sm text-muted-foreground">Need a quote?</p>
              <SheetClose asChild>
                <Link
                  to="/contact"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-5 py-3 font-semibold text-primary-foreground shadow-elegant transition hover:opacity-90"
                >
                  Request a quote <ArrowRight className="h-4 w-4" />
                </Link>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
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
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0" /> <a href="mailto:info@itrademw.com" className="hover:text-navy-foreground">info@itrademw.com</a></li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0" /> <a href="mailto:md@itrademw.com" className="hover:text-navy-foreground">md@itrademw.com</a></li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0" /> <a href="tel:+265881863128" className="hover:text-navy-foreground">+265 88 186 3128</a></li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0" /> <a href="tel:+265999037415" className="hover:text-navy-foreground">+265 999 037 415</a></li>
            <li className="flex gap-2"><Globe className="h-4 w-4 shrink-0" /> www.itrademw.com</li>
            <li className="flex gap-3 pt-1"><Facebook className="h-4 w-4" /><Instagram className="h-4 w-4" /> iTrade Supplies Limited</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-foreground/10 py-5 text-center text-xs text-navy-foreground/50">
        © {new Date().getFullYear()} iTrade Supplies Limited. All rights reserved.
        <p className="mt-1">
          Powered by{" "}
          <a
            href="https://www.magigomw.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-navy-foreground"
          >
            Magigo Systems
          </a>
        </p>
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
