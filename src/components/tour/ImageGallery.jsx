"use client";
import { useState, useMemo, useCallback } from "react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "../ui/dialog";
import { ChevronLeft, ChevronRight, X, Grid2x2, Images } from "lucide-react";
import SafeImage from "@/components/common/SafeImage";

const FALLBACK =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop";

function Tile({ src, i, total, onOpen, className = "", sizes }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(i)}
      aria-label={`Open photo ${i + 1} of ${total}`}
      data-testid={i === 0 ? "image-main" : `image-thumbnail-${i}`}
      className={`group relative overflow-hidden bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary ${className}`}>
      <SafeImage
        src={src}
        seed={`gallery-${i}-${src}`}
        alt={`Tour photo ${i + 1}`}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes={sizes}
      />
      <span className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/15" />
    </button>
  );
}

export default function ImageGallery({ images = [] }) {
  const safeImages = useMemo(
    () =>
      Array.isArray(images) && images.length
        ? images.filter(Boolean)
        : [FALLBACK],
    [images]
  );

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = useCallback((index) => {
    setCurrentIndex(index);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => setIsOpen(false), []);

  const nextImage = useCallback(
    () => setCurrentIndex((i) => (i + 1) % safeImages.length),
    [safeImages.length]
  );
  const prevImage = useCallback(
    () =>
      setCurrentIndex((i) => (i - 1 + safeImages.length) % safeImages.length),
    [safeImages.length]
  );

  const tiles = safeImages.slice(0, 5);
  const extra = safeImages.length - tiles.length;
  // Mosaic: big first photo, the rest share the right half
  const span = (i) => {
    const side = tiles.length - 1;
    if (i === 0) return side === 0 ? "col-span-4 row-span-2" : "col-span-2 row-span-2";
    if (side === 1) return "col-span-2 row-span-2";
    if (side === 2) return "col-span-2";
    if (side === 3) return i === 1 ? "col-span-2" : "";
    return "";
  };


  return (
    <>
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <h2 className="font-heading text-2xl font-semibold tracking-tight">Photo Gallery</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {safeImages.length} {safeImages.length === 1 ? "photo" : "photos"} from this trip
          </p>
        </div>
        {safeImages.length > 1 && (
          <button
            type="button"
            onClick={() => openModal(0)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-primary/40 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30">
            <Grid2x2 className="h-3.5 w-3.5" />
            Show all photos
          </button>
        )}
      </div>

      {/* Phones: swipeable strip */}
      <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 sm:hidden">
        {safeImages.map((src, i) => (
          <div key={i} className="relative h-60 w-[85%] shrink-0 snap-start overflow-hidden rounded-xl">
            <Tile src={src} i={i} total={safeImages.length} onOpen={openModal} className="absolute inset-0 h-full w-full" sizes="85vw" />
            <span className="pointer-events-none absolute bottom-2.5 right-2.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
              {i + 1} / {safeImages.length}
            </span>
          </div>
        ))}
      </div>

      {/* Tablet and up: mosaic */}
      <div className="relative hidden h-[380px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-2xl sm:grid lg:h-[420px]">
        {tiles.map((src, i) => (
          <Tile
            key={i}
            src={src}
            i={i}
            total={safeImages.length}
            onOpen={openModal}
            className={span(i)}
            sizes={i === 0 ? "(max-width: 1024px) 50vw, 35vw" : "(max-width: 1024px) 25vw, 18vw"}
          />
        ))}
        {extra > 0 && (
          <button
            type="button"
            onClick={() => openModal(tiles.length)}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-2 text-xs font-semibold text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-white">
            <Images className="h-3.5 w-3.5 text-primary" />+{extra} more
          </button>
        )}
      </div>

      {/* Modal */}

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") nextImage();
            if (e.key === "ArrowLeft") prevImage();
          }}
          className=" fixed z-[9999] p-0 bg-black border-0 w-screen h-[100dvh] max-w-none sm:max-w-none rounded-none transform-none overflow-hidden  ">
          <DialogTitle className="sr-only">View full image</DialogTitle>
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Close button (uses DialogClose) */}
            <DialogClose asChild>
              <Button
                variant="ghost"
                type="button"
                size="icon"
                className="absolute top-6 left-6 z-50 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-sm transition-all duration-200"
                aria-label="Close"
                data-testid="button-close-modal"
              >
                <X className="h-6 w-6" />
                <span className="sr-only">Close</span>
              </Button>
            </DialogClose>

            {safeImages.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-6 top-1/2 -translate-y-1/2 z-50 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-sm transition-all duration-200"
                  onClick={prevImage}
                  data-testid="button-prev-image"
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-6 top-1/2 -translate-y-1/2 z-50 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-sm transition-all duration-200"
                  onClick={nextImage}
                  data-testid="button-next-image"
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </>
            )}

            {safeImages.length > 1 && (
              <div className="absolute inset-x-0 bottom-5 z-50 flex flex-col items-center gap-3 px-4">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {currentIndex + 1} / {safeImages.length}
                </span>
                <div className="no-scrollbar flex max-w-full gap-2 overflow-x-auto">
                  {safeImages.map((src, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrentIndex(i)}
                      aria-label={`Show photo ${i + 1}`}
                      aria-current={i === currentIndex ? "true" : undefined}
                      className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-md ring-2 transition-opacity ${
                        i === currentIndex ? "opacity-100 ring-white" : "opacity-50 ring-transparent hover:opacity-80"
                      }`}>
                      <SafeImage src={src} seed={`thumb-${i}-${src}`} alt="" fill className="object-cover" sizes="64px" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isOpen && (
              <SafeImage
                src={safeImages[currentIndex]}
                seed={`gallery-modal-${currentIndex}-${safeImages[currentIndex]}`}
                alt={`Tour image ${currentIndex + 1}`}
                width={1200}
                height={800}
                className="max-h-[78vh] max-w-[90vw] object-contain"
                data-testid="image-modal"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
