import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Skills } from "@/components/site/Skills";
import { ProjectsPreview } from "@/components/site/ProjectsPreview";
import { Services } from "@/components/site/Services";
import { Contact } from "@/components/site/Contact";
import { SiteFooter } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Naima El Baz — Full-stack Developer Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Naima El Baz, full-stack developer from Morocco: projects, skills, services and contact.",
      },
      { property: "og:title", content: "Naima El Baz — Full-stack Developer" },
      {
        property: "og:description",
        content:
          "Full-stack developer crafting seamless digital experiences with clean design, smooth performance and smart functionality.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="landing-page relative">
      <SiteNav />
      <Hero />
      <About />
      <Skills />
      <ProjectsPreview />
      <Services />
      <Contact />
      <SiteFooter />
    </main>
  );
}
