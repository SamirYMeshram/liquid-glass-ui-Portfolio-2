import { PageIntro } from '@/components/ui/PageIntro';
import { SectionShell } from '@/components/ui/SectionShell';
import { skillGroups, skillLevels } from '@/data/site';
import { LiquidGlass } from '@/components/liquid/LiquidGlass';

export default function SkillsPage() {
  return (
    <main className="page-main">
      <PageIntro
        eyebrow="Skills"
        title="A practical stack covering interface, logic, data, and deployment"
        description="Modern web development skills across React, Next.js, Node.js, APIs, databases, Python, Java, and product-oriented execution."
      />
      <SectionShell eyebrow="Skill groups" title="Core capability areas" intro="Grouped by problem domain so recruiters and collaborators can quickly understand where Samir contributes strongest.">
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
      <SectionShell eyebrow="Confidence map" title="Working strength across the stack" intro="Self-assessed confidence levels based on project experience and consistent hands-on practice.">
        <div className="skill-level-grid">
          {skillLevels.map(([label, value]) => (
            <LiquidGlass key={label} variant="card" className="skill-bar-card" widthHint={520} heightHint={126} blur={8}>
              <div className="skill-bar-card__head">
                <span>{label}</span>
                <strong>{value}%</strong>
              </div>
              <div className="skill-bar-track">
                <div className="skill-bar-fill" style={{ width: `${value}%` }} />
              </div>
            </LiquidGlass>
          ))}
        </div>
      </SectionShell>
    </main>
  );
}
