import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { SlidersHorizontal, SearchX, School, Tractor, HeartHandshake, Baby, Factory, Building } from "lucide-react";
import { publishedPropertiesQuery } from "@/lib/properties.queries";
import { CATEGORIES, WA, ZONES, categoryLabel } from "@/lib/site";
import { CtaBand } from "@/components/site/Layout";
import { PageHero, PropertyCard, Reveal, SectionTitle, Eyebrow, WhatsAppIcon } from "@/components/site/ui";
import { InquiryForm } from "@/components/site/forms";

type S = { tab?: string; category?: string; zone?: string; status?: string; minPrice?: string; maxPrice?: string; minSurface?: string; maxSurface?: string; sort?: string };
const KEYS = ["tab", "category", "zone", "status", "minPrice", "maxPrice", "minSurface", "maxSurface", "sort"] as const;

export const Route = createFileRoute("/biens/")({
  validateSearch: (raw: Record<string, unknown>): S => {
    const out: S = {};
    for (const k of KEYS) { const v = raw[k]; if (v !== undefined && v !== "") out[k] = String(v); }
    return out;
  },
  head: () => ({
    meta: [
      { title: "Nos biens immobiliers — ABDEL IMMO" },
      { name: "description", content: "Recherchez parcelles, terrains, maisons, appartements et opportunités professionnelles à Ouagadougou." },
      { property: "og:title", content: "Nos biens immobiliers — ABDEL IMMO" },
      { property: "og:description", content: "Parcelles, terrains, maisons et opportunités professionnelles à Ouagadougou." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(publishedPropertiesQuery()),
  component: Biens,
});

const groups: Record<string, string[]> = {
  land: ["terrain", "parcelle"],
  built: ["villa", "mini-villa", "appartement", "celibatorium", "residence"],
  business: ["local_commercial", "immeuble_pro", "grande_surface", "projet_industriel"],
};

const inputCls = "mt-1.5 w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm outline-hidden focus:border-primary";

function Biens() {
  const s = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data: listings } = useSuspenseQuery(publishedPropertiesQuery());
  const set = (k: keyof S, v: string) => navigate({ to: ".", search: (p: S) => { const n = { ...p }; if (v) n[k] = v; else delete n[k]; return n; }, replace: true, resetScroll: false });
  const tab = s.tab ?? "all";
  const num = (x?: string) => (x ? Number(x) : undefined);
  let res = listings.filter((l) =>
    (tab === "all" || (groups[tab] ?? []).includes(l.category)) &&
    (!s.category || l.category === s.category) && (!s.zone || l.zone === s.zone) &&
    (!s.status || l.status === s.status) &&
    (num(s.minPrice) === undefined || l.price >= num(s.minPrice)!) && (num(s.maxPrice) === undefined || l.price <= num(s.maxPrice)!) &&
    (num(s.minSurface) === undefined || l.surfaceValue >= num(s.minSurface)!) && (num(s.maxSurface) === undefined || l.surfaceValue <= num(s.maxSurface)!),
  );
  res = s.sort === "price_asc" ? [...res].sort((a, b) => a.price - b.price) : s.sort === "price_desc" ? [...res].sort((a, b) => b.price - a.price) : res;
  const reset = () => navigate({ to: ".", search: {}, resetScroll: false });

  return (
    <>
      <PageHero eyebrow="Catalogue immobilier" title="Le prochain chapitre commence ici." subtitle="Parcourez les biens disponibles et affine z votre recherche en quelques critères." crumbs={["Accueil", "Nos biens immobiliers"]} />
      <div className="page-width py-14" id="catalogue">
        <div role="tablist" className="mb-8 flex flex-wrap gap-2">
          {[["all", "Tous les biens"], ["land", "Terrains"], ["built", "Biens construits"], ["business", "Professionnels"]].map(([k, l]) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => set("tab", k === "all" ? "" : k!)} className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${tab === k ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary"}`}>{l}</button>
          ))}
        </div>
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="h-fit space-y-4 rounded-xl border bg-card p-5 lg:sticky lg:top-32">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-bold"><SlidersHorizontal size={16} /> Affiner la recherche</span>
              <button onClick={reset} className="text-xs font-semibold text-primary">Effacer</button>
            </div>
            <label className="block text-xs font-semibold">Localisation
              <select value={s.zone ?? ""} onChange={(e) => set("zone", e.target.value)} className={inputCls}><option value="">Toutes les zones</option>{ZONES.map((z) => <option key={z}>{z}</option>)}</select>
            </label>
            <label className="block text-xs font-semibold">Type de bien
              <select value={s.category ?? ""} onChange={(e) => set("category", e.target.value)} className={inputCls}><option value="">Tous les types</option>{CATEGORIES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs font-semibold">Prix min.<input type="number" min="0" placeholder="FCFA" value={s.minPrice ?? ""} onChange={(e) => set("minPrice", e.target.value)} className={inputCls} /></label>
              <label className="block text-xs font-semibold">Prix max.<input type="number" min="0" placeholder="FCFA" value={s.maxPrice ?? ""} onChange={(e) => set("maxPrice", e.target.value)} className={inputCls} /></label>
              <label className="block text-xs font-semibold">Surface min.<input type="number" min="0" placeholder="m² / ha" value={s.minSurface ?? ""} onChange={(e) => set("minSurface", e.target.value)} className={inputCls} /></label>
              <label className="block text-xs font-semibold">Surface max.<input type="number" min="0" placeholder="m² / ha" value={s.maxSurface ?? ""} onChange={(e) => set("maxSurface", e.target.value)} className={inputCls} /></label>
            </div>
            <label className="block text-xs font-semibold">Statut du terrain
              <select value={s.status ?? ""} onChange={(e) => set("status", e.target.value)} className={inputCls}><option value="">Tous les statuts</option><option value="loti">Loti</option><option value="non_loti">Non loti</option><option value="viabilise">Viabilisé</option></select>
            </label>
            <div>
              <span className="text-xs font-semibold">Recherches fréquentes</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {["parcelle", "terrain", "villa"].map((c) => <button key={c} onClick={() => set("category", c)} className="rounded-full bg-pale px-3 py-1.5 text-xs font-semibold text-secondary-foreground transition-colors duration-200 hover:bg-primary hover:text-primary-foreground">{categoryLabel(c)}</button>)}
              </div>
            </div>
          </aside>
          <div>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div><small className="text-[11px] font-bold tracking-[0.14em] text-primary">NOTRE CATALOGUE</small><h2 className="display text-3xl">{res.length} bien{res.length > 1 ? "s" : ""} à découvrir</h2></div>
              <label className="flex items-center gap-2 text-sm">Trier par
                <select aria-label="Trier les biens" value={s.sort ?? ""} onChange={(e) => set("sort", e.target.value)} className="rounded-md border bg-card px-3 py-2"><option value="">Plus récents</option><option value="price_asc">Prix croissant</option><option value="price_desc">Prix décroissant</option></select>
              </label>
            </div>
            {res.length ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{res.map((l) => <PropertyCard key={l.id} l={l} />)}</div>
            ) : (
              <div className="rounded-xl border bg-card p-10 text-center">
                <SearchX className="mx-auto text-primary" size={32} />
                <h3 className="mt-3 font-semibold">Aucun bien ne correspond à votre recherche</h3>
                <p className="mt-1 text-sm text-muted-foreground">Essayez d’élargir vos critères ou contactez-nous pour une recherche personnalisée.</p>
                <a href={WA} target="_blank" rel="noreferrer" aria-label="Parler à un conseiller sur WhatsApp" title="Parler à un conseiller sur WhatsApp" className="mx-auto mt-4 grid size-11 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5"><WhatsAppIcon size={20} /></a>
              </div>
            )}
          </div>
        </div>
      </div>

      <section id="zones" className="bg-muted py-24">
        <div className="page-width">
          <Reveal className="mb-10"><SectionTitle eyebrow="Du Grand Ouaga à vos projets" title="Nos zones d’intervention" subtitle="Des quartiers et localités que nous connaissons, et que nous prenons le temps de vous faire découvrir." /></Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ZONES.map((z) => (
              <Link key={z} to="/biens" search={{ zone: z }} hash="catalogue" className="lift flex items-center gap-3 rounded-xl border bg-card p-4">
                <span className="size-1.5 shrink-0 rounded-full bg-gold" /><strong className="text-sm">{z}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="grands-projets" className="page-width grid gap-12 py-24 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>Foncier & investissement</Eyebrow>
          <h2 className="display text-4xl md:text-5xl">Un lieu pour les idées qui comptent.</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">Des domaines destinés aux écoles, fermes, ONG, fondations, orphelinats, usines et entreprises. Faites-nous part de votre ambition : nous étudions le terrain avec vous.</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[[School, "Écoles"], [Tractor, "Fermes"], [HeartHandshake, "ONG & fondations"], [Baby, "Orphelinats"], [Factory, "Usines"], [Building, "Entreprises"]].map(([Ic, t]) => {
              const I = Ic as typeof School;
              return <span key={t as string} className="flex items-center gap-2 rounded-lg bg-pale px-3 py-3 text-sm font-semibold text-secondary-foreground"><I size={17} /> {t as string}</span>;
            })}
          </div>
        </Reveal>
        <Reveal delay={100} className="rounded-xl border bg-card p-7">
          <small className="text-[11px] font-bold tracking-[0.14em] text-primary">ÉTUDE PERSONNALISÉE</small>
          <h3 className="display mb-6 mt-1 text-2xl">Décrivez votre projet</h3>
          <InquiryForm />
        </Reveal>
      </section>
      <CtaBand />
    </>
  );
}
