import { ArrowRight, ChevronDown, Github, Linkedin, Twitter } from "lucide-react";
import portrait from "@/assets/portrait-hero.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest pt-28 pb-40 sm:pb-52">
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

      {/* scroll down indicator */}
      <a
        href="#about"
        aria-label="Scroll down to about section"
        className="group absolute bottom-16 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/60 transition-colors hover:text-copper sm:bottom-20"
      >
        <span className="text-[10px] font-semibold tracking-[0.3em]">SCROLL DOWN</span>
        <span className="animate-float grid h-10 w-10 place-items-center rounded-full border border-cream/30 group-hover:border-copper">
          <ChevronDown className="h-5 w-5" />
        </span>
      </a>

      <p className="watermark pointer-events-none absolute bottom-4 left-2 text-6xl sm:text-8xl lg:text-[7rem]">
        About me
      </p>
    </section>
  );
}
