import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "All Projects — Naima El Baz" },
      {
        name: "description",
        content:
          "Detailed case studies of every project by Naima El Baz: stack, role, highlights and outcomes.",
      },
      { property: "og:title", content: "All Projects — Naima El Baz" },
      {
        property: "og:description",
        content:
          "Detailed case studies of every project by Naima El Baz: stack, role, highlights and outcomes.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-forest pt-32 pb-16">
        <div className="pointer-events-none absolute -right-16 top-10 h-72 w-72 blob bg-clay/50" />
        <SiteNav />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-cream/70 transition-colors hover:text-copper"
          >
            <ArrowLeft className="h-4 w-4" /> Back home
          </Link>
          <h1 className="mt-5 font-display text-4xl text-copper sm:text-5xl">
            ALL PROJECTS
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream/75">
            Every project in detail — the problem, the stack I picked, my role, and what
            I took away from building it.
          </p>
        </div>
      </section>

      <section className="bg-ink py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-5 sm:px-8">
          {projects.map((p, i) => (
            <article
              key={p.slug}
              id={p.slug}
              className="grid scroll-mt-28 gap-8 overflow-hidden rounded-4xl bg-card p-5 sm:p-8 lg:grid-cols-2 lg:items-center"
            >
              <img
                src={p.image}
                alt={p.title}
                loading={i === 0 ? undefined : "lazy"}
                width={1280}
                height={800}
                className="h-60 w-full rounded-3xl object-cover sm:h-80"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3 text-xs text-cream/60">
                  <span className="rounded-full bg-copper/15 px-3 py-1 font-semibold text-copper">
                    {p.role}
                  </span>
                  <span>{p.year}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl text-copper sm:text-3xl">
                  {p.title}
                </h2>
                <p className="mt-2 text-sm font-medium text-cream/85">{p.tagline}</p>
                <p className="mt-4 text-sm leading-relaxed text-cream/70">
                  {p.description}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-cream/75">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                      {h}
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-cream/20 px-3 py-1.5 text-xs text-cream/80"
                    >
                      {s}
                    </li>
                  ))}
                </ul>

                {(p.repo || p.live) && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-5 py-2.5 text-xs font-semibold text-cream hover:border-copper hover:text-copper"
                      >
                        <Github className="h-4 w-4" /> Code
                      </a>
                    )}
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-copper px-5 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
                      >
                        <ExternalLink className="h-4 w-4" /> Live demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
