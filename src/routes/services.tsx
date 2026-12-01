import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, ChevronDown, ClipboardCheck, FileCheck2, Handshake, KeyRound, Search, ShieldCheck, Target, Building, Zap, Eye, Clock, Key } from "lucide-react";
import { CtaBand } from "@/components/site/Layout";
import { Eyebrow, PageHero, Reveal, SectionTitle } from "@/components/site/ui";
import { SubmissionForm } from "@/components/site/forms";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services immobiliers & annonces — ABDEL IMMO" },
      { name: "description", content: "Vente, acquisition, gestion et accompagnement immobilier à Ouagadougou. Publiez aussi votre annonce auprès d’ABDEL IMMO." },
      { property: "og:title", content: "Services immobiliers & annonces — ABDEL IMMO" },
      { property: "og:description", content: "Vente, acquisition, gestion et accompagnement immobilier à Ouagadougou." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

const SERVICES: [string, string, typeof KeyRound, string[]][] = [
  ["Vente", "Vendre au bon prix commence par une bonne lecture du marché. Nous vous accompagnons de l’estimation à la remise des clés.", KeyRound, ["Mise en valeur du bien", "Recherche d’acquéreurs", "Suivi jusqu’à la signature"]],
  ["Acquisition", "Trouver un lieu adapté à vos besoins, puis vérifier chaque élément avant de vous engager.", Search, ["Sélection ciblée", "Visites accompagnées", "Vérifications de sécurité"]],
  ["Accompagnement immobilier", "Les documents, les démarches et le suivi peuvent sembler complexes. Nous avançons avec vous, étape par étape.", FileCheck2, ["Conseils personnalisés", "Suivi administratif", "Interlocuteur dédié"]],
  ["Gestion immobilière", "Confiez-nous le suivi quotidien de votre bien et restez informé des décisions importantes.", Building, ["Suivi locatif", "Coordination des interventions", "Compte rendu régulier"]],
];
const STEPS = [["Contact", "Nous prenons le temps de comprendre votre projet."], ["Visite", "Vous découvrez les lieux avec un conseiller."], ["Vérification", "Nous vérifions les documents et répondons à vos questions."], ["Signature", "Vous finalisez avec toutes les informations en main."]];
const FAQ = [
  ["Quels documents faut-il pour acheter un terrain ?", "Nous vérifions les pièces liées au terrain et vous expliquons chaque étape avant tout engagement. La liste dépend de la nature du bien et de sa situation."],
  ["Quelle différence entre terrain loti et non loti ?", "Un terrain loti s’inscrit dans un lotissement avec des parcelles et voies délimitées. Un terrain non loti n’a pas encore suivi cette procédure complète. Nous vous aidons à comprendre les implications."],
  ["Comment se déroule une visite ?", "Nous échangeons d’abord sur votre besoin, puis nous convenons d’un rendez-vous sur place avec un conseiller qui connaît le secteur."],
  ["Existe-t-il des facilités de paiement ?", "Les modalités varient selon le propriétaire et le bien. Nous vous présentons les conditions réelles de chaque offre, sans promesse approximative."],
  ["Comment vérifier les titres fonciers ?", "Notre équipe vous accompagne dans les vérifications auprès des interlocuteurs et services compétents avant de finaliser votre projet."],
  ["Êtes-vous présents après l’achat ?", "Oui. Nous restons disponibles pour vous accompagner dans les démarches qui suivent la transaction et la prise en main du bien."],
];

function Services() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageHero eyebrow="Nos services" title="De bons repères, à chaque étape." subtitle="Une équipe de proximité pour vendre, acheter, louer ou simplement y voir plus clair." crumbs={["Accueil", "Nos services"]} />

      <section className="page-width py-24">
        <Reveal className="mb-12"><SectionTitle eyebrow="À vos côtés" title="Un accompagnement qui va au-delà des clés." subtitle="Des conseils concrets, une présence continue et un regard local sur chaque décision." /></Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {SERVICES.map(([t, d, I, items], i) => (
            <Reveal key={t} delay={(i % 2) * 100}>
              <article className="lift h-full rounded-xl border-t-2 border-gold bg-card p-7 shadow-sm">
                <div className="flex items-center justify-between"><I size={24} className="text-primary" /><small className="font-mono text-xs text-gold">{String(i + 1).padStart(2, "0")} / SERVICE</small></div>
                <h3 className="display mt-5 text-2xl">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
                <ul className="mt-5 space-y-2 text-sm">{items.map((x) => <li key={x} className="flex items-center gap-2"><Check size={15} className="text-primary" /> {x}</li>)}</ul>
                <Link to="/contact" hash="rendez-vous" className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">En parler avec nous <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" /></Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-navy py-24 text-navy-foreground">
        <div className="page-width">
          <Reveal className="mb-12"><Eyebrow light>Simplement, ensemble</Eyebrow><h2 className="display text-4xl md:text-5xl">Comment ça marche</h2><p className="mt-4 opacity-80">Quatre étapes claires. Un interlocuteur à vos côtés.</p></Reveal>
          <ol className="grid gap-6 md:grid-cols-4">
            {STEPS.map(([t, d], i) => (
              <Reveal key={t} delay={i * 100}><li className="border-t border-navy-foreground/20 pt-5"><span className="display text-4xl text-gold">{String(i + 1).padStart(2, "0")}</span><h3 className="mt-3 text-lg font-bold">{t}</h3><p className="mt-2 text-sm opacity-80">{d}</p></li></Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="publier" className="page-width grid gap-12 py-24 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <Eyebrow>Propriétaires & partenaires</Eyebrow>
          <h2 className="display text-4xl md:text-5xl">Votre bien mérite<br /><span className="text-primary">la bonne rencontre.</span></h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">Confiez-nous votre annonce. Notre équipe étudie chaque dossier avant publication afin de présenter des offres utiles et sérieuses.</p>
          <div className="mt-8 space-y-5">
            {[[ClipboardCheck, "Un examen attentif", "Votre dossier est étudié par l’équipe."], [Target, "Une mise en relation ciblée", "Votre annonce rencontre les bons profils."], [ShieldCheck, "Aucune publication automatique", "Nous validons les informations avec vous."]].map(([Ic, t, d]) => {
              const I = Ic as typeof Target;
              return <div key={t as string} className="flex gap-3"><I size={20} className="shrink-0 text-primary" /><span><strong className="block text-sm">{t as string}</strong><small className="text-xs text-muted-foreground">{d as string}</small></span></div>;
            })}
          </div>
          <div className="mt-8 rounded-xl bg-pale p-5 text-sm text-secondary-foreground"><strong>Chaque annonce est vérifiée.</strong> Réponse de notre équipe sous 48 heures ouvrées.</div>
        </Reveal>
        <Reveal delay={100} className="rounded-xl border bg-card p-7">
          <small className="text-[11px] font-bold tracking-[0.14em] text-primary">PUBLIER UNE ANNONCE</small>
          <h3 className="display mt-1 text-2xl">Présentez-nous votre bien.</h3>
          <p className="mb-6 mt-2 text-sm text-muted-foreground">Votre annonce sera examinée par notre équipe avant toute publication.</p>
          <SubmissionForm />
        </Reveal>
      </section>

      <section id="a-propos" className="bg-muted py-24">
        <div className="page-width grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative overflow-hidden rounded-xl">
            <img src="/images/villa-ouaga.jpg" alt="Maison dans un environnement verdoyant à Ouagadougou" loading="lazy" className="aspect-[4/4.2] w-full object-cover" />
            <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded bg-card px-3 py-2 text-[11px] font-semibold"><span className="size-2 rounded-full bg-primary" /> Ouagadougou, Burkina Faso</span>
          </Reveal>
          <Reveal delay={100}>
            <Eyebrow>Notre entreprise</Eyebrow>
            <h2 className="display text-4xl md:text-5xl">ABDEL IMMO,<br /><span className="text-primary">proche de vos réalités.</span></h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">Nous sommes une agence immobilière ancrée à Ouagadougou. Notre mission : rendre vos décisions plus simples, vos vérifications plus rigoureuses et votre expérience plus humaine.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">Qu’il s’agisse d’un premier terrain, d’une maison familiale ou d’un projet professionnel, nous croyons aux échanges francs et aux engagements tenus.</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {[[Eye, "Transparence"], [ShieldCheck, "Sécurité foncière"], [Zap, "Réactivité"], [Key, "Jusqu’à la remise des clés"]].map(([Ic, t]) => {
                const I = Ic as typeof Eye;
                return <span key={t as string} className="flex items-center gap-2 rounded-lg bg-card px-3 py-3 text-sm font-bold"><I size={17} className="text-primary" /> {t as string}</span>;
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="page-width grid gap-12 py-24 lg:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <SectionTitle eyebrow="Questions fréquentes" title="Un point à éclaircir ?" subtitle="Les réponses aux questions que l’on nous pose souvent." />
          <Link to="/contact" className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">Poser une autre question <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" /></Link>
        </Reveal>
        <div className="divide-y rounded-xl border bg-card">
          {FAQ.map(([q, a], i) => (
            <div key={q}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold transition-colors duration-200 hover:text-primary">
                {q} <ChevronDown size={18} className={`shrink-0 transition-transform duration-300 ${open === i ? "rotate-180 text-primary" : ""}`} />
              </button>
              <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}><div className="overflow-hidden"><p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{a}</p></div></div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
