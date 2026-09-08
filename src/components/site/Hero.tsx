import { ArrowRight, ArrowDown, ArrowUpRight, Github, Linkedin, Twitter } from "lucide-react";
import portrait from "@/assets/portrait-hero.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-forest-deep to-forest pt-28 pb-40 sm:pb-52">
      {/* organic background shapes */}
      <div className="animate-drift pointer-events-none absolute left-1/2 top-24 h-[420px] w-[420px] -translate-x-1/2 blob bg-forest-soft/45 sm:h-[520px] sm:w-[520px]" />
      <div className="pointer-events-none absolute left-[18%] top-64 h-[300px] w-[340px] blob bg-clay/55" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        {/* left pills */}
        <div className="flex flex-col items-start gap-3">
          <span className="pill-dark animate-fade-in px-7 py-3 text-lg sm:text-xl">Develop</span>
          <span
            className="pill-dark animate-fade-in ml-4 flex items-center gap-3 py-3 pl-3 pr-7 text-lg sm:text-xl"
            style={{ animationDelay: "150ms" }}
          >
            <span className="grid h-8 w-14 place-items-center rounded-full bg-copper-soft text-primary-foreground">
              <ArrowRight className="h-4 w-4" />
            </span>
            For real
          </span>
          <span
            className="pill-dark animate-fade-in ml-1 px-7 py-3 text-lg sm:text-xl"
            style={{ animationDelay: "300ms" }}
          >
            Solutions
          </span>
        </div>

        {/* portrait */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <img
            src={portrait}
            alt="Naima El Baz, full-stack developer"
            width={912}
            height={1104}
            className="relative z-10 mx-auto w-full animate-[scale-in_0.7s_ease-out] drop-shadow-2xl"
          />
        </div>

        {/* right intro */}
        <div className="max-w-md animate-fade-in lg:justify-self-end" style={{ animationDelay: "250ms" }}>
          <p className="font-display text-2xl text-cream">
            Hello, <span className="text-copper">I&apos;m</span>
          </p>
          <h1 className="mt-1 font-display text-4xl leading-none text-copper sm:text-5xl">
            NAIMA EL BAZ
          </h1>
          <p className="mt-4 font-display text-lg tracking-wide text-cream">
            Full-stack Developer
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-cream/70">
            <li>Building a precise, bold, and functional web.</li>
            <li>
              I care about quality and growth, aiming to create impactful projects.
            </li>
          </ul>

          <div className="mt-8 flex items-center gap-4">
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
                className="grid h-11 w-11 place-items-center rounded-full border border-cream/40 text-cream transition-all hover:scale-110 hover:border-copper hover:text-copper"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* NEW Circular Contact Me Button (Bottom Left) */}
      <a
        href="#contact"
        aria-label="Contact Me"
        className="group absolute bottom-8 left-6 z-20 flex h-28 w-28 items-center justify-center transition-transform hover:scale-105 sm:bottom-12 sm:left-12"
      >
        {/* Rotating Circular Text */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full animate-[spin_12s_linear_infinite] fill-black"
        >
          <path
            id="textPath"
            d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
            fill="none"
          />
          <text className="text-[12px] font-bold tracking-[0.22em] uppercase">
            <textPath href="#textPath" startOffset="0%">
              • CONTACT ME • CONTACT ME
            </textPath>
          </text>
        </svg>

        {/* Center Black Circle with Arrow */}
        <div className="grid h-12 w-12 place-items-center rounded-full bg-black text-cream transition-transform group-hover:scale-110">
          <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
        </div>
      </a>

      {/* NEW scroll down indicator aligned to the right */}
      <a
        href="#about"
        aria-label="Scroll down to about section"
        className="group absolute bottom-0 right-4 z-20 flex flex-col items-center transition-transform hover:translate-y-1"
      >
        {/* Top Connecting Line */}
        <div className="h-9 w-0.5 bg-copper" />

        {/* Pill with Vertical Text */}
        <div className="flex items-center justify-center rounded-full bg-copper px-1.5 py-5 text-black">
          <span
            className="text-[11px] font-bold tracking-widest uppercase select-none"
            style={{ writingMode: "vertical-rl" }}
          >
            SCROLL DOWN
          </span>
        </div>

        {/* Bottom Connecting Line */}
        <div className="h-8 w-0.5 bg-copper" />

        {/* Arrow Down Icon */}
        <ArrowDown className="h-5 w-5 text-copper -mt-1 transition-transform group-hover:translate-y-1" />
      </a>
    </section>
  );
}