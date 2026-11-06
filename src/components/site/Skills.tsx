import { Reveal } from "./Reveal";

const rings = [
  { label: "Front-End", value: 90 },
  { label: "Back-End", value: 82 },
  { label: "UI / UX", value: 78 },
  { label: "DevOps", value: 70 },
];

const groups = [
  {
    title: "Languages",
    items: ["C", "C++", "TypeScript", "JavaScript", "Python", "PHP"],
  },
  {
    title: "Frameworks & Libraries",
    items: ["React", "Node.js", "NestJS", "Tailwind CSS", "Django"],
  },
  {
    title: "Tools & Platforms",
    items: ["Git", "Docker", "PostgreSQL", "Figma", "Linux"],
  },
];

function Ring({ label, value }: { label: string; value: number }) {
  const r = 46;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-28 w-28">
        <svg viewBox="0 0 110 110" className="h-full w-full -rotate-90">
          <circle
            cx="55"
            cy="55"
            r={r}
            fill="none"
            strokeWidth="8"
            className="stroke-cream/12"
          />
          <circle
            cx="55"
            cy="55"
            r={r}
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c - (c * value) / 100}
            className="stroke-copper"
          />
        </svg>
        <span className="absolute inset-0 grid place-items-center font-display text-xl text-cream">
          {value}%
        </span>
      </div>
      <span className="text-sm font-medium text-cream/80">{label}</span>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-forest py-20 sm:py-28">
      <div className="relative mx-auto w-full max-w-[1700px] px-5 sm:px-8 lg:px-8">
        <p className="font-display text-sm tracking-widest text-copper">MY SKILLSET</p>
        <h2 className="mt-2 max-w-2xl font-display text-3xl leading-tight text-cream sm:text-4xl">
          Exploring the Technologies{" "}
          <span className="text-copper">Behind My Development</span>
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {rings.map((r, i) => (
            <Reveal key={r.label} delay={i * 120} className="card-soft p-6">
              <Ring {...r} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 150} className="card-soft p-6">
              <h3 className="font-display text-lg tracking-wide text-copper">
                {g.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <li
                    key={i}
                    className="rounded-full border border-cream/20 bg-ink/40 px-4 py-2 text-xs font-medium text-cream/85"
                  >
                    {i}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>

      <p className="watermark pointer-events-none absolute bottom-2 left-2 text-6xl sm:text-8xl lg:text-[7rem]">
        projects
      </p>
    </section>
  );
}
