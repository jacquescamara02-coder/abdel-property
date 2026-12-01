import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Bath, Camera, MapPin } from "lucide-react";
import { listings } from "@/data/listings";
import { categoryLabel, formatPrice, formatSurface, imageFor, statusLabel } from "@/lib/site";

export const Route = createFileRoute("/biens/$id")({
  loader: ({ params }) => {
    const l = listings.find((x) => String(x.id) === params.id);
    if (!l) throw notFound();
    return l;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — ABDEL IMMO` },
          { name: "description", content: loaderData.description },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.description },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Bien introuvable — ABDEL IMMO" }, { name: "robots", content: "noindex" }],
  }),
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
      <div className="mt-8 grid gap-10 max-w-4xl">
        <div>
          <div className="relative overflow-hidden rounded-xl">
            <img src={imageFor(l.category)} alt={l.title} className="aspect-[16/10] w-full object-cover" fetchPriority="high" />
            <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded bg-card px-3 py-1.5 text-xs font-semibold"><Camera size={14} /> 1 photo</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="rounded-lg border bg-card px-5 py-3 text-sm">Superficie <strong className="block font-heading text-lg">{formatSurface(l.surfaceValue, l.surfaceUnit)}</strong></div>
            <div className="rounded-lg border bg-card px-5 py-3 text-sm">Statut <strong className="block font-heading text-lg">{statusLabel(l.status)}</strong></div>
            {l.bathrooms != null && <div className="rounded-lg border bg-card px-5 py-3 text-sm"><Bath size={14} className="inline" /> Salles d’eau <strong className="block font-heading text-lg">{l.bathrooms}</strong></div>}
            {l.rooms != null && <div className="rounded-lg border bg-card px-5 py-3 text-sm">Pièces <strong className="block font-heading text-lg">{l.rooms}</strong></div>}
          </div>
          <h2 className="display mt-10 text-2xl">À propos de ce bien</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{l.description}</p>
          <p className="mt-6 text-xs text-muted-foreground">Référence ABDEL IMMO · {l.id}</p>
        </div>
      </div>
    </div>
  );
}
