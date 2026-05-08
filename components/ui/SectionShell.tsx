import { ReactNode } from 'react';
import { LiquidGlass } from '@/components/liquid/LiquidGlass';

export function SectionShell({
  eyebrow,
  title,
  intro,
  children,
  className = ''
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`section-shell ${className}`.trim()}>
      <div className="section-shell__head">
        {eyebrow ? <span className="section-shell__eyebrow">{eyebrow}</span> : null}
        <h2>{title}</h2>
        {intro ? <p>{intro}</p> : null}
      </div>
      <LiquidGlass variant="panel" className="section-shell__panel" widthHint={1140} heightHint={420} blur={10}>
        {children}
      </LiquidGlass>
    </section>
  );
}
