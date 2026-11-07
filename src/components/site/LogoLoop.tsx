import type { CSSProperties, ReactNode } from 'react';
import './LogoLoop.css';

type LogoNodeItem = {
  node: ReactNode;
  title?: string;
  href?: string;
  hoverColor?: string;
  ariaLabel?: string;
};

type LogoImageItem = {
  src: string;
  alt?: string;
  title?: string;
  href?: string;
  hoverColor?: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
};

export type LogoItem = LogoNodeItem | LogoImageItem;

type LogoLoopProps = {
  logos: LogoItem[];
  speed?: number;
  direction?: 'left' | 'right';
  logoHeight?: number;
  gap?: number;
  hoverSpeed?: number;
  scaleOnHover?: boolean;
  muted?: number;
  labels?: 'none' | 'hover';
  ariaLabel?: string;
};

export default function LogoLoop({
  logos,
  speed = 28,
  direction = 'left',
  logoHeight = 48,
  gap = 56,
  scaleOnHover = false,
  muted = 0,
  labels = 'none',
  ariaLabel = 'Technology partners',
}: LogoLoopProps) {
  const repeated = [...logos, ...logos];

  const containerStyle: CSSProperties = {
    ['--logoloop-gap' as string]: `${gap}px`,
    ['--logoloop-logoHeight' as string]: `${logoHeight}px`,
    ['--logoloop-speed' as string]: `${speed}s`,
    ['--logoloop-muted' as string]: `${muted}`,
  };

  return (
    <div className={`logoloop ${scaleOnHover ? 'logoloop--scale-hover' : ''}`} style={containerStyle}>
      <div className="logoloop__track" data-direction={direction} aria-label={ariaLabel} role="presentation">
        {repeated.map((item, index) => {
          const isNode = 'node' in item;
          const title = item.title ?? item.alt ?? 'Skill';
          const buttonContent = isNode ? item.node : <img src={item.src} alt={item.alt ?? title} />;
          const element = item.href ? (
            <a
              key={`${title}-${index}`}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="logoloop__content"
              style={item.hoverColor ? ({ ['--logoloop-hover-color' as string]: item.hoverColor } as CSSProperties) : undefined}
              aria-label={item.ariaLabel ?? title}
            >
              {buttonContent}
              {labels === 'hover' ? <span className="logoloop__label">{title}</span> : null}
            </a>
          ) : (
            <div
              key={`${title}-${index}`}
              className="logoloop__content"
              style={item.hoverColor ? ({ ['--logoloop-hover-color' as string]: item.hoverColor } as CSSProperties) : undefined}
            >
              {buttonContent}
              {labels === 'hover' ? <span className="logoloop__label">{title}</span> : null}
            </div>
          );

          return <div key={`${title}-${index}`} className="logoloop__item">{element}</div>;
        })}
      </div>
    </div>
  );
}
