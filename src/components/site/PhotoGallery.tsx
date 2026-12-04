import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Images, Maximize2, X } from "lucide-react";
import portraitAsset from "@/assets/equipe-abdel-immo-portrait.jpeg.asset.json";
import terrainAsset from "@/assets/equipe-abdel-immo-terrain.jpeg.asset.json";
import costumeAsset from "@/assets/equipe-abdel-immo-costume.jpeg.asset.json";
import fondateurAsset from "@/assets/fondateur-abdel-immo.jpeg.asset.json";
import type { Property } from "@/lib/properties";
import { Reveal } from "./ui";

const ALBUMS = [
  ["all", "Toutes les photos"],
  ["responsable", "Photos du responsable"],
  ["parcelle", "Parcelles disponibles"],
  ["terrain", "Terrains disponibles"],
  ["grande_surface", "Grandes superficies disponibles"],
  ["construit", "Maisons & habitations"],
  ["professionnel", "Locaux & projets professionnels"],
] as const;

type Album = (typeof ALBUMS)[number][0];
type GalleryPhoto = { src: string; alt: string; album: Album; caption?: string };

const RESPONSABLE_PHOTOS: GalleryPhoto[] = [
  { src: portraitAsset.url, alt: "Portrait du responsable en tenue traditionnelle rayée bleue", album: "responsable" },
  { src: terrainAsset.url, alt: "Portrait du responsable en tenue traditionnelle colorée", album: "responsable" },
  { src: costumeAsset.url, alt: "Portrait du responsable en veste sombre et chemise bleue", album: "responsable" },
  { src: fondateurAsset.url, alt: "Portrait du responsable en tenue traditionnelle marquée bleu et rouille", album: "responsable" },
];

export function albumFor(property: Property): Album {
  if (property.category === "parcelle") return "parcelle";
  if (property.category === "terrain") return "terrain";
  if (["grande_surface", "projet_industriel"].includes(property.category)) return "grande_surface";
  if (["villa", "mini-villa", "appartement", "celibatorium", "residence"].includes(property.category)) return "construit";
  return "professionnel";
}

export function PhotoGallery({ properties }: { properties: Property[] }) {
  const [album, setAlbum] = useState<Album>("all");
  const [active, setActive] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastActiveRef = useRef(0);
  const isOpen = active !== null;

  const listingPhotos: GalleryPhoto[] = properties.flatMap((property) => property.photos.map((src, index) => ({
    src,
    alt: `${property.title} à ${property.zone}, photo ${index + 1}`,
    album: albumFor(property),
    caption: property.title,
  })));
  const allPhotos = [...RESPONSABLE_PHOTOS, ...listingPhotos];
  const photos = album === "all" ? allPhotos : allPhotos.filter((photo) => photo.album === album);
  const photoCount = photos.length;

  const openPhoto = (index: number) => {
    lastActiveRef.current = index;
    setActive(index);
  };

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((current) => current === null ? null : (current + 1) % photoCount);
      if (event.key === "ArrowLeft") setActive((current) => current === null ? null : (current - 1 + photoCount) % photoCount);
      if (event.key === "Tab") {
        const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>("button");
        if (!buttons?.length) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      triggerRefs.current[lastActiveRef.current]?.focus();
    };
  }, [isOpen, photoCount]);

  const previous = () => setActive((current) => current === null ? null : (current - 1 + photoCount) % photoCount);
  const next = () => setActive((current) => current === null ? null : (current + 1) % photoCount);
  const currentPhoto = active === null ? null : photos[active];

  return (
    <>
      <div role="tablist" aria-label="Albums photos" className="mb-8 flex flex-wrap gap-2 border-b pb-4">
        {ALBUMS.map(([value, label]) => (
          <button
            key={value}
            role="tab"
            aria-selected={album === value}
            aria-controls="gallery-panel"
            onClick={() => { setAlbum(value); setActive(null); }}
            className={`rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors duration-200 sm:text-sm ${album === value ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary hover:text-primary"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {photos.length ? (
        <div id="gallery-panel" role="tabpanel" className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-3">
          {photos.map((photo, index) => (
            <Reveal key={`${photo.src}-${index}`} delay={(index % 3) * 80}>
              <button
                ref={(element) => { triggerRefs.current[index] = element; }}
                type="button"
                onClick={() => openPhoto(index)}
                aria-label={`Agrandir la photo : ${photo.alt}`}
                className="zoom-img group relative block aspect-[3/4] w-full overflow-hidden rounded-xl border bg-muted text-left shadow-sm"
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute inset-0 bg-linear-to-t from-navy/70 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 text-navy-foreground sm:inset-x-5 sm:bottom-5">
                  <span className="min-w-0 text-xs font-semibold sm:text-sm">{photo.caption ?? "Voir la photo"}</span>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-navy-foreground/50 bg-navy/30 transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground sm:size-10">
                    <Maximize2 size={16} aria-hidden="true" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      ) : (
        <div id="gallery-panel" role="tabpanel" className="rounded-xl border bg-card p-10 text-center">
          <Images className="mx-auto text-primary" size={32} />
          <h2 className="mt-4 font-heading text-xl font-semibold">Cet album sera bientôt enrichi</h2>
          <p className="mt-2 text-sm text-muted-foreground">Les photos apparaîtront ici dès la publication d’un bien dans cette catégorie.</p>
        </div>
      )}

      {currentPhoto && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Photo agrandie"
          className="fixed inset-0 z-[70] flex flex-col bg-navy/95 p-4 text-navy-foreground md:p-8"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setActive(null); }}
        >
          <div className="flex justify-end">
            <button ref={closeButtonRef} type="button" onClick={() => setActive(null)} aria-label="Fermer la photo" className="grid size-11 place-items-center rounded-full border border-navy-foreground/40 transition-colors duration-200 hover:bg-navy-foreground/10">
              <X size={21} />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center">
            <img src={currentPhoto.src} alt={currentPhoto.alt} className="max-h-full max-w-full rounded-lg object-contain" />
            <button type="button" onClick={previous} aria-label="Photo précédente" className="absolute left-0 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-navy-foreground/40 bg-navy/70 transition-colors duration-200 hover:bg-primary hover:text-primary-foreground md:left-4">
              <ChevronLeft size={23} />
            </button>
            <button type="button" onClick={next} aria-label="Photo suivante" className="absolute right-0 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-navy-foreground/40 bg-navy/70 transition-colors duration-200 hover:bg-primary hover:text-primary-foreground md:right-4">
              <ChevronRight size={23} />
            </button>
          </div>
          {currentPhoto.caption && <p className="pt-4 text-center text-sm font-semibold">{currentPhoto.caption}</p>}
        </div>
      )}
    </>
  );
}
