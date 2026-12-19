import { Download, Mail } from "lucide-react";
import portrait from "@/assets/aboutMe.png";
import { Reveal } from "./Reveal"; 

const facts = [
  { label: "Name", value: "Naima El Baz" },
  { label: "From", value: "Ouarzazate, Morocco" },
  { label: "Email", value: "nnaimaelbaz@gmail.com" },
  { label: "Phone Number", value: "+212 6 90 32 65 71" },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-gradient-to-b from-forest to-forest-soft">
      <div className="relative mx-auto grid w-full max-w-[1700px] gap-10 bg-ink px-5 py-14 sm:gap-12 sm:px-8 sm:py-28 md:notch-card md:py-40 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:px-8">
        <Reveal className="relative">
          <img
            src={portrait}
            alt="Naima El Baz"
            loading="lazy"
            width={912}
            height={1104}
            className="relative z-10 mx-auto w-full max-w-xs rounded-3xl object-contain sm:max-w-sm"
          />
        </Reveal>

        <Reveal delay={150}>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-copper/80">Get to know me</p>
          <h2 className="font-display text-4xl text-copper sm:text-5xl">ABOUT ME</h2>
          <div className="mt-5 max-w-2xl space-y-3 text-sm leading-relaxed text-cream/75 sm:text-base">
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
                <dd className="break-words text-sm text-cream/80">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-copper px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:brightness-110"
            >
              <Mail className="h-4 w-4" /> Contact Me
            </a>
            <a
              href="/Naima_El_Baz_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-copper hover:text-copper"
            >
              <Download className="h-4 w-4" /> Download CV
            </a>
          </div>
        </Reveal>
      </div>

    </section>
  );
}