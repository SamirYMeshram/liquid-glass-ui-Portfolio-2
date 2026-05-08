import { PageIntro } from '@/components/ui/PageIntro';
import { SectionShell } from '@/components/ui/SectionShell';
import { LiquidGlass } from '@/components/liquid/LiquidGlass';

export default function GlassLabPage() {
  return (
    <main className="page-main">
      <PageIntro
        eyebrow="Liquid Glass Lab"
        title="A small component showroom for the portfolio material system"
        description="This page demonstrates the same visual language as a reusable system: hero panels, cards, chips, and optical controls."
      />
      <SectionShell eyebrow="Material study" title="Reusable optical presets" intro="These examples share the same glass engine while varying profile, specular intensity, blur, and density.">
        <div className="lab-grid">
          <LiquidGlass variant="card" className="lab-card" widthHint={320} heightHint={240} profile="convexSquircle" blur={8}>
            <h3>Convex squircle</h3>
            <p>Best for panels, cards, and floating interface surfaces.</p>
          </LiquidGlass>
          <LiquidGlass variant="card" className="lab-card" widthHint={320} heightHint={240} profile="convexCircle" blur={6}>
            <h3>Convex circle</h3>
            <p>Useful for rounded controls, orbs, and isolated glass elements.</p>
          </LiquidGlass>
          <LiquidGlass variant="card" className="lab-card" widthHint={320} heightHint={240} profile="lip" blur={7}>
            <h3>Lip profile</h3>
            <p>Inspired by switch-like controls with edge refraction and center recess.</p>
          </LiquidGlass>
          <LiquidGlass variant="card" className="lab-card" widthHint={320} heightHint={240} profile="concave" blur={7}>
            <h3>Concave study</h3>
            <p>An experimental profile for decorative, bowl-like optical distortion.</p>
          </LiquidGlass>
        </div>
      </SectionShell>
    </main>
  );
}
