import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import logo from '../../assets/logo.svg'

type NavLink = { label: string; to: "/" | "/projects"; hash?: string };

const links: NavLink[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/", hash: "about" },
  { label: "Projects", to: "/", hash: "projects" },
  { label: "Services", to: "/", hash: "services" },
  { label: "Contact", to: "/", hash: "contact" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="mx-auto flex w-full max-w-[1700px] items-center justify-between px-5 py-5 sm:px-8 sm:py-7 lg:px-10" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-2 transition-transform duration-300 hover:scale-[1.03]" aria-label="Naima El Baz — Home">
          <img src={logo} alt="" className="h-auto w-32 shrink-0 object-contain sm:w-40" />
        </Link>

        <ul className="hidden items-center gap-8 md:flex lg:gap-12">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                {...(l.hash ? { hash: l.hash } : {})}
                className="font-sans text-sm font-medium text-cream/75 transition-colors hover:text-copper lg:text-base"
                activeOptions={{ exact: true, includeHash: false }}
                activeProps={{ className: "text-copper" }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 text-cream md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="px-5 md:hidden">
          <ul id="mobile-navigation" className="mobile-nav-panel mx-auto max-w-md space-y-1 rounded-3xl border border-cream/10 bg-ink/95 p-3 shadow-2xl backdrop-blur-xl">
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  to={l.to}
                  {...(l.hash ? { hash: l.hash } : {})}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-base font-medium text-cream/85 transition-colors hover:bg-secondary hover:text-copper"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
