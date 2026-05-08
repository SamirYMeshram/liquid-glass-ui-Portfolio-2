import { journey } from '@/data/site';
import { SectionShell } from '@/components/ui/SectionShell';
import { LiquidGlass } from '@/components/liquid/LiquidGlass';

export function JourneyStrip() {
  return (
    <SectionShell
      eyebrow="Growth timeline"
      title="A steady path built through learning, projects, and iteration"
      intro="This journey is shaped around education, practice, and practical project development rather than company titles."
    >
      <div className="timeline-grid">
        {journey.map((item) => (
          <LiquidGlass key={item.year} variant="card" className="timeline-card" widthHint={290} heightHint={240} blur={9}>
            <span className="timeline-card__year">{item.year}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </LiquidGlass>
        ))}
      </div>
    </SectionShell>
  );
}
