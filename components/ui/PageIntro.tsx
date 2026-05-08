import { LiquidGlass } from '@/components/liquid/LiquidGlass';

export function PageIntro({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <LiquidGlass variant="hero" className="page-intro" widthHint={1180} heightHint={260} blur={12} thickness={32} bezel={40}>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </LiquidGlass>
  );
}
