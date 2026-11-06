import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from '../../assets/logo.svg'

type NavLink = { label: string; to: "/" | "/projects"; hash?: string };

const links: NavLink[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/", hash: "about" },
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/", hash: "services" },
  { label: "Contact", to: "/", hash: "contact" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="mx-auto flex w-full max-w-[1700px] items-center justify-between px-5 py-7 sm:px-8 lg:px-10">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="h-auto w-36 shrink-0 object-contain sm:w-40" />
        </Link>

        <ul className="hidden items-center gap-10 md:flex lg:gap-14">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                {...(l.hash ? { hash: l.hash } : {})}
                className="font-sans text-base font-medium text-cream/75 transition-colors hover:text-copper"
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
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-12 w-12 place-items-center rounded-full border border-border text-cream md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <ul className="mx-5 mb-4 space-y-1 rounded-3xl bg-ink/95 p-4 md:hidden">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                {...(l.hash ? { hash: l.hash } : {})}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-4 text-base font-medium text-cream/80 hover:bg-secondary hover:text-copper"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
