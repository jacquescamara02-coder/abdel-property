import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Building2, Briefcase, FileCheck2, KeyRound, LandPlot, MapPin, MessageCircle, Search, ShieldCheck, Users } from "lucide-react";
import { publishedPropertiesQuery } from "@/lib/properties.queries";
import { ZONES } from "@/lib/site";
import { CtaBand } from "@/components/site/Layout";
import { CountUp, Eyebrow, PropertyCard, Reveal, SectionTitle, TextLink } from "@/components/site/ui";
import { HomeSearchForm } from "@/components/site/HomeSearchForm";
import statutsDoc from "@/assets/statuts-abdel-immo.jpeg.asset.json";
import ifuDoc from "@/assets/certificat-ifu-abdel-immo.jpeg.asset.json";
import founderPhoto from "@/assets/fondateur-abdel-immo.jpeg.asset.json";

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
  loader: ({ context }) => context.queryClient.ensureQueryData(publishedPropertiesQuery()),
  component: Home,
});

function Home() {
  const navigate = useNavigate();
  const properties = Route.useLoaderData();
  const featured = properties.filter((l) => l.featured).slice(0, 3);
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
            <h1 className="display mt-8 text-5xl md:text-7xl">Trouvez le bien immobilier <em className="not-italic text-brand">qui vous ressemble.</em></h1>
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
          </div>
        </div>
      </section>

      <div className="page-width relative z-10 -mt-32">
        <HomeSearchForm onSearch={(search) => { void navigate({ to: "/biens", search }); }} />
      </div>

      <section className="page-width py-24">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="Sélection ABDEL IMMO" title="Des biens à découvrir" subtitle="Une sélection soignée pour donner forme à vos projets." />
          <TextLink to="/biens">Voir tout le catalogue</TextLink>
        </Reveal>
        {featured.length === 0 && <p className="rounded-xl border bg-card p-8 text-center text-muted-foreground">Nos prochaines offres arrivent bientôt. Contactez-nous pour connaître les biens disponibles.</p>}
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((l, i) => <Reveal key={l.id} delay={i * 100}><PropertyCard l={l} /></Reveal>)}
        </div>
      </section>

      <section className="bg-muted py-24">
        <div className="page-width grid items-center gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]">
          <Reveal className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="relative overflow-hidden">
              <img src={founderPhoto.url} alt="Portrait du fondateur et président-directeur général d’ABDEL IMMO" width={960} height={1280} loading="lazy" className="aspect-[3/4] w-full object-cover object-top" />
              <div className="absolute inset-3 rounded-lg border border-gold/70" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
              <span>
                <strong className="block font-heading text-lg">ABDEL</strong>
                <small className="text-xs text-muted-foreground">Président-directeur général &amp; fondateur</small>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-pale px-3 py-1.5 text-[11px] font-semibold text-secondary-foreground"><span className="size-1.5 rounded-full bg-primary" /> Depuis 2010</span>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Eyebrow>À propos du fondateur</Eyebrow>
            <h2 className="display text-4xl md:text-5xl">Seize ans à vos côtés, <span className="text-primary">sur le terrain.</span></h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">ABDEL IMMO a été fondée en 2010. Son fondateur en est le président-directeur général : c’est aussi le responsable qui suit chaque dossier, de la première visite à la remise des clés.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">En 16 années d’expérience, il a vendu plus de mille parcelles et accompagné des projets de toutes tailles : un premier terrain, une maison familiale, un espace professionnel.</p>
            {/* Le texte du fondateur envoyé par le client se collera ici. */}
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
          <div className="py-4 text-center">
            <strong className="display block text-4xl text-gold">2010</strong>
            <span className="mt-2 block text-xs">année de création</span>
          </div>
          {[[16, "+", "années d’expérience"], [1000, "+", "parcelles vendues"], [11, "+", "zones couvertes"]].map(([n, s, l]) => (
            <div key={l as string} className="py-4 text-center md:border-l md:border-navy-foreground/15">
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
            <Reveal key={z} delay={(i % 3) * 80}>
              <Link to="/biens" search={{ zone: z }} className="lift group flex min-h-[132px] items-center gap-4 rounded-xl border bg-card p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-pale text-primary"><MapPin size={20} /></span>
                <span className="min-w-0 flex-1">
                  <small className="block text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">Zone d’intervention</small>
                  <strong className="mt-1 block font-heading text-lg">{z}</strong>
                </span>
                <ArrowUpRight size={18} className="shrink-0 text-gold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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

      <section className="bg-muted py-24" aria-labelledby="documents-title">
        <div className="page-width grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <Reveal>
            <Eyebrow>Société déclarée</Eyebrow>
            <h2 id="documents-title" className="display mt-3 text-4xl md:text-5xl">Une agence en règle, <span className="text-primary">en toute transparence.</span></h2>
            <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">ABDEL IMMO est une société officiellement enregistrée au Burkina Faso. Nos documents sont consultables ici.</p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {[["Forme juridique", "SARL"], ["IFU", "00263258A"], ["RCCM", "BF-OUA-01-2025-B13-03745"], ["Siège", "Ouagadougou, Secteur 16"]].map(([k, v]) => (
                <div key={k} className="rounded-xl border bg-card p-4"><dt className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">{k}</dt><dd className="mt-1 font-heading font-semibold">{v}</dd></div>
              ))}
            </dl>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {[[statutsDoc.url, "Statuts de la société", "Statuts ABDEL IMMO"], [ifuDoc.url, "Certificat IFU", "Certificat d’immatriculation IFU d’ABDEL IMMO"]].map(([src, label, alt], i) => (
              <Reveal key={label} delay={i * 120}>
                <a href={src} target="_blank" rel="noopener noreferrer" className="lift group block cursor-pointer overflow-hidden rounded-xl border bg-card shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                  <img src={src} alt={alt} width={960} height={1280} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none" />
                  <span className="flex items-center justify-between gap-2 p-3 text-sm font-semibold"><span className="flex items-center gap-2"><ShieldCheck size={16} className="shrink-0 text-primary" />{label}</span><ArrowUpRight size={15} className="shrink-0 text-gold" /></span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
