import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import portraitAsset from "@/assets/equipe-abdel-immo-portrait.jpeg.asset.json";
import terrainAsset from "@/assets/equipe-abdel-immo-terrain.jpeg.asset.json";
import costumeAsset from "@/assets/equipe-abdel-immo-costume.jpeg.asset.json";
import { Reveal } from "./ui";

const PHOTOS = [
  { src: portraitAsset.url, alt: "Portrait en extérieur, en tenue traditionnelle rayée bleue" },
  { src: terrainAsset.url, alt: "Portrait en extérieur, en tenue traditionnelle colorée" },
  { src: costumeAsset.url, alt: "Portrait en extérieur, en veste sombre et chemise bleue" },
];

export function PhotoGallery() {
  const [active, setActive] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastActiveRef = useRef(0);
  const isOpen = active !== null;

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
      if (event.key === "ArrowRight") setActive((current) => current === null ? null : (current + 1) % PHOTOS.length);
      if (event.key === "ArrowLeft") setActive((current) => current === null ? null : (current - 1 + PHOTOS.length) % PHOTOS.length);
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
  }, [isOpen]);

  const previous = () => setActive((current) => current === null ? null : (current - 1 + PHOTOS.length) % PHOTOS.length);
  const next = () => setActive((current) => current === null ? null : (current + 1) % PHOTOS.length);
  const currentPhoto = active === null ? null : PHOTOS[active];

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PHOTOS.map((photo, index) => (
          <Reveal key={photo.src} delay={index * 100}>
            <button
              ref={(element) => { triggerRefs.current[index] = element; }}
              type="button"
              onClick={() => openPhoto(index)}
              aria-label={`Agrandir la photo : ${photo.alt}`}
              className="zoom-img group relative block aspect-[3/4] w-full overflow-hidden rounded-xl border bg-muted text-left shadow-sm"
            >
              <img src={photo.src} alt={photo.alt} width="960" height="1280" loading="lazy" className="h-full w-full object-cover" />
              <span className="absolute inset-0 bg-linear-to-t from-navy/65 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute inset-x-5 bottom-5 flex items-center justify-between text-navy-foreground">
                <span className="text-sm font-semibold">Voir la photo</span>
                <span className="grid size-10 place-items-center rounded-full border border-navy-foreground/50 bg-navy/30 transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Maximize2 size={17} aria-hidden="true" />
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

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
        </div>
      )}
    </>
  );
}
