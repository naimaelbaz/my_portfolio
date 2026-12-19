import { Github, Linkedin, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-clay-deep py-8 sm:py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <p className="text-xs text-cream/60 sm:text-sm">
          © {new Date().getFullYear()} Naima El Baz — Full-stack Developer
        </p>
        <div className="flex items-center gap-3">
          {[
            { Icon: Linkedin, href: "https://www.linkedin.com/in/naima-el-baz/", label: "LinkedIn" },
            { Icon: Github, href: "https://github.com/naimaelbaz/", label: "GitHub" },
            { Icon: Mail, href: "mailto:nnaimaelbaz@gmail.com", label: "Email" },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={label}
              className="grid h-10 w-10 place-items-center rounded-full border border-cream/25 text-cream/80 transition-all hover:border-copper hover:text-copper"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
