import { Github, Linkedin, Twitter } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-clay-deep py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-8">
        <p className="min-w-0 truncate text-xs text-cream/60">
          © {new Date().getFullYear()} Naima El Baz — Full-stack Developer
        </p>
        <div className="flex shrink-0 items-center gap-3">
          {[
            { Icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
            { Icon: Github, href: "https://github.com", label: "GitHub" },
            { Icon: Twitter, href: "https://twitter.com", label: "Twitter" },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="grid h-9 w-9 place-items-center rounded-full border border-cream/25 text-cream/80 transition-colors hover:border-copper hover:text-copper"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
