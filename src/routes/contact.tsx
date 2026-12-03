import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ExternalLink, Facebook, Instagram, MapPin, Phone } from "lucide-react";
import { FACEBOOK, INSTAGRAM, MAPS, PHONE, PHONE2, WA } from "@/lib/site";
import { Eyebrow, PageHero, Reveal, WhatsAppIcon } from "@/components/site/ui";
import { AppointmentForm } from "@/components/site/forms";

export const Route = createFileRoute("/contact")({
  validateSearch: (raw: Record<string, unknown>): { ref?: string } => (raw["ref"] ? { ref: String(raw["ref"]) } : {}),
  head: () => ({
    meta: [
      { title: "Contact & rendez-vous — ABDEL IMMO" },
      { name: "description", content: "Prenez rendez-vous pour une visite ou échangez avec l’équipe ABDEL IMMO à Ouagadougou." },
      { property: "og:title", content: "Contact & rendez-vous — ABDEL IMMO" },
      { property: "og:description", content: "Prenez rendez-vous pour une visite ou échangez avec l’équipe ABDEL IMMO." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { ref } = Route.useSearch();
  return (
    <>
      <PageHero eyebrow="Contact & rendez-vous" title="On en parle quand vous voulez." subtitle="Une visite, une question ou un projet à poser. Nous sommes à votre écoute." crumbs={["Accueil", "Contact"]} />
      <section id="rendez-vous" className="page-width grid gap-12 py-20 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <Eyebrow>Demande de visite & renseignements</Eyebrow>
          <h2 className="display text-4xl">Faisons le premier pas.</h2>
          <p className="mb-8 mt-3 text-muted-foreground">Indiquez-nous vos disponibilités. L’équipe vous confirme le rendez-vous par téléphone.</p>
          <AppointmentForm {...(ref ? { listingRef: ref } : {})} />
        </Reveal>
        <Reveal delay={100} className="h-fit space-y-4 rounded-xl bg-navy p-6 text-navy-foreground">
          <h3 className="font-heading text-lg font-bold">Joignez-nous directement.</h3>
          {[[PHONE, "APPELEZ-NOUS", "+226 73 77 23 44"], [PHONE2, "DEUXIÈME LIGNE", "+226 75 76 94 94"]].map(([n, s, l]) => (
            <a key={n} href={`tel:+226${n}`} className="lift flex items-center gap-3 rounded-lg border border-navy-foreground/20 p-4">
              <Phone size={18} className="text-brand" /><span className="flex-1"><small className="block text-[10px] tracking-wider opacity-70">{s}</small><b>{l}</b></span><ArrowUpRight size={17} />
            </a>
          ))}
          <div className="flex gap-3 pt-2"><MapPin className="text-brand" /><span><small className="block text-[10px] tracking-wider opacity-70">NOUS TROUVER</small><b>Nagrin, vers la station ORIX</b><p className="text-sm opacity-80">Ouagadougou, Burkina Faso</p></span></div>
          <div className="flex flex-wrap gap-2 pt-2 text-sm">
            <a href={WA} target="_blank" rel="noreferrer" aria-label="Contacter ABDEL IMMO sur WhatsApp" title="WhatsApp" className="grid size-10 place-items-center rounded-full border border-navy-foreground/25 transition-colors duration-200 hover:border-brand hover:text-brand"><WhatsAppIcon size={18} /></a>
            <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" aria-label="ABDEL IMMO sur Facebook" title="ABDEL IMMO sur Facebook" className="inline-flex items-center gap-1.5 rounded-full border border-navy-foreground/25 px-3 py-2 transition-colors duration-200 hover:border-brand hover:text-brand"><Facebook size={16} /> Facebook</a>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="ABDEL IMMO sur Instagram" title="ABDEL IMMO sur Instagram" className="inline-flex items-center gap-1.5 rounded-full border border-navy-foreground/25 px-3 py-2 transition-colors duration-200 hover:border-brand hover:text-brand"><Instagram size={16} /> Instagram</a>
          </div>
          <a href={MAPS} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 pt-2 text-sm font-bold text-brand"><MapPin size={17} /> Itinéraire vers Nagrin <ExternalLink size={15} /></a>
        </Reveal>
      </section>
      <section className="relative h-[420px]">
        <iframe title="Carte du quartier Nagrin à Ouagadougou" src="https://maps.google.com/maps?q=Nagrin%2C%20Ouagadougou%2C%20Burkina%20Faso&t=&z=13&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" />
        <div className="absolute left-5 top-5 flex items-center gap-3 rounded-xl bg-card p-4 shadow-lg">
          <MapPin size={19} className="text-primary" /><span><b className="block text-sm">Notre agence à Nagrin</b><small className="text-xs text-muted-foreground">Vers la station ORIX · Ouagadougou</small></span>
          <a href={MAPS} target="_blank" rel="noreferrer" aria-label="Ouvrir dans Google Maps" className="grid size-8 place-items-center rounded-full border"><ArrowUpRight size={17} /></a>
        </div>
      </section>
      <section className="page-width flex flex-col items-start gap-6 py-16 md:flex-row md:items-center">
        <div className="grid size-14 shrink-0 place-items-center rounded-full bg-brand text-navy"><WhatsAppIcon size={25} /></div>
        <div className="flex-1"><small className="text-[11px] font-bold tracking-[0.14em] text-primary">UN ÉCHANGE RAPIDE</small><h2 className="display text-3xl">Une réponse sur WhatsApp ?</h2><p className="mt-2 text-muted-foreground">Envoyez-nous un message. Notre équipe vous répond rapidement.</p></div>
        <a href={WA} target="_blank" rel="noreferrer" aria-label="Démarrer une conversation WhatsApp" title="Démarrer une conversation WhatsApp" className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5"><WhatsAppIcon size={22} /></a>
      </section>
    </>
  );
}
