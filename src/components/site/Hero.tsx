import { ArrowDown, ArrowUpRight, Github, Linkedin, Twitter, MoveRight } from "lucide-react";
import portrait from "@/assets/portrait-hero.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-forest-deep to-forest pt-28 pb-40 sm:pb-52">
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 z-100 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        {/* left pills */}
        <div className="flex flex-col items-start gap-1 bottom-8">
          {/* First Pill: Develop */}
          <span className="animate-fade-in rounded-full bg-black px-5 py-3.5 text-xl font-bold text-white shadow-lg sm:text-2xl">
            Develop
          </span>

          {/* Second Pill: Arrow Icon + For real */}
          <span
            className="animate-fade-in ml-6 flex items-center gap-3.5 rounded-full bg-black py-2 pl-2 pr-8 text-xl font-bold text-white shadow-lg sm:text-2xl"
            style={{ animationDelay: "150ms" }}
          >
            <span className="grid h-10 w-16 place-items-center rounded-full bg-[#5B5E4D] text-white">
              <MoveRight className="h-5 w-5" />
            </span>
            For real
          </span>

          {/* Third Pill: Solutions */}
          <span
            className="animate-fade-in ml-2 rounded-full bg-black px-8 py-3.5 text-xl font-bold text-white shadow-lg sm:text-2xl"
            style={{ animationDelay: "300ms" }}
          >
            Solutions
          </span>
        </div>

        {/* portrait with organic shape cluster */}
        <div className="relative mx-auto flex w-full max-w-md items-center justify-center lg:max-w-lg">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {/* Black Blob - Subtle Vertical Float */}
            <div
              style={{
                animation: "floatY 5s ease-in-out infinite",
              }}
              className="absolute bottom-14 right-1 h-72 w-80 rounded-[20%_90%_50%_50%/20%_80%_30%_40%] bg-[#000000]/64 border-2 border-[#4D2C15] sm:h-72 sm:w-72 lg:h-90 lg:w-92"
            />

            {/* Brown Blob - Subtle Horizontal Float */}
            <div
              style={{
                animation: "floatX 6.5s ease-in-out infinite",
              }}
              className="absolute bottom-14 right-62 h-72 w-72 rounded-[50%_50%_50%_50%/60%_50%_50%_40%] bg-[#825937]/59 border-2 border-[#032429] sm:h-72 sm:w-72 lg:h-88 lg:w-88"
            />

            {/* Green Blob - Subtle Diagonal Float */}
            <div
              style={{
                animation: "floatDiag 5.8s ease-in-out infinite",
              }}
              className="absolute -top-6 -left-1 h-72 w-72 rounded-[40%_60%_70%_30%/50%_60%_40%_50%] bg-[#37453B]/80 border-2 border-[#825937] sm:h-80 sm:w-80 lg:h-96 lg:w-96"
            />

            {/* Inline Keyframe Definitions (Renders pure CSS keyframes directly into DOM) */}
            <style>{`
      @keyframes floatY {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-5px); }
      }
      @keyframes floatX {
        0%, 100% { transform: translateX(0px); }
        50% { transform: translateY(5px); }
      }
      @keyframes floatDiag {
        0%, 100% { transform: translate(0px, 0px); }
        50% { transform: translateX(4px); }
      }
    `}</style>
          </div>


          {/* PORTRAIT IMAGE */}
          <img
            src={portrait}
            alt="Naima El Baz, full-stack developer"
            width={950}
            height={115}
            className="relative z-10 mx-auto h-[400px] sm:h-[500px] lg:h-[600px] w-auto animate-[scale-in_0.7s_ease-out] drop-shadow-2xl object-contain"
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
          <ul className="font-joan mt-3 space-y-2 text-sm leading-relaxed text-cream/70">
            <li>I design and build full-stack web products end-to-end — from clean, scalable code to interfaces people actually enjoy using.</li>
            <li>
              My focus is simple: fast load times, thoughtful UX, and details that hold up under real-world use. I'm currently growing my skills across the stack, one shipped project at a time.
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

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto w-full min-[1871px]:max-w-7xl">
        {/* NEW Circular Contact Me Button (Bottom Left) */}
        <a
          href="#contact"
          aria-label="Contact Me"
          className="pointer-events-auto group absolute bottom-8 left-6 flex h-28 w-28 items-center justify-center transition-transform hover:scale-105 sm:bottom-12 sm:left-12"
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
          className="pointer-events-auto group absolute bottom-0 right-4 flex flex-col items-center transition-transform hover:translate-y-1"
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
      </div>
    </section>
  );
}