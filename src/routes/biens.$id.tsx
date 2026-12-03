import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Bath, Camera, FileCheck2, MapPin, Phone } from "lucide-react";
import { publishedPropertyQuery } from "@/lib/properties.queries";
import { categoryLabel, formatPrice, formatSurface, imageFor, statusLabel } from "@/lib/site";
import { WhatsAppIcon } from "@/components/site/ui";

export const Route = createFileRoute("/biens/$id")({
  loader: async ({ params, context }) => {
    const property = await context.queryClient.ensureQueryData(publishedPropertyQuery(params.id));
    if (!property) throw notFound();
    return property;
  },
  head: ({ loaderData }) => {
    const image = loaderData?.photos[0];
    const imageMeta = image?.startsWith("https://") ? [
      { property: "og:image", content: image },
      { name: "twitter:image", content: image },
    ] : [];
    return {
      meta: loaderData
        ? [
            { title: `${loaderData.title} — ABDEL IMMO` },
            { name: "description", content: loaderData.description },
            { property: "og:title", content: loaderData.title },
            { property: "og:description", content: loaderData.description },
            { property: "og:type", content: "article" },
            { name: "twitter:card", content: "summary_large_image" },
            ...imageMeta,
          ]
        : [{ title: "Bien introuvable — ABDEL IMMO" }, { name: "robots", content: "noindex" }],
    };
  },
  notFoundComponent: () => (
    <div className="page-width py-24 text-center">
      <h1 className="display text-4xl">Ce bien n’est plus disponible</h1>
      <Link to="/biens" className="mt-6 inline-block font-bold text-primary">Voir le catalogue</Link>
    </div>
  ),
  errorComponent: () => <div className="page-width py-24 text-center">Ce bien n’a pas pu être chargé.</div>,
  component: Detail,
});

function Detail() {
  const l = Route.useLoaderData();
  const [activePhoto, setActivePhoto] = useState(0);
  const phoneDigits = l.contactPhone.replace(/\D/g, "");
  const whatsappDigits = phoneDigits.startsWith("226") ? phoneDigits : `226${phoneDigits}`;
  const whatsapp = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(`Bonjour, je souhaite des informations sur « ${l.title} » à ${l.zone}.`)}`;

  return (
    <div className="page-width py-12">
      <Link to="/biens" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"><ArrowLeft size={16} /> Retour au catalogue</Link>
      <div className="rise">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">{categoryLabel(l.category)}{l.featured ? " · À la une" : ""}</p>
        <h1 className="display mt-2 text-4xl md:text-5xl">{l.title}</h1>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <p className="flex items-center gap-1.5 text-muted-foreground"><MapPin size={16} className="text-primary" /> {l.zone}</p>
          <strong className="display text-3xl text-primary">{formatPrice(l.price)}</strong>
        </div>
      </div>
      <div className="mt-8 grid max-w-4xl gap-10">
        <div>
          <div className="relative overflow-hidden rounded-xl bg-muted">
            <img src={l.photos[activePhoto] ?? imageFor(l.category)} alt={`${l.title} — photo ${activePhoto + 1}`} className="aspect-[16/10] w-full object-cover" fetchPriority="high" />
            <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded bg-card px-3 py-1.5 text-xs font-semibold"><Camera size={14} /> {l.photos.length} photo{l.photos.length > 1 ? "s" : ""}</span>
          </div>
          {l.photos.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
              {l.photos.map((photo, index) => (
                <button key={photo} onClick={() => setActivePhoto(index)} aria-label={`Afficher la photo ${index + 1}`} aria-pressed={activePhoto === index} className={`overflow-hidden rounded-lg border-2 transition-colors duration-200 ${activePhoto === index ? "border-primary" : "border-transparent hover:border-gold"}`}>
                  <img src={photo} alt="" className="aspect-square h-full w-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="rounded-lg border bg-card px-5 py-3 text-sm">Superficie <strong className="block font-heading text-lg">{formatSurface(l.surfaceValue, l.surfaceUnit)}</strong></div>
            <div className="rounded-lg border bg-card px-5 py-3 text-sm">Statut <strong className="block font-heading text-lg">{statusLabel(l.status)}</strong></div>
            {l.bathrooms != null && <div className="rounded-lg border bg-card px-5 py-3 text-sm"><Bath size={14} className="inline" /> Salles d’eau <strong className="block font-heading text-lg">{l.bathrooms}</strong></div>}
            {l.rooms != null && <div className="rounded-lg border bg-card px-5 py-3 text-sm">Pièces <strong className="block font-heading text-lg">{l.rooms}</strong></div>}
          </div>
          <h2 className="display mt-10 text-2xl">À propos de ce bien</h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">{l.description}</p>
          {l.documents && (
            <div className="mt-8 rounded-xl border-t-2 border-gold bg-card p-6 shadow-sm">
              <h2 className="flex items-center gap-2 font-heading text-xl font-semibold"><FileCheck2 size={21} className="text-primary" /> Documents disponibles</h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{l.documents}</p>
            </div>
          )}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-xl bg-navy p-6 text-navy-foreground">
            <div><small className="text-xs text-navy-foreground/70">Contact pour ce bien</small><strong className="mt-1 block font-heading text-lg">{l.contactName}</strong><span className="text-sm">{l.contactPhone}</span></div>
            <div className="flex items-center gap-3">
              <a href={`tel:+${whatsappDigits}`} className="inline-flex items-center gap-2 rounded-md border border-navy-foreground/40 px-4 py-3 text-sm font-bold transition-colors duration-200 hover:bg-navy-foreground/10"><Phone size={17} /> Appeler</a>
              <a href={whatsapp} target="_blank" rel="noreferrer" aria-label={`Contacter ${l.contactName} sur WhatsApp`} title="WhatsApp" className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5"><WhatsAppIcon size={22} /></a>
            </div>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">Référence ABDEL IMMO · {l.id}</p>
        </div>
      </div>
    </div>
  );
}
