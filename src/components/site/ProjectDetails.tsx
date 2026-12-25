import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ExternalLink,
  Gamepad2,
  Github,
  Linkedin,
  Layers3,
  ListChecks,
  Monitor,
  Server,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { Screenshots } from "@/components/site/Screenshots";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";

export function ProjectDetails({ project }: { project: Project }) {
  const screenshots = (project.screenshots ?? []).filter((src) => src !== project.coverImage);
  const heroImages = [project.coverImage, ...screenshots];
  const categoryLabel = `${project.type.charAt(0).toUpperCase()}${project.type.slice(1)}`;
  const normalizedCategory = project.type.toLowerCase();
  const CategoryIcon = normalizedCategory.includes("mobile")
    ? Smartphone
    : normalizedCategory.includes("game")
      ? Gamepad2
      : normalizedCategory.includes("system")
        ? Server
        : Monitor;

  return (
    <main
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(135deg, var(--forest-deep) 0%, var(--forest) 20%, var(--forest-soft) 40%, var(--copper) 60%, var(--clay) 80%, var(--clay-deep) 100%)",
      }}
    >
      <section className="relative overflow-hidden pt-32 pb-10 sm:pb-14">
        <div className="pointer-events-none absolute -right-20 top-20 h-80 w-80 blob bg-clay/20" />
        <SiteNav />

        <div className="relative mx-auto max-w-[100rem] px-5 sm:px-8">
          <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-[0.62fr_1.38fr] lg:gap-12">
            <div className="relative z-10 flex flex-col items-start rounded-3xl border border-cream/10 bg-ink/20 p-6 sm:p-8 lg:min-h-155 lg:justify-between lg:p-10">
              <Link to="/" hash="projects" className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-ink/25 px-4 py-2 text-sm font-semibold text-cream/80 transition-colors hover:border-copper/50 hover:text-copper">
                <ArrowLeft className="h-3.5 w-3.5" /> Back to Projects
          </Link>

              <Reveal className="mt-7 lg:my-auto lg:py-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-4 py-2 text-sm font-semibold text-cream/85">
                  <CategoryIcon className="h-4 w-4 text-copper" />
                  {categoryLabel}
                </div>

                <h1 className="mt-5 flex items-center gap-3 font-sans text-4xl font-bold tracking-tight text-cream sm:text-5xl lg:text-6xl">
                  {project.title}
                  <Sparkles aria-hidden="true" className="h-6 w-6 shrink-0 text-copper sm:h-7 sm:w-7" />
                </h1>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-cream/80 sm:text-xl">{project.tagline}</p>
              </Reveal>

              <Reveal delay={100}>
                <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2.5 lg:mt-0">
                {project.stack.slice(0, 4).map((technology) => (
                  <li key={technology} className="rounded-full border border-cream/20 bg-ink/20 px-3 py-1.25 text-xs font-medium text-cream/80 sm:text-sm">
                    {technology}
                  </li>
                ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={100} className="min-w-0 rounded-[2rem] border border-cream/10 bg-ink/25 p-3 shadow-2xl backdrop-blur-sm">
              <Screenshots images={heroImages} title={project.title} />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-[100rem] space-y-6 px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal className="rounded-3xl border border-cream/10 bg-ink/20 p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8">
              <h2 className="flex items-center gap-3 font-display text-2xl text-copper sm:text-3xl"><Layers3 className="h-6 w-6" /> Project Overview</h2>
              <p className="mt-5 text-sm leading-7 text-cream/75 sm:text-base">{project.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((technology) => (
                  <li key={technology} className="rounded-full border border-cream/20 bg-cream/5 px-3 py-1.5 text-xs font-medium text-cream/80">{technology}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={100} className="rounded-3xl border border-cream/10 bg-ink/20 p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8">
              <h2 className="flex items-center gap-3 font-display text-2xl text-copper sm:text-3xl"><ListChecks className="h-6 w-6" /> Key Features</h2>
              <ul className="mt-5 grid gap-3">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 rounded-2xl border border-cream/10 bg-ink/25 px-4 py-3.5 text-sm leading-relaxed text-cream/80">
                    <Zap className="mt-0.5 h-4 w-4 shrink-0 text-copper" /> {highlight}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {(project.repo || project.live || project.linkedin) && (
            <Reveal className="rounded-3xl border border-cream/10 bg-ink/20 p-6 sm:p-8">
              <h2 className="flex items-center gap-3 font-display text-2xl text-copper sm:text-3xl"><ExternalLink className="h-6 w-6" /> Links</h2>
              <div className="mt-5 flex flex-wrap gap-3">
                {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cream/25 bg-ink/30 px-5 py-3 text-sm font-semibold text-cream hover:border-copper hover:text-copper"><Github className="h-4 w-4" /> GitHub Repository</a>}
                {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-copper px-5 py-3 text-sm font-semibold text-ink hover:opacity-90"><ExternalLink className="h-4 w-4" /> Live Demo</a>}
                {project.linkedin && <a href={project.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cream/25 bg-ink/30 px-5 py-3 text-sm font-semibold text-cream hover:border-copper hover:text-copper"><Linkedin className="h-4 w-4" /> LinkedIn Post</a>}
              </div>
            </Reveal>
          )}

          <div className="flex justify-end pt-2">
            <Link to="/" hash="projects" className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-ink/25 px-5 py-2.5 text-sm font-semibold text-cream hover:border-copper hover:text-copper"><ArrowLeft className="h-4 w-4" /> Back to projects</Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
