import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { Reveal } from "./Reveal";

export function ProjectsPreview() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(projects.length > 1 ? 1 : 0);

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
    const el = trackRef.current;
    if (!el) return;

    const centerInitialProject = () => {
      const initialIndex = projects.length > 1 ? 1 : 0;
      const card = el.children[initialIndex] as HTMLElement | undefined;
      if (!card) return;

      el.scrollLeft = card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2;
      setActive(initialIndex);
    };

    const frame = requestAnimationFrame(centerInitialProject);
    window.addEventListener("resize", updateActive);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateActive);
    };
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
      className="relative overflow-hidden bg-gradient-to-b from-forest-soft to-copper md:pt-6"
    >
      {/* @container: every cqw unit below is relative to this wrapper's width (= the card width) */}
      <div className="@container relative mx-auto w-full max-w-[1700px]">
        {/* Header: inside the top-left notch on md+, normal flow on mobile */}
        <Reveal className="relative z-10 px-5 pb-6 pt-8 sm:px-8 md:absolute md:left-[max(1rem,2cqw)] md:top-[max(0.75rem,1.5cqw)] md:p-0">
          <div className="flex justify-start pb-3.5">
            <p className="flex items-center gap-1.5 font-display text-[length:clamp(0.8rem,1.2cqw,1.1rem)] font-medium leading-none tracking-[0.14em] text-cream">
              <svg
                aria-hidden="true"
                viewBox="0 0 70 30"
                className="h-[1.1em] w-[3em] shrink-0 fill-none stroke-forest-deep stroke-[4]"
              >
                <path d="M4 15h56" strokeLinecap="round" />
                <path d="M48 5l18 10-18 10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="inline-block leading-none">My Projects</span>
            </p>
          </div>
          <h2 className="mt-2 pl-6 font-display text-3xl text-cream sm:text-4xl">
            My Latest <span className="text-forest-deep">Projects</span>
          </h2>
        </Reveal>

        {/* Masked card: fixed height from md up, content scales with width */}
        <div className="relative md:projects-card mx-auto flex w-full max-w-[1700px] flex-col justify-center bg-ink pb-8 pt-6 md:h-auto md:pb-[8cqw] md:pt-[11cqw]">
          {/* <div className="relative md:projects-card mx-auto flex min-h-[820px] w-full max-w-[1700px] flex-col justify-center bg-ink md:h-[820px] md:pb-20 md:pt-32 lg:h-[940px]"> */}
          {/* Description pill in the top-right raised area */}
          <p className="absolute left-[58%] right-[3%] top-10 hidden rounded-full border border-cream/15 bg-forest-soft px-5 py-2.5 text-center text-[length:clamp(0.7rem,1.15cqw,1rem)] leading-snug text-cream/80 md:block">
            A collection of projects showcasing my skills across different technologies and
            domains.
          </p>

          {/* Carousel */}
          <div
            ref={trackRef}
            onScroll={updateActive}
            className="relative mt-8 flex snap-x snap-mandatory items-center gap-6 overflow-x-auto px-[calc(50%-var(--card-w)/2)] py-4 [--card-w:78vw] [scrollbar-width:none] sm:[--card-w:46vw] md:mt-0 md:[--card-w:clamp(260px,36cqw,520px)] [&::-webkit-scrollbar]:hidden"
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
                    src={p.coverImage}
                    alt={p.title}
                    loading="lazy"
                    className=" w-full  object-cover rounded-2xl border bg-black transition-all duration-500"
                  />
                  <div className="flex flex-1 flex-col px-2 pb-1 pt-5">
                    <h3 className="font-display text-[length:clamp(1.15rem,2cqw,1.5rem)] text-cream">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-[length:clamp(0.75rem,1.1cqw,0.875rem)] leading-relaxed text-cream/80">
                      {p.tagline}
                    </p>
                    <div className="mt-5 flex justify-end">
                      <Link
                        to="/projectDetails/$slug"
                        params={{ slug: p.slug }}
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

          {/* Scroll hint: pinned inside the bottom bump on md+ */}
          <div className="mt-4 flex items-center justify-center md:absolute md:bottom-5 md:left-1/2 md:mt-0 md:-translate-x-1/2">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => goTo(active - 1)}
              className="flex items-center text-cream/70 transition-colors hover:text-copper"
            >
              <ChevronLeft className="-mr-2 h-6 w-6" />
              <span className="hidden w-8 border-t border-dashed border-current sm:block" />
            </button>
            <span className="whitespace-nowrap rounded-full bg-forest-soft/60 px-6 py-2 text-[length:clamp(0.7rem,1.1cqw,1rem)] tracking-widest text-cream/80">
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