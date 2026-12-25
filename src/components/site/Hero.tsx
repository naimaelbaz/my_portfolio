import { ArrowUpRight, ChevronDown, Github, Linkedin, Mail, MoveRight } from "lucide-react";
import portrait from "@/assets/portrait-hero.png";

export function Hero() {
  return (
    <section className="relative overflow-x-clip bg-gradient-to-b from-forest-deep to-forest pt-24 pb-28 sm:pt-32 sm:pb-36 lg:pt-36 lg:pb-40">
      <div className="hero-decor" aria-hidden="true">
        <div className="hero-glow hero-glow-left" />
        <div className="hero-glow hero-glow-right" />
        <div className="hero-glow hero-glow-bottom" />
        <svg className="hero-shape hero-circle hero-drift-slow" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="22" />
        </svg>
        <svg className="hero-shape hero-triangle hero-drift-reverse" viewBox="0 0 64 52">
          <path d="M32 3 61 49H3L32 3Z" />
        </svg>
        <div className="hero-shape hero-square hero-drift-slow" />
        <div className="hero-dots hero-twinkle" />
        <svg className="hero-shape hero-star hero-twinkle" viewBox="0 0 52 52">
          <path d="M26 1c5 18 7 20 25 25-18 5-20 7-25 25C21 33 19 31 1 26 19 21 21 19 26 1Z" />
        </svg>
        <svg className="hero-shape hero-arc hero-drift" viewBox="0 0 180 180">
          <path d="M178 2A176 176 0 0 0 2 178" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1700px] gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)_minmax(0,0.9fr)] lg:items-center lg:gap-x-8 xl:gap-x-12">
        {/* left pills */}
        <div className="order-1 flex flex-col items-start gap-3 sm:gap-4 lg:order-1 lg:self-start lg:translate-y-0 lg:gap-[0.4vw]">
          <span className="animate-fade-in rounded-full bg-black px-5 py-2.5 text-lg font-bold text-white shadow-lg sm:px-6 sm:py-3 sm:text-2xl lg:flex lg:h-[clamp(4rem,4.84vw,5.5rem)] lg:w-[clamp(11rem,13.8vw,15rem)] lg:items-center lg:justify-center lg:px-0 lg:py-0 lg:text-[clamp(1.75rem,2.1vw,2.6rem)]">
            Develop
          </span>

          <span
            className="animate-fade-in ml-3 flex items-center gap-3 rounded-full bg-black py-2 pl-2 pr-5 text-lg font-bold text-white shadow-lg sm:ml-5 sm:gap-4 sm:pr-7 sm:text-2xl lg:ml-[1.5vw] lg:h-[clamp(4rem,4.84vw,5.5rem)] lg:w-[clamp(15rem,20vw,22rem)] lg:gap-[1.3vw] lg:py-0 lg:pl-[1.5vw] lg:pr-0 lg:text-[clamp(1.75rem,2.1vw,2.6rem)]"
            style={{ animationDelay: "150ms" }}
          >
            <span className="grid h-10 w-16 place-items-center rounded-full bg-[#5B5E4D] text-white sm:h-12 sm:w-20 lg:h-[clamp(2rem,2.4vw,2.8rem)] lg:w-[clamp(4.5rem,6.5vw,7.5rem)]">
              <MoveRight className="h-5 w-5 sm:h-6 sm:w-6 lg:h-[clamp(1.25rem,1.8vw,2rem)] lg:w-[clamp(1.25rem,1.8vw,2rem)]" />
            </span>
            For real
          </span>

          <span
            className="animate-fade-in ml-1 rounded-full bg-black px-6 py-2.5 text-lg font-bold text-white shadow-lg sm:px-8 sm:py-3 sm:text-2xl lg:ml-0 lg:flex lg:h-[clamp(4rem,4.84vw,5.5rem)] lg:w-[clamp(12.5rem,16.3vw,18rem)] lg:items-center lg:justify-center lg:px-0 lg:py-0 lg:text-[clamp(1.75rem,2.1vw,2.6rem)]"
            style={{ animationDelay: "300ms" }}
          >
            Solutions
          </span>
        </div>

        <div className="order-2 mx-auto flex w-full max-w-[400px] items-center justify-center sm:max-w-[520px] md:max-w-[560px] lg:max-w-[820px] lg:order-2 xl:max-w-[960px]">
          <img
            src={portrait}
            alt="Naima El Baz, full-stack developer"
            width={950}
            height={1150}
            className="relative z-10 h-auto w-full max-h-[520px] object-contain drop-shadow-2xl animate-[scale-in_0.7s_ease-out] sm:max-h-[620px] md:max-h-[700px] lg:max-h-[900px] lg:scale-110 xl:max-h-[1050px]"
          />
        </div>

        <div className="order-3 min-w-0 max-w-[480px] animate-fade-in lg:order-3 lg:justify-self-end xl:translate-x-1" style={{ animationDelay: "250ms" }}>
          <p className="font-display text-[clamp(1.25rem,2.8vw,2.25rem)] leading-none text-cream">
            Hello, <span className="text-copper">I&apos;m</span>
          </p>
          <h1 className="mt-1 font-display text-[clamp(2rem,4.5vw,4rem)] leading-none text-copper">
            NAIMA EL BAZ
          </h1>
          <p className="mt-3 font-display text-[clamp(1rem,1.8vw,1.75rem)] tracking-wide text-cream">
            Full-stack Developer
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-cream/70 sm:text-base lg:text-base">
            <li>I design and build full-stack web products end-to-end — from clean, scalable code to interfaces people actually enjoy using.</li>
            <li>My focus is simple: fast load times, thoughtful UX, and details that hold up under real-world use.</li>
          </ul>

          <div className="mt-6 flex items-center gap-4 sm:mt-8">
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
                className="grid h-11 w-11 place-items-center rounded-full border border-cream/40 text-cream transition-all hover:scale-110 hover:border-copper hover:text-copper sm:h-12 sm:w-12"
              >
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto hidden w-full sm:block min-[1871px]:max-w-7xl">
        <a
          href="#contact"
          aria-label="Contact Me"
          className="pointer-events-auto group absolute bottom-20 right-4 flex h-12 items-center gap-2 rounded-full border border-cream/25 bg-ink/90 px-4 text-sm font-semibold text-cream shadow-lg backdrop-blur sm:bottom-28 sm:left-auto sm:right-4 sm:h-36 sm:w-36 sm:flex-col sm:justify-center sm:rounded-full sm:border-0 sm:bg-transparent sm:p-0 sm:text-inherit sm:shadow-none sm:backdrop-blur-none lg:left-12 lg:right-auto"
        >
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 hidden h-full w-full animate-[spin_12s_linear_infinite] fill-black sm:block"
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

          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-copper text-ink transition-transform group-hover:scale-110 sm:absolute sm:h-16 sm:w-16 sm:bg-black sm:text-cream">
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45 sm:h-6 sm:w-6" />
          </div>
          <span className="sm:hidden">Contact me</span>
        </a>
      </div>

      <a
        href="#about"
        aria-label="Scroll down to about section"
        className="group absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center text-copper transition-transform hover:translate-y-1 sm:bottom-4"
      >
        <span className="relative flex h-10 w-6 justify-center rounded-full border-2 border-current shadow-[0_0_12px_1px_oklch(0.7_0.12_70/0.2)]">
          <span className="mt-1.5 h-2 w-1 animate-pulse rounded-full bg-current" />
        </span>
        <span className="flex flex-col items-center">
          {[0, 1, 2].map((step) => (
            <ChevronDown
              key={step}
              className={`h-5 w-5 animate-bounce ${step === 0 ? "opacity-40" : step === 1 ? "opacity-70" : "opacity-100"}`}
              style={{ animationDelay: `${step * 180}ms` }}
            />
          ))}
        </span>
      </a>
    </section>
  );
}