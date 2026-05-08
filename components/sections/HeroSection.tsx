import Link from 'next/link';
import { LiquidGlass } from '@/components/liquid/LiquidGlass';
import { Badge } from '@/components/ui/Badge';
import { metrics, roleChips, siteConfig } from '@/data/site';

export function HeroSection() {
  return (
    <section className="hero-grid">
      <LiquidGlass variant="hero" className="hero-card hero-card--lead" widthHint={830} heightHint={720} blur={14} thickness={34} bezel={42}>
        <div className="hero-copy">
          <p className="eyebrow">Available for roles • Nagpur / Remote</p>
          <h1>
            Samir Meshram builds full-stack <span>products</span> with practical clarity.
          </h1>
          <p className="hero-copy__text">
            Full stack developer focused on frontend systems, backend architecture, Python, Java, APIs,
            and data-oriented solutions—turning ideas into clean, usable products.
          </p>
          <div className="hero-cta">
            <Link href="/projects" className="hero-button hero-button--primary">
              Explore projects
            </Link>
            <Link href="/contact" className="hero-button hero-button--secondary">
              Start a conversation
            </Link>
          </div>
          <div className="badge-row">
            {roleChips.map((chip) => (
              <Badge key={chip}>{chip}</Badge>
            ))}
          </div>
        </div>
      </LiquidGlass>
      <div className="hero-side">
        <LiquidGlass variant="card" className="profile-card" widthHint={360} heightHint={320} blur={11}>
          <div className="profile-card__monogram">SM</div>
          <h2>Samir Meshram</h2>
          <p>{siteConfig.subtitle}</p>
          <ul>
            <li>{siteConfig.location}</li>
            <li>Usually within 24 hours</li>
            <li>Open to full-time, internships, part-time and projects</li>
          </ul>
        </LiquidGlass>
        <div className="metric-stack">
          {metrics.map((metric) => (
            <LiquidGlass key={metric.label} variant="card" className="metric-card" widthHint={360} heightHint={160} blur={9}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
              <small>{metric.note}</small>
            </LiquidGlass>
          ))}
        </div>
      </div>
    </section>
  );
}
