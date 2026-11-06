import { Layers, MonitorSmartphone, Server } from "lucide-react";
import { Reveal } from "./Reveal";

const services = [
  {
    Icon: Layers,
    title: "UI/UX Design",
    body: "I build clean and friendly interfaces where I focus on usability and aesthetics, from wireframing to final design, to create intuitive and engaging user experiences.",
  },
  {
    Icon: MonitorSmartphone,
    title: "Front-End Developer",
    body: "I develop responsive and user-friendly interfaces with the tools accompanying technologies to create a great user experience.",
  },
  {
    Icon: Server,
    title: "Back-End Developer",
    body: "I build efficient and scalable back-end systems, ensuring smooth performance and reliable functionality.",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-clay-deep py-20 sm:py-28"
    >
      <div className="relative mx-auto w-full max-w-[1700px] px-5 sm:px-8 lg:px-8">
        <p className="font-display text-sm tracking-widest text-copper-soft">
          MY SERVICES
        </p>
        <h2 className="mt-2 font-display text-3xl text-cream sm:text-4xl">Services</h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map(({ Icon, title, body }, i) => (
            <Reveal
              key={title}
              delay={i * 150}
              className="rounded-3xl bg-clay/70 p-7 shadow-[0_24px_60px_-24px_oklch(0_0_0/0.6)] transition-transform duration-300 hover:-translate-y-2"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-copper/20 text-copper-soft">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl text-cream">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/75">{body}</p>
            </Reveal>
          ))}
        </div>

        <p className="mt-14 max-w-3xl font-display text-lg leading-snug text-cream sm:text-2xl">
          Crafting seamless digital experiences with{" "}
          <span className="text-sage">clean design</span>,{" "}
          <span className="text-sage">smooth performance</span>, and{" "}
          <span className="text-sage">smart functionality</span>
        </p>
      </div>

      <p className="watermark pointer-events-none absolute bottom-2 left-2 text-6xl sm:text-8xl lg:text-[7rem]">
        contact me
      </p>
    </section>
  );
}
