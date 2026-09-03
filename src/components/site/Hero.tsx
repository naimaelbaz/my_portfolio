import { ArrowRight, Github, Linkedin, Twitter } from "lucide-react";
import portrait from "@/assets/portrait-hero.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest pt-28 pb-40 sm:pb-52">
      {/* organic background shapes */}
      <div className="pointer-events-none absolute left-1/2 top-24 h-[420px] w-[420px] -translate-x-1/2 blob bg-forest-soft/45 sm:h-[520px] sm:w-[520px]" />
      <div className="pointer-events-none absolute left-[18%] top-64 h-[300px] w-[340px] blob bg-clay/55" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        {/* left pills */}
        <div className="flex flex-col items-start gap-3">
          <span className="pill-dark px-7 py-3 text-lg sm:text-xl">Develop</span>
          <span className="pill-dark ml-4 flex items-center gap-3 py-3 pl-3 pr-7 text-lg sm:text-xl">
            <span className="grid h-8 w-14 place-items-center rounded-full bg-copper-soft text-primary-foreground">
              <ArrowRight className="h-4 w-4" />
            </span>
            For real
          </span>
          <span className="pill-dark ml-1 px-7 py-3 text-lg sm:text-xl">Solutions</span>
        </div>

        {/* portrait */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <img
            src={portrait}
            alt="Naima El Baz, full-stack developer"
            width={912}
            height={1104}
            className="relative z-10 mx-auto w-full drop-shadow-2xl"
          />
        </div>

        {/* right intro */}
        <div className="max-w-md lg:justify-self-end">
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
                className="grid h-11 w-11 place-items-center rounded-full border border-cream/40 text-cream transition-colors hover:border-copper hover:text-copper"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <p className="watermark pointer-events-none absolute bottom-4 left-2 text-6xl sm:text-8xl lg:text-[7rem]">
        About me
      </p>
    </section>
  );
}
