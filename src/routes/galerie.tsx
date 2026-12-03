import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { CtaBand } from "@/components/site/Layout";
import { PhotoGallery } from "@/components/site/PhotoGallery";
import { Eyebrow } from "@/components/site/ui";
import { publishedPropertiesQuery } from "@/lib/properties.queries";

export const Route = createFileRoute("/galerie")({
  head: () => ({
    meta: [
      { title: "Galerie photos — ABDEL IMMO" },
      { name: "description", content: "Découvrez ABDEL IMMO en images : portraits et moments de notre équipe à Ouagadougou." },
      { property: "og:title", content: "Galerie photos — ABDEL IMMO" },
      { property: "og:description", content: "Portraits et moments de l’équipe ABDEL IMMO à Ouagadougou." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(publishedPropertiesQuery()),
  component: GalleryPage,
});

function GalleryPage() {
  const { data: properties } = useSuspenseQuery(publishedPropertiesQuery());
  return (
    <>
      <section className="bg-navy py-20 text-navy-foreground md:py-24">
        <div className="page-width">
          <nav aria-label="Fil d’Ariane" className="mb-6 text-xs text-navy-foreground/70">
            <Link to="/" className="transition-colors duration-200 hover:text-brand">Accueil</Link>
            <span className="mx-2">/</span>
            <span>Galerie</span>
          </nav>
          <Eyebrow light>Notre galerie</Eyebrow>
          <h1 className="display max-w-3xl text-4xl md:text-6xl">ABDEL IMMO en images.</h1>
          <p className="mt-5 max-w-xl leading-relaxed text-navy-foreground/80">Portraits, parcelles, terrains et réalisations. Choisissez un album puis cliquez sur une photo pour l’agrandir.</p>
        </div>
      </section>

      <section aria-label="Photos ABDEL IMMO" className="page-width py-20 md:py-24">
        <PhotoGallery properties={properties} />
      </section>

      <CtaBand />
    </>
  );
}
