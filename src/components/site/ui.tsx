import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Bath, LandPlot, MapPin, Star } from "lucide-react";
import type { Property } from "@/lib/properties";
import { categoryLabel, formatPrice, formatSurface, imageFor, statusLabel } from "@/lib/site";

export function WhatsAppIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.898 9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.464 3.488" />
    </svg>
  );
}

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

export function PropertyCard({ l }: { l: Property }) {
  return (
    <article className="lift zoom-img group overflow-hidden rounded-xl border bg-card">
      <Link to="/biens/$id" params={{ id: String(l.id) }} className="relative block aspect-[16/10] overflow-hidden">
        <img src={l.photos[0] ?? imageFor(l.category)} alt={l.title} loading="lazy" className="h-full w-full object-cover" />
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


