import { PageIntro } from '@/components/ui/PageIntro';
import { SectionShell } from '@/components/ui/SectionShell';
import { LiquidGlass } from '@/components/liquid/LiquidGlass';
import { principles, siteConfig } from '@/data/site';

export default function AboutPage() {
  return (
    <main className="page-main">
      <PageIntro
        eyebrow="About"
        title="A developer focused on practical products and steady growth"
        description="Samir Meshram is a Computer Science and Engineering graduate in Data Science from RTMNU, Nagpur University, building digital products across frontend, backend, Python, Java, and data-driven workflows."
      />
      <SectionShell eyebrow="Profile" title="Clear thinking, responsible execution" intro="Samir enjoys building products that solve real problems with a balance of design clarity and dependable logic.">
        <div className="two-col-grid">
          <LiquidGlass variant="card" className="content-card" widthHint={520} heightHint={300} blur={9}>
            <h3>Main positioning</h3>
            <p>
              {siteConfig.name} is a full stack developer focused on frontend, backend, Python, Java, data science, backend systems,
              web applications, and practical digital solutions.
            </p>
            <p>
              He builds clean, reliable, and visually polished products with a balance of frontend design, backend logic,
              databases, APIs, and data-driven problem solving.
            </p>
          </LiquidGlass>
          <LiquidGlass variant="card" className="content-card" widthHint={520} heightHint={300} blur={9}>
            <h3>Education</h3>
            <p>B.Tech / B.E. in Computer Science and Engineering (Data Science) • RTMNU, Nagpur University.</p>
            <ul>
              <li>CGPA: 7.49 / 10</li>
              <li>Grade: First Class</li>
              <li>Completed 11th and 12th at Mount Jr. College of Science, Saoli, District Chandrapur.</li>
            </ul>
          </LiquidGlass>
        </div>
      </SectionShell>
      <SectionShell eyebrow="Philosophy" title="Development principles" intro="A small set of principles that shape how Samir approaches learning, building, and collaboration.">
        <div className="principle-grid">
          {principles.map((principle) => (
            <LiquidGlass key={principle} variant="card" className="principle-card" widthHint={320} heightHint={150} blur={8}>
              <p>{principle}</p>
            </LiquidGlass>
          ))}
        </div>
      </SectionShell>
    </main>
  );
}
