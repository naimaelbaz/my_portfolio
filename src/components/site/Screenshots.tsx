import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";

export function Screenshots({ images, title }: { images: string[]; title: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;

    const next = Math.max(0, Math.min(images.length - 1, index));
    const slide = track.children[next] as HTMLElement | undefined;
    if (!slide) return;

    const slidePosition =
      track.scrollLeft + slide.getBoundingClientRect().left - track.getBoundingClientRect().left;
    track.scrollTo({ left: slidePosition, behavior: "smooth" });
  };

  const updateActive = () => {
    const track = trackRef.current;
    if (!track) return;

    let closest = 0;
    let distance = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, index) => {
      const slide = child as HTMLElement;
      const diff = Math.abs(slide.offsetLeft - track.scrollLeft);
      if (diff < distance) {
        distance = diff;
        closest = index;
      }
    });
    setActive(closest);
  };

  return (
    <div className="relative">
      <div
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-label={`${title} screenshots`}
        onScroll={updateActive}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, index) => (
          <figure
            key={src}
            className="w-full shrink-0 snap-start overflow-hidden rounded-2xl border border-cream/15 bg-ink p-2"
          >
            <img
              src={src}
              alt={`${title} screenshot ${index + 1}`}
              loading="lazy"
              className="aspect-[16/10] w-full rounded-xl bg-black object-contain"
            />
          </figure>
        ))}
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            aria-label="Previous screenshot"
            onClick={() => scrollTo(active - 1)}
            className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 text-cream transition-colors hover:border-copper hover:text-copper"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2" aria-label="Screenshot position">
            {images.map((src, index) => (
              <button
                key={src}
                type="button"
                aria-label={`Go to screenshot ${index + 1}`}
                onClick={() => scrollTo(index)}
                className={`h-2 rounded-full transition-all ${index === active ? "w-8 bg-copper" : "w-2 bg-cream/25"}`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next screenshot"
            onClick={() => scrollTo(active + 1)}
            className="grid h-10 w-10 place-items-center rounded-full border border-copper/20 text-cream transition-colors hover:border-copper hover:text-copper"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}