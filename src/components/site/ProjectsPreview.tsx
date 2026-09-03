import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { projects } from "@/data/projects";
import { Reveal } from "./Reveal";

export function ProjectsPreview() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section id="projects" className="relative overflow-hidden bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6 sm:flex sm:justify-between">
          <div className="min-w-0">
            <p className="flex items-center gap-2 font-display text-sm tracking-widest text-copper">
              <ArrowRight className="h-4 w-4 shrink-0" /> MY PORTFOLIO
            </p>
            <h2 className="mt-2 font-display text-3xl text-cream sm:text-4xl">
              My Latest <span className="text-sage">Projects</span>
            </h2>
          </div>
          <p className="hidden max-w-md rounded-full border border-cream/15 bg-forest-soft/25 px-6 py-3 text-xs text-cream/70 lg:block">
            A collection of projects that showcase how I turn ideas and different
            technologies into real, working products.
          </p>
        </div>

        <div
          ref={trackRef}
          className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((p, i) => (
            <article
              key={p.slug}
              className="w-[85%] shrink-0 snap-center overflow-hidden rounded-3xl bg-card transition-transform duration-300 hover:-translate-y-1.5 sm:w-[60%] lg:w-[calc(33.333%-1rem)]"
            >
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                width={1280}
                height={800}
                className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="p-6">
                <h3 className="font-display text-xl text-copper">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/70">{p.tagline}</p>
                <Link
                  to="/projects"
                  hash={p.slug}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-cream transition-colors hover:text-copper"
                >
                  View details <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => scrollBy(-1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 text-cream transition-colors hover:border-copper hover:text-copper"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-copper px-7 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            See All Projects <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => scrollBy(1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 text-cream transition-colors hover:border-copper hover:text-copper"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <p className="watermark pointer-events-none absolute bottom-2 left-2 text-6xl sm:text-8xl lg:text-[7rem]">
        Services
      </p>
    </section>
  );
}
