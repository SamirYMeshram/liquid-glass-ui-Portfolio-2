import { LiquidGlass } from '@/components/liquid/LiquidGlass';
import { skillGroups } from '@/data/site';
import { SectionShell } from '@/components/ui/SectionShell';

export function CapabilityDeck() {
  return (
    <SectionShell
      eyebrow="Capability deck"
      title="Balanced execution across interface, logic, and data"
      intro="A product mindset supported by practical engineering: frontend clarity, backend structure, and data-aware problem solving."
    >
      <div className="capability-grid">
        {skillGroups.map((group) => (
          <LiquidGlass key={group.group} variant="card" className="capability-card" widthHint={250} heightHint={260} blur={9}>
            <h3>{group.group}</h3>
            <div className="chip-cloud">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </LiquidGlass>
        ))}
      </div>
    </SectionShell>
  );
}
