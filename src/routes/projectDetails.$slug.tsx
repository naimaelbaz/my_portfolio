import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { projects } from "@/data/projects";
import { ProjectDetails } from "@/components/site/ProjectDetails";

export const Route = createFileRoute("/projectDetails/$slug")({
  loader: ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Project"} — Naima El Baz` },
      {
        name: "description",
        content: loaderData?.tagline ?? "Project details by Naima El Baz.",
      },
    ],
  }),
  component: ProjectDetailsRoute,
  notFoundComponent: ProjectNotFound,
});

function ProjectDetailsRoute() {
  const project = Route.useLoaderData();
  return <ProjectDetails project={project} />;
}

function ProjectNotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-ink px-5 text-center">
      <div>
        <p className="text-xs font-semibold tracking-widest text-copper">404</p>
        <h1 className="mt-3 font-display text-4xl text-cream">Project not found</h1>
        <Link
          to="/"
          hash="projects"
          className="mt-6 inline-flex rounded-full bg-copper px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Back to projects
        </Link>
      </div>
    </main>
  );
}
