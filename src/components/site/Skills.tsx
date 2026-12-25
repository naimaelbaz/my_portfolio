import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCplusplus,
  SiReact,
  SiDjango,
  SiExpress,
  SiFlutter,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiGit,
  SiFigma,
  SiKubernetes,
} from 'react-icons/si';
import { Reveal } from "./Reveal";

const skillList = [
  { node: <SiPython />, title: 'Python', href: 'https://www.python.org', hoverColor: '#3776ab' },
  { node: <SiJavascript />, title: 'JavaScript', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', hoverColor: '#f7df1e' },
  { node: <SiTypescript />, title: 'TypeScript', href: 'https://www.typescriptlang.org', hoverColor: '#3178c6' },
  { node: <SiHtml5 />, title: 'HTML', href: 'https://developer.mozilla.org/en-US/docs/Web/HTML', hoverColor: '#e34c26' },
  { node: <span className="text-[0.72rem] font-semibold tracking-[0.08em] text-cream">CSS</span>, title: 'CSS', href: 'https://developer.mozilla.org/en-US/docs/Web/CSS', hoverColor: '#264de4' },
  { node: <SiCplusplus />, title: 'C/C++', href: 'https://isocpp.org', hoverColor: '#00599c' },
  { node: <SiDjango />, title: 'Django', href: 'https://djangoproject.com', hoverColor: '#092e20' },
  { node: <SiReact />, title: 'React', href: 'https://react.dev', hoverColor: '#61dafb' },
  { node: <SiReact />, title: 'React Native', href: 'https://reactnative.dev', hoverColor: '#61dafb' },
  { node: <SiExpress />, title: 'Express.js', href: 'https://expressjs.com', hoverColor: '#ffffff' },
  { node: <SiFlutter />, title: 'Flutter', href: 'https://flutter.dev', hoverColor: '#54c5f8' },
  { node: <span className="text-[0.72rem] font-semibold tracking-[0.08em] text-cream">FF</span>, title: 'FlutterFlow', href: 'https://flutterflow.io', hoverColor: '#a5f3fc' },
  { node: <SiPostgresql />, title: 'PostgreSQL', href: 'https://www.postgresql.org', hoverColor: '#336791' },
  { node: <SiMongodb />, title: 'MongoDB', href: 'https://www.mongodb.com', hoverColor: '#47a248' },
  { node: <SiDocker />, title: 'Docker', href: 'https://www.docker.com', hoverColor: '#2496ed' },
  { node: <SiGit />, title: 'Git', href: 'https://git-scm.com', hoverColor: '#f05032' },
  { node: <span className="text-[0.72rem] font-semibold tracking-[0.08em] text-cream">API</span>, title: 'REST API', href: 'https://restfulapi.net', hoverColor: '#6a5acd' },
  { node: <SiKubernetes />, title: 'K3s', href: 'https://k3s.io', hoverColor: '#326ce5' },
  { node: <span className="text-[0.72rem] font-semibold tracking-[0.08em] text-cream">K3d</span>, title: 'K3d', href: 'https://k3d.io', hoverColor: '#6ee7b7' },
  { node: <SiFigma />, title: 'Figma', href: 'https://www.figma.com', hoverColor: '#f24e1e' },
];

const marqueeCSS = `
  @keyframes skill-scroll-left {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  @keyframes skill-scroll-right {
    from { transform: translateX(-50%); }
    to { transform: translateX(0); }
  }
`;

function SkillMarquee({
  items,
  direction = 'left',
  speed = 28,
}: {
  items: typeof skillList;
  direction?: 'left' | 'right';
  speed?: number;
}) {
  const repeated = [...items, ...items];

  return (
    <div className="skill-marquee relative overflow-hidden rounded-[1.75rem] p-4 backdrop-blur-sm sm:p-6">
      <style>{marqueeCSS}</style>
      <div
        className="skill-marquee-track flex w-max items-center gap-5"
        style={{
          animation: `${direction === 'right' ? 'skill-scroll-right' : 'skill-scroll-left'} ${speed}s linear infinite`,
          minWidth: 'max-content',
        }}
      >
        {repeated.map((item, index) => (
          <a
            key={`${item.title}-${index}`}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            tabIndex={index >= items.length ? -1 : undefined}
            aria-hidden={index >= items.length}
            className="flex shrink-0 items-center gap-2 rounded-full bg-white/2 px-4 py-2 text-cream transition-transform duration-200 hover:scale-[1.04]"
            style={{ color: item.hoverColor ?? '#f5efe6' }}
            aria-label={item.title}
          >
            <span className="flex h-5 w-5 items-center justify-center text-base">{item.node}</span>
            <span className="text-[0.72rem] font-medium tracking-[0.08em] text-cream/90 uppercase">{item.title}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-forest-soft py-16 sm:py-24">
      <div className="relative mx-auto w-full max-w-[1700px] px-5 sm:px-8 lg:px-8">
          <Reveal className="w-full">
          <div className="flex justify-start pb-5">
            <p className="flex items-center gap-1.5 font-display text-[1.1rem] font-medium tracking-[0.14em] text-cream leading-none">
              <svg
                aria-hidden="true"
                viewBox="0 0 80 30"
                className="h-[1.1rem] w-12 shrink-0 fill-none stroke-copper stroke-[4]"
              >
                <path d="M4 15h56" strokeLinecap="round" />
                <path d="M48 5l18 10-18 10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="inline-block leading-none">My Skillset</span>
            </p>
          </div>

          <div className="mx-auto mt-2 max-w-[900px] text-center">
            <h2 className="font-display text-3xl leading-tight text-cream sm:text-4xl">
              Exploring the Technologies
              <span className="block text-copper">Behind My Development</span>
            </h2>
          </div>
          </Reveal>

        <div className="mt-10 space-y-5">
          <Reveal>
            <SkillMarquee items={skillList} direction="left" speed={28} />
          </Reveal>
          <Reveal delay={100}>
            <SkillMarquee items={skillList} direction="right" speed={32} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}