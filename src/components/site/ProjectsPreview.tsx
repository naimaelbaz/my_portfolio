import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";

export function ProjectsPreview() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // find the card closest to the center of the track
  const updateActive = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const c = child as HTMLElement;
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActive(best);
  }, []);

  useEffect(() => {
    updateActive();
    window.addEventListener("resize", updateActive);
    return () => window.removeEventListener("resize", updateActive);
  }, [updateActive]);

  const goTo = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const i = Math.max(0, Math.min(projects.length - 1, index));
    (el.children[i] as HTMLElement | undefined)?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-gradient-to-b from-forest-soft to-copper"
    >
      <div className="relative mx-auto w-full max-w-[1700px]">
        {/* Header: sits inside the top-left notch of the shape on md+ */}
        <div className="relative z-10 px-5 pb-6 sm:px-8 md:relative md:left-0 md:top-25 md:w-[32%] md:pb-0">
          <div className="flex justify-start">
            <p className="flex items-center gap-1.5 font-display text-[1.1rem] font-medium leading-none tracking-[0.14em] text-cream">
              <svg
                aria-hidden="true"
                viewBox="0 0 70 30"
                className="h-[1.1rem] w-12 shrink-0 fill-none stroke-forest-deep stroke-[4]"
              >
                <path d="M4 15h56" strokeLinecap="round" />
                <path d="M48 5l18 10-18 10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="inline-block leading-none">My Skillset</span>
            </p>
          </div>
          <h2 className="mt-2 font-display text-3xl text-cream sm:text-4xl">
            My Latest <span className="text-forest-deep">Projects</span>
          </h2>
        </div>

        {/* Masked card: fixed height from md up so the mask never changes height */}
        <div className="relative md:projects-card mx-auto flex  w-full max-w-[1700px] flex-col justify-start bg-ink md:h-[820px] lg:h-[880px]">
          {/* Description pill in the top-right raised area */}
          <p className="absolute left-[60%] right-6 top-10 hidden rounded-full border border-cream/15 bg-forest-soft px-5 py-2.5 text-center text-xs leading-snug text-cream/80 md:block lg:text-base">
            A collection of projects showcasing my skills across different technologies and
            domains.
          </p>

          {/* Carousel */}
          <div
            ref={trackRef}
            onScroll={updateActive}
            className="relative mt-45 flex snap-x snap-mandatory items-center gap-6 overflow-x-auto px-[calc(50%-var(--card-w)/2)] pb-6 pt-2 [--card-w:70vw] [scrollbar-width:none] sm:[--card-w:40vw] lg:[--card-w:min(32vw,520px)] [&::-webkit-scrollbar]:hidden"
          >
            {projects.map((p, i) => {
              const isActive = i === active;
              return (
                <article
                  key={p.slug}
                  onClickCapture={(e) => {
                    if (!isActive) {
                      e.preventDefault();
                      goTo(i);
                    }
                  }}
                  className={`flex w-[var(--card-w)] shrink-0 snap-center flex-col overflow-hidden rounded-3xl bg-forest-soft p-4 transition-all duration-500 ${
                    isActive
                      ? "scale-100 opacity-100"
                      : "scale-90 cursor-pointer opacity-60 blur-[3px]"
                  }`}
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    width={1280}
                    height={800}
                    className="aspect-[16/12] w-full rounded-2xl bg-black object-cover"
                  />
                  <div className="flex flex-1 flex-col px-2 pb-1 pt-5">
                    <h3 className="font-display text-2xl text-cream">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream/80">{p.tagline}</p>
                    <div className="mt-5 flex justify-end">
                      <Link
                        to="/projects"
                        hash={p.slug}
                        className="inline-flex items-center gap-1 rounded-full bg-copper/40 p-1 pr-2 text-xs font-semibold text-cream transition-colors hover:bg-copper/60"
                      >
                        <span className="rounded-full bg-ink px-4 py-2">View Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Scroll hint: right under the cards */}
          <div className="mt-4 flex items-center justify-center md:relative md:top-10">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => goTo(active - 1)}
              className="flex items-center text-cream/70 transition-colors hover:text-copper"
            >
              <ChevronLeft className="-mr-2 h-6 w-6" />
              <span className="hidden w-8 border-t border-dashed border-current sm:block" />
            </button>
            <span className="whitespace-nowrap rounded-full bg-forest-soft/60 px-6 py-2 text-[16px] tracking-widest text-cream/80">
              SCROLL LEFT OR RIGHT
            </span>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => goTo(active + 1)}
              className="flex items-center text-cream/70 transition-colors hover:text-copper"
            >
              <span className="hidden w-8 border-t border-dashed border-current sm:block" />
              <ChevronRight className="-ml-2 h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}