import { PageIntro } from '@/components/ui/PageIntro';
import { SectionShell } from '@/components/ui/SectionShell';
import { journey } from '@/data/site';
import { LiquidGlass } from '@/components/liquid/LiquidGlass';

export default function JourneyPage() {
  return (
    <main className="page-main">
      <PageIntro
        eyebrow="Journey"
        title="A timeline built around education, practice, and project momentum"
        description="This journey highlights how Samir progressed from academic foundations to real project execution and job-ready growth."
      />
      <SectionShell eyebrow="Timeline" title="Milestones across learning and building" intro="A simple chronological view of how experience has expanded through study, hands-on work, and consistent practice.">
        <div className="timeline-grid timeline-grid--page">
          {journey.map((item) => (
            <LiquidGlass key={item.year} variant="card" className="timeline-card" widthHint={340} heightHint={260} blur={9}>
              <span className="timeline-card__year">{item.year}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </LiquidGlass>
          ))}
        </div>
      </SectionShell>
    </main>
  );
}
