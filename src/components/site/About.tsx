import { Download, Mail } from "lucide-react";
import portrait from "@/assets/portrait-about.png";
import { Reveal } from "./Reveal";

const facts = [
  { label: "Name", value: "Naima El Baz" },
  { label: "From", value: "Ouarzazate, Morocco" },
  { label: "Email", value: "naima.elbaz@gmail.com" },
  { label: "Phone", value: "+212 6 00 00 00 00" },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ink py-20 sm:py-28">
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
        <Reveal className="relative">
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 blob bg-clay/60 sm:h-80 sm:w-80" />
          <span
            aria-hidden
            className="absolute left-2 top-1/2 -translate-y-1/2 font-display text-5xl leading-none text-copper/80 sm:text-6xl"
            style={{ writingMode: "vertical-rl" }}
          >
            NAIMA EL BAZ
          </span>
          <img
            src={portrait}
            alt="Naima working on a laptop"
            loading="lazy"
            width={912}
            height={1104}
            className="relative z-10 mx-auto w-full max-w-xs sm:max-w-sm"
          />
        </Reveal>

        <Reveal delay={150}>
          <h2 className="font-display text-3xl text-copper sm:text-4xl">ABOUT ME</h2>
          <div className="mt-5 space-y-3 text-sm leading-relaxed text-cream/75 sm:text-base">
            <p>
              I&apos;m Naima, a passionate full-stack developer with a keen interest in
              both design and software development.
            </p>
            <p>
              Currently, I&apos;m sharpening my skills and expanding my knowledge at 1337
              coding school.
            </p>
            <p>
              I&apos;m excited to create intuitive and efficient digital experiences, and
              I&apos;m always eager to learn and take on new challenges in tech.
            </p>
          </div>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label} className="min-w-0">
                <dt className="font-display text-sm tracking-wide text-copper">
                  {f.label}
                </dt>
                <dd className="truncate text-sm text-cream/80">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-copper px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" /> Contact Me
            </a>
            <a
              href="/cv.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-copper hover:text-copper"
            >
              <Download className="h-4 w-4" /> Download CV
            </a>
          </div>
        </Reveal>
      </div>

      <p className="watermark pointer-events-none absolute bottom-2 left-2 text-6xl sm:text-8xl lg:text-[7rem]">
        skills
      </p>
    </section>
  );
}
