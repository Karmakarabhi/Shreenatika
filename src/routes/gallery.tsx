import * as Dialog from "@radix-ui/react-dialog";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { academyData } from "@/data/academy";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
});

const controlClass =
  "flex size-12 items-center justify-center rounded-full transition-colors hover:bg-ivory hover:text-stage focus-visible:outline-2 focus-visible:outline-ivory";

function GalleryPage() {
  const { gallery } = academyData;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openedFrom = useRef<HTMLButtonElement | null>(null);
  const photo = openIndex === null ? null : gallery[openIndex];
  useScrollReveal();

  const step = (by: number) =>
    setOpenIndex((i) => (i === null ? null : (i + by + gallery.length) % gallery.length));

  return (
    <main className="bg-stage text-ivory">
      <PageHeader title="Gallery" className="text-ivory">
        The stage, the costume, and the look that tells the story.
      </PageHeader>

      {/* Rows fill the width at whatever shape the photos are: each grows by its own ratio.
          Times ten, because a photo alone in a row only fills it when its growth is 1 or more */}
      <ul className="mx-auto flex max-w-6xl flex-wrap gap-3 px-gutter pb-section [--row:150px] sm:[--row:190px] md:gap-6 md:pb-section-lg lg:[--row:300px]">
        {gallery.map((item, i) => {
          const ratio = item.width / item.height;
          return (
            <li
              key={item.id}
              style={{ flex: `${ratio * 10} ${ratio} calc(${ratio} * var(--row))` }}
            >
              <button
                type="button"
                data-reveal="photo"
                aria-label={`View photo: ${item.title}`}
                onClick={(e) => {
                  openedFrom.current = e.currentTarget;
                  setOpenIndex(i);
                }}
                className="block w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zari-light"
              >
                <img
                  src={item.img}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </button>
            </li>
          );
        })}
      </ul>

      <Dialog.Root open={photo !== null} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-stage" />
          <Dialog.Content
            aria-describedby={undefined}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              openedFrom.current?.focus();
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") step(-1);
              if (e.key === "ArrowRight") step(1);
            }}
            className="menu-panel fixed inset-0 z-50 flex flex-col bg-stage text-ivory focus:outline-none"
          >
            {photo && (
              <>
                <Dialog.Close aria-label="Close" className={`${controlClass} m-3 self-end`}>
                  <X className="size-6" strokeWidth={1.5} />
                </Dialog.Close>
                <img
                  src={photo.img}
                  alt={photo.alt}
                  className="min-h-0 w-full flex-1 object-contain px-3"
                />
                <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-gutter py-5">
                  <Dialog.Title className="text-2xl">{photo.title}</Dialog.Title>
                  <div className="-mr-3 flex shrink-0">
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() => step(-1)}
                      className={controlClass}
                    >
                      <ChevronLeft className="size-6" strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() => step(1)}
                      className={controlClass}
                    >
                      <ChevronRight className="size-6" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </main>
  );
}
