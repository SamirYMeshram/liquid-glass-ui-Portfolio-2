import { PageIntro } from '@/components/ui/PageIntro';
import { SectionShell } from '@/components/ui/SectionShell';
import { services } from '@/data/site';
import { LiquidGlass } from '@/components/liquid/LiquidGlass';

export default function ServicesPage() {
  return (
    <main className="page-main">
      <PageIntro
        eyebrow="Services"
        title="Ways Samir can contribute to product and project work"
        description="From frontend interfaces and backend logic to complete full stack products, automation tools, and database-driven systems."
      />
      <SectionShell eyebrow="Service menu" title="Practical engagement areas" intro="Each service area is grounded in real project execution, not abstract capability claims.">
        <div className="service-grid">
          {services.map((service) => (
            <LiquidGlass key={service.title} variant="card" className="service-card" widthHint={350} heightHint={320} blur={9}>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <ul>
                {service.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </LiquidGlass>
          ))}
        </div>
      </SectionShell>
    </main>
  );
}
