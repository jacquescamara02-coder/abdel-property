import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Facebook, Instagram, MapPin, Menu, Phone, UserRound, X } from "lucide-react";
import { FACEBOOK, INSTAGRAM, NAV, PHONE, PHONE2, WA } from "@/lib/site";
import { Eyebrow, WhatsAppIcon } from "./ui";

function NavA({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const [path, hash] = href.split("#");
  return (
    <Link to={path || "/"} {...(hash ? { hash } : {})} className={className}>
      {children}
    </Link>
  );
}

function Header({ sessionEmail }: { sessionEmail: string | null }) {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); setDrop(false); }, [pathname]);
  const link = (to: string, label: string) => {
    const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
    return (
      <Link to={to} className={`relative py-2 text-[13px] font-medium transition-colors duration-200 hover:text-primary ${active ? "text-primary after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-primary" : "text-foreground"}`}>
        {label}
      </Link>
    );
  };
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  return (
    <>
    <header className="sticky top-0 z-40 bg-card/95 backdrop-blur">
      <div className="border-b bg-background">
        <div className="page-width flex h-8 items-center justify-end text-[11px] text-muted-foreground sm:justify-between">
          <span className="hidden sm:inline">Votre partenaire immobilier à Ouagadougou</span>
          <a href={`tel:+226${PHONE}`} className="font-semibold text-primary">+226 73 77 23 44</a>
        </div>
      </div>
      <div className="border-b">
        <div className="page-width flex h-[76px] items-center justify-between gap-6">
          <Link to="/" aria-label="ABDEL IMMO, accueil" className="shrink-0">
            <img src="/images/abdel-immo-logo.jpeg" alt="ABDEL IMMO" className="h-14 w-auto" />
          </Link>
          <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
            {link("/", "Accueil")}
            {link("/biens", "Nos biens")}
            {link("/services", "Services")}
            {link("/galerie", "Galerie")}
            <div className="relative" onMouseLeave={() => setDrop(false)}>
              <button onClick={() => setDrop((v) => !v)} onMouseEnter={() => setDrop(true)} aria-expanded={drop} className="flex items-center gap-1 py-2 text-[13px] font-medium transition-colors duration-200 hover:text-primary">
                Explorer <ChevronDown size={15} className={`transition-transform duration-200 ${drop ? "rotate-180" : ""}`} />
              </button>
              {drop && (
                <div className="absolute left-1/2 top-full z-50 w-[520px] -translate-x-1/2 pt-3">
                  <div className="grid grid-cols-2 gap-1 rounded-xl border bg-card p-3 shadow-xl">
                    {NAV.map(([t, s, h]) => (
                      <NavA key={t} href={h} className="rounded-lg p-3 transition-colors duration-200 hover:bg-pale">
                        <span className="block text-sm font-semibold">{t}</span>
                        <small className="text-xs text-muted-foreground">{s}</small>
                      </NavA>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {link("/contact", "Contact")}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/admin" aria-label={sessionEmail ? "Ouvrir mon espace propriétaire" : "Connexion à l’espace propriétaire"} title={sessionEmail ? "Mon espace" : "Espace propriétaire"} className="hidden h-11 items-center gap-2 rounded-md border px-3 text-xs font-semibold transition-colors duration-200 hover:bg-pale sm:flex">
              <UserRound size={17} /><span className="hidden xl:inline">{sessionEmail ? "Mon espace" : "Espace pro"}</span>
            </Link>
            <a href={WA} target="_blank" rel="noreferrer" aria-label="Contacter ABDEL IMMO sur WhatsApp" title="WhatsApp" className="hidden size-11 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 sm:grid">
              <WhatsAppIcon size={21} />
            </a>
            <button onClick={() => setOpen(true)} aria-label="Ouvrir le menu" className="grid size-11 place-items-center rounded-md border lg:hidden"><Menu size={20} /></button>
          </div>
        </div>
      </div>
    </header>
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[60] flex flex-col bg-card lg:hidden">
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b px-5">
            <img src="/images/abdel-immo-logo.jpeg" alt="ABDEL IMMO" className="h-12 w-auto" />
            <button onClick={() => setOpen(false)} aria-label="Fermer" className="grid size-11 place-items-center rounded-md border transition-colors duration-200 hover:bg-pale"><X /></button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 pb-6 pt-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Explorer ABDEL IMMO</p>
            {NAV.map(([t, s, h], i) => (
              <NavA key={t} href={h} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b py-4 transition-colors duration-200 hover:text-primary">
                <span data-testid={`mobile-nav-${i + 1}`} className="min-w-0">
                  <span className="block text-base font-semibold">{t}</span>
                  <small className="block text-sm text-muted-foreground">{s}</small>
                </span>
                <ArrowRight size={18} className="shrink-0 text-primary" />
              </NavA>
            ))}
            <NavA href="/admin" className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b py-4 transition-colors duration-200 hover:text-primary">
              <span className="min-w-0"><span className="block text-base font-semibold">{sessionEmail ? "Mon espace" : "Espace propriétaire"}</span><small className="block text-sm text-muted-foreground">Publication et gestion des annonces</small></span>
              <UserRound size={18} className="shrink-0 text-primary" />
            </NavA>
          </div>
          <div className="grid shrink-0 grid-cols-[1fr_auto] items-center gap-3 border-t p-5">
            <a href={`tel:+226${PHONE}`} className="flex items-center justify-center gap-2 rounded-md border px-4 py-3 text-sm font-bold"><Phone size={16} /> Appeler</a>
            <a href={WA} target="_blank" rel="noreferrer" aria-label="Contacter ABDEL IMMO sur WhatsApp" title="WhatsApp" className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground"><WhatsAppIcon size={20} /></a>
          </div>
        </div>
      )}
    </>
  );
}

export function CtaBand() {
  return (
    <section className="relative overflow-hidden border-l-4 border-gold bg-linear-to-r from-[oklch(0.5_0.14_148)] to-[oklch(0.6_0.17_145)] text-primary-foreground">
      <div aria-hidden className="absolute right-[20%] top-1/2 size-[420px] -translate-y-1/2 rounded-full border border-primary-foreground/15" />
      <div aria-hidden className="absolute right-[24%] top-1/2 size-[260px] -translate-y-1/2 rounded-full border border-primary-foreground/15" />
      <div className="page-width relative flex flex-col justify-between gap-10 py-20 md:flex-row md:items-center">
        <div>
          <Eyebrow light>À votre écoute</Eyebrow>
          <h2 className="display text-4xl md:text-5xl">Un projet immobilier ?<br /><span className="text-pale/80 text-[oklch(0.88_0.12_145)]">Parlons-en.</span></h2>
          <p className="mt-4">Un appel suffit pour commencer à avancer.</p>
        </div>
        <div className="flex w-full flex-col gap-3 md:w-64">
          <a href={`tel:+226${PHONE}`} className="flex items-center justify-center gap-2 rounded-md border border-primary-foreground/50 px-5 py-3.5 text-sm font-bold transition-colors duration-200 hover:bg-primary-foreground/10"><Phone size={18} /> +226 73 77 23 44</a>
          <a href={WA} target="_blank" rel="noreferrer" aria-label="Contacter ABDEL IMMO sur WhatsApp" title="WhatsApp" className="grid size-12 place-items-center self-center rounded-full bg-brand text-navy transition-transform duration-200 hover:-translate-y-0.5"><WhatsAppIcon size={22} /></a>
          <Link to="/contact" hash="rendez-vous" className="flex items-center justify-center gap-2 py-2 text-sm font-bold">Prendre rendez-vous <ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}

const SOCIALS: { href: string; label: string; icon: ReactNode }[] = [
  { href: FACEBOOK, label: "ABDEL IMMO sur Facebook", icon: <Facebook size={15} /> },
  { href: INSTAGRAM, label: "ABDEL IMMO sur Instagram", icon: <Instagram size={15} /> },
  { href: WA, label: "ABDEL IMMO sur WhatsApp", icon: <WhatsAppIcon size={15} /> },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex gap-2 ${className}`}>
      {SOCIALS.map(({ href, label, icon }) => (
        <a key={label} href={href} aria-label={label} title={label} target="_blank" rel="noopener noreferrer" className="grid size-9 place-items-center rounded-full border border-navy-foreground/40 text-navy-foreground transition-colors duration-200 hover:border-brand hover:bg-brand hover:text-navy">{icon}</a>
      ))}
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="page-width grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="inline-block rounded bg-card p-2"><img src="/images/abdel-immo-logo.jpeg" alt="ABDEL IMMO" className="h-14 w-auto" loading="lazy" /></div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-navy-foreground/80">Des choix immobiliers éclairés, au plus près de vos projets et de votre réalité.</p>
          <SocialLinks className="mt-5" />
        </div>
        <div>
          <h3 className="mb-4 font-semibold tracking-tight">Explorer</h3>
          <ul className="space-y-2.5 text-sm text-navy-foreground/80">
            {NAV.map(([t, , h]) => <li key={t}><NavA href={h} className="transition-colors duration-200 hover:text-brand">{t}</NavA></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-semibold tracking-tight">À votre écoute</h3>
          <ul className="space-y-3 text-sm text-navy-foreground/80">
            <li><a href={`tel:+226${PHONE}`} className="flex gap-3 hover:text-brand"><Phone size={16} className="text-brand" /> 73 77 23 44</a></li>
            <li><a href={`tel:+226${PHONE2}`} className="flex gap-3 hover:text-brand"><Phone size={16} className="text-brand" /> 75 76 94 94</a></li>
            <li className="flex gap-3"><MapPin size={17} className="shrink-0 text-brand" /><span>Nagrin, vers la station ORIX<br />Ouagadougou, Burkina Faso</span></li>
          </ul>
        </div>
      </div>
      <div className="page-width flex flex-col justify-between gap-2 border-t border-navy-foreground/15 py-5 text-xs text-navy-foreground/60 sm:flex-row">
        <span>© 2026 ABDEL IMMO — Tous droits réservés</span>
        <span>Ouagadougou · Burkina Faso</span>
      </div>
    </footer>
  );
}

export function SiteLayout({ children, sessionEmail = null }: { children: ReactNode; sessionEmail?: string | null }) {
  return (
    <div className="min-h-screen">
      <Header sessionEmail={sessionEmail} />
      <main>{children}</main>
      <Footer />
      <a href={WA} target="_blank" rel="noreferrer" aria-label="Contacter ABDEL IMMO sur WhatsApp" title="WhatsApp" data-testid="link-floating-whatsapp" className="whatsapp-float fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-brand text-navy shadow-lg">
        <WhatsAppIcon size={26} />
      </a>
    </div>
  );
}
