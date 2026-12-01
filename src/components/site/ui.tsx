import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Bath, LandPlot, MapPin, Star } from "lucide-react";
import type { Listing } from "@/data/listings";
import { categoryLabel, formatPrice, formatSurface, imageFor, statusLabel } from "@/lib/site";

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(to);
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1400);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {n}
      <small className="text-[0.55em]">{suffix}</small>
    </span>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div className={`mb-3 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.14em] ${light ? "text-gold" : "text-primary"}`}>
      <span className="h-px w-5 bg-gold" />
      {children}
    </div>
  );
}

export function SectionTitle({ eyebrow, title, subtitle, center = false }: { eyebrow?: string; title: ReactNode; subtitle?: string; center?: boolean }) {
  return (
    <div className={center ? "flex flex-col items-center text-center" : ""}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="display text-4xl text-foreground md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, subtitle, crumbs }: { eyebrow: string; title: string; subtitle: string; crumbs: string[] }) {
  return (
    <section className="relative overflow-hidden bg-navy text-navy-foreground">
      <img src="/images/residence-ouaga.jpg" alt="" className="kenburns absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-linear-to-r from-navy via-navy/85 to-navy/40" />
      <div className="page-width rise relative py-20 md:py-28">
        <nav aria-label="Fil d’Ariane" className="mb-6 text-xs text-navy-foreground/70">
          <Link to="/" className="hover:text-brand">{crumbs[0]}</Link> <span className="mx-1">/</span> <span>{crumbs[1]}</span>
        </nav>
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="display max-w-3xl text-5xl md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-xl text-navy-foreground/80">{subtitle}</p>
      </div>
    </section>
  );
}

export function PropertyCard({ l }: { l: Listing }) {
  return (
    <article className="lift zoom-img group overflow-hidden rounded-xl border bg-card">
      <Link to="/biens/$id" params={{ id: String(l.id) }} className="relative block aspect-[16/10] overflow-hidden">
        <img src={imageFor(l.category)} alt={l.title} loading="lazy" className="h-full w-full object-cover" />
        <span className="absolute left-3 top-3 rounded-md bg-card px-2.5 py-1 text-[11px] font-semibold">{categoryLabel(l.category)}</span>
        {l.featured && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-gold px-2.5 py-1 text-[11px] font-semibold text-navy">
            <Star size={11} fill="currentColor" /> À la une
          </span>
        )}
      </Link>
      <div className="p-5">
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin size={13} className="text-primary" /> {l.zone}</p>
        <h3 className="mt-2 font-semibold leading-snug tracking-tight">
          <Link to="/biens/$id" params={{ id: String(l.id) }} className="hover:text-primary">{l.title}</Link>
        </h3>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1"><LandPlot size={13} /> {formatSurface(l.surfaceValue, l.surfaceUnit)}</span>
          {l.bathrooms != null && <span className="inline-flex items-center gap-1"><Bath size={13} /> {l.bathrooms} s. d’eau</span>}
          <span className="rounded bg-pale px-2 py-0.5 text-secondary-foreground">{statusLabel(l.status)}</span>
        </div>
        <div className="mt-4 flex items-center justify-between border-t pt-4">
          <strong className="font-heading font-bold tracking-tight text-primary">{formatPrice(l.price)}</strong>
          <Link to="/biens/$id" params={{ id: String(l.id) }} aria-label={`Voir ${l.title}`} className="grid size-8 place-items-center rounded-full border text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function TextLink({ to, hash, children }: { to: string; hash?: string; children: ReactNode }) {
  return (
    <Link to={to} {...(hash ? { hash } : {})} className="group inline-flex items-center gap-2 text-sm font-bold text-primary">
      {children} <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
  );
}


