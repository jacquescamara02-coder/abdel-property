import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Building2, Briefcase, FileCheck2, KeyRound, LandPlot, MessageCircle, Search, ShieldCheck, Users } from "lucide-react";
import { listings } from "@/data/listings";
import { CATEGORIES, ZONES } from "@/lib/site";
import { CtaBand } from "@/components/site/Layout";
import { CountUp, Eyebrow, PropertyCard, Reveal, SectionTitle, TextLink } from "@/components/site/ui";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ABDEL IMMO — Trouvez le bien immobilier qui vous ressemble" },
      { name: "description", content: "Parcelles, terrains, villas et belles opportunités. À Ouagadougou, nous donnons du concret à vos projets." },
      { property: "og:title", content: "ABDEL IMMO — Agence immobilière de confiance" },
      { property: "og:description", content: "Parcelles, terrains, villas et belles opportunités à Ouagadougou." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const zoneImgs = ["/images/terrain-ouaga.jpg", "/images/villa-ouaga.jpg", "/images/residence-ouaga.jpg"];

function Home() {
  const navigate = useNavigate();
  const featured = listings.filter((l) => l.featured).slice(0, 3);
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-navy-foreground">
        <img src="/images/villa-ouaga.jpg" alt="Villa contemporaine dans un quartier résidentiel de Ouagadougou" fetchPriority="high" className="kenburns absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-navy/90 via-navy/60 to-navy/10" />
        <div className="page-width relative pb-40 pt-8">
          <div className="rise max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em]">
              <span className="size-1.5 rounded-full bg-gold" /> Agence immobilière de confiance
            </div>
            <h1 className="display mt-8 text-6xl md:text-[5.6rem]">Trouvez le bien immobilier <em className="not-italic text-brand">qui vous ressemble.</em></h1>
            <p className="mt-8 max-w-lg leading-relaxed">Parcelles, terrains, villas et belles opportunités. À Ouagadougou, nous donnons du concret à vos projets.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/biens" className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3.5 text-sm font-bold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5">Voir nos biens <ArrowRight size={17} /></Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-md border border-navy-foreground/60 px-5 py-3.5 text-sm font-bold transition-colors duration-200 hover:bg-navy-foreground/10">Nous contacter <ArrowUpRight size={16} /></Link>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2 text-[11px] font-bold">
                <i className="grid size-8 place-items-center rounded-full border-2 border-navy bg-gold/80 not-italic text-navy">A</i>
                <i className="grid size-8 place-items-center rounded-full border-2 border-navy bg-pale not-italic text-navy">I</i>
                <i className="grid size-8 place-items-center rounded-full border-2 border-navy bg-brand not-italic text-navy">+</i>
              </div>
              <span><strong className="block text-xs">Un accompagnement de proximité</strong><small className="text-[11px] opacity-80">De la première visite à la remise des clés</small></span>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="font-mono text-gold">01 / 04</span>
              <span>Des projets bien accompagnés<br />commencent ici.</span>
            </div>
          </div>
        </div>
      </section>

      <div className="page-width relative z-10 -mt-32">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const d = new FormData(e.currentTarget);
            const s: Record<string, string> = {};
            for (const k of ["category", "zone", "maxPrice"]) { const x = String(d.get(k) ?? ""); if (x) s[k] = x; }
            navigate({ to: "/biens", search: s });
          }}
          className="rounded-xl bg-card p-6 shadow-[0_30px_60px_-30px_oklch(0.27_0.03_262/0.4)]"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-lg bg-pale text-primary"><Search size={19} /></span>
              <div><strong className="block font-heading">Que recherchez-vous ?</strong><small className="text-xs text-muted-foreground">Quelques critères, et nous trouvons la suite.</small></div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground"><ShieldCheck size={14} className="text-primary" /> Une recherche en confiance</span>
          </div>
          <div className="grid items-end gap-4 md:grid-cols-[1fr_1.2fr_1fr_auto]">
            <label className="text-[11px] text-muted-foreground">Type de bien
              <select name="category" className="mt-1 w-full border-b bg-transparent py-2 text-sm text-foreground outline-hidden focus:border-primary">
                <option value="">Tous les types</option>
                {CATEGORIES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
              </select>
            </label>
            <label className="text-[11px] text-muted-foreground">Localisation
              <select name="zone" className="mt-1 w-full border-b bg-transparent py-2 text-sm text-foreground outline-hidden focus:border-primary">
                <option value="">Ouagadougou…</option>
                {ZONES.map((z) => <option key={z}>{z}</option>)}
              </select>
            </label>
            <label className="text-[11px] text-muted-foreground">Budget maximum
              <input name="maxPrice" type="number" min="0" placeholder="Votre budget" className="mt-1 w-full border-b bg-transparent py-2 text-sm text-foreground outline-hidden focus:border-primary" />
            </label>
            <button className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5">Rechercher <ArrowRight size={17} /></button>
          </div>
        </form>
      </div>

      <section className="page-width py-24">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="Sélection ABDEL IMMO" title="Des biens à découvrir" subtitle="Une sélection soignée pour donner forme à vos projets." />
          <TextLink to="/biens">Voir tout le catalogue</TextLink>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((l, i) => <Reveal key={l.id} delay={i * 100}><PropertyCard l={l} /></Reveal>)}
        </div>
      </section>

      <section className="bg-muted py-24">
        <div className="page-width grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative overflow-hidden rounded-xl">
            <img src="/images/residence-ouaga.jpg" alt="Architecture résidentielle contemporaine à Ouagadougou" loading="lazy" className="aspect-[4/4.2] w-full object-cover" />
            <div className="absolute inset-3 rounded-lg border border-gold/70" />
            <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded bg-card px-3 py-2 text-[11px] font-semibold"><span className="size-2 rounded-full bg-primary" /> Ouagadougou, Burkina Faso</span>
          </Reveal>
          <Reveal delay={100}>
            <Eyebrow>À propos d’ABDEL IMMO</Eyebrow>
            <h2 className="display text-5xl md:text-6xl">Le bon conseil.<br /><span className="text-primary">Au bon endroit.</span></h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">Un projet immobilier ne se résume pas à une adresse. Il faut comprendre le quartier, vérifier les documents et avancer au rythme qui vous convient. C’est notre manière de travailler.</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {[[ShieldCheck, "Sécurité foncière", "Des démarches suivies avec sérieux."], [Users, "Présence locale", "Une vraie connaissance du terrain."], [FileCheck2, "Accompagnement complet", "À chaque étape, sans zone grise."], [MessageCircle, "Échange transparent", "Un interlocuteur joignable, simplement."]].map(([Ic, t, d]) => {
                const I = Ic as typeof ShieldCheck;
                return <div key={t as string} className="flex gap-3"><I size={20} className="shrink-0 text-primary" /><span><strong className="block text-sm">{t as string}</strong><small className="text-xs text-muted-foreground">{d as string}</small></span></div>;
              })}
            </div>
            <div className="mt-8"><TextLink to="/services" hash="a-propos">Découvrir notre approche</TextLink></div>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy text-navy-foreground">
        <div className="page-width grid grid-cols-2 py-10 md:grid-cols-4">
          {[[11, "+", "zones couvertes"], [100, "+", "clients accompagnés"], [50, "+", "biens vendus"], [100, "%", "engagement à vos côtés"]].map(([n, s, l], i) => (
            <div key={l as string} className={`py-4 text-center ${i ? "md:border-l md:border-navy-foreground/15" : ""}`}>
              <strong className="display block text-4xl text-gold"><CountUp to={n as number} suffix={s as string} /></strong>
              <span className="mt-2 block text-xs">{l as string}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="page-width py-24">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="Au cœur du Grand Ouaga" title="Des quartiers, des possibilités" subtitle="Une présence dans les zones qui font grandir vos projets." />
          <TextLink to="/biens" hash="zones">Toutes nos zones</TextLink>
        </Reveal>
        <div className="grid gap-3.5 md:grid-cols-3">
          {ZONES.slice(0, 6).map((z, i) => (
            <Reveal key={z} delay={(i % 3) * 80} className={[0, 3].includes(i) ? "md:col-span-2" : ""}>
              <Link to="/biens" search={{ zone: z }} className="zoom-img group relative block h-[185px] overflow-hidden rounded-xl">
                <img src={zoneImgs[i % 3]} alt="" loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-navy/85 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-navy-foreground">
                  <span><small className="block font-mono text-[10px] uppercase tracking-wider opacity-80">{String(i + 1).padStart(2, "0")} · Zone d’intervention</small><strong className="font-heading text-lg tracking-tight">{z}</strong></span>
                  <ArrowUpRight size={18} className="text-gold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-muted py-24">
        <div className="page-width">
          <Reveal className="mb-10"><SectionTitle eyebrow="Investir autrement" title="De l’espace pour voir plus loin." subtitle="Des terrains et des lieux à fort potentiel, repérés avec une lecture attentive du territoire." /></Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {[[Building2, "Espaces commerciaux", "Des emplacements pour accueillir votre activité.", "local_commercial"], [LandPlot, "Terrains en bordure de goudron", "Une visibilité et un accès qui comptent.", "terrain"], [Briefcase, "Locaux et immeubles professionnels", "Des surfaces pensées pour votre croissance.", "immeuble_pro"]].map(([Ic, t, d, c], i) => {
              const I = Ic as typeof Building2;
              return (
                <Reveal key={t as string} delay={i * 100}>
                  <Link to="/biens" search={{ category: c as string }} className="lift flex min-h-[110px] gap-3 rounded-xl border bg-card p-5">
                    <I size={20} className="shrink-0 text-primary" />
                    <span className="flex-1"><strong className="block text-sm">{t as string}</strong><small className="text-xs text-muted-foreground">{d as string}</small></span>
                    <ArrowUpRight size={16} className="text-gold" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="page-width bg-card py-20 border-t-2 border-gold">
        <Reveal className="mb-12"><SectionTitle center eyebrow="Nos services" title="Votre projet, notre attention." subtitle="L’essentiel de l’immobilier, avec une équipe à vos côtés." /></Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {[[KeyRound, "Vente", "Valoriser votre bien avec une stratégie claire."], [Search, "Acquisition", "Choisir et sécuriser le bien qui vous convient."], [FileCheck2, "Accompagnement", "Des documents aux démarches, à chaque étape."]].map(([Ic, t, d], i) => {
            const I = Ic as typeof KeyRound;
            return (
              <Reveal key={t as string} delay={i * 100}>
                <Link to="/services" className="lift group block min-h-[170px] border-t-2 border-gold bg-card p-6 shadow-sm">
                  <div className="flex justify-between"><I size={21} className="text-primary" /><ArrowRight size={16} className="text-gold transition-transform duration-200 group-hover:translate-x-1" /></div>
                  <strong className="mt-4 block font-heading text-lg">{t as string}</strong>
                  <small className="mt-2 block text-xs text-muted-foreground">{d as string}</small>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
