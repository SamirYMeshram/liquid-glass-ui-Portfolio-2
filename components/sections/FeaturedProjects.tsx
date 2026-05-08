import Link from 'next/link';
import { projects } from '@/data/site';
import { SectionShell } from '@/components/ui/SectionShell';
import { Badge } from '@/components/ui/Badge';
import { LiquidGlass } from '@/components/liquid/LiquidGlass';

export function FeaturedProjects({ limit = 3 }: { limit?: number }) {
  return (
    <SectionShell
      eyebrow="Selected work"
      title="Projects shaped around practical workflows"
      intro="A focused set of products spanning full stack apps, automation tools, and document-processing systems."
    >
      <div className="project-grid">
        {projects.slice(0, limit).map((project) => (
          <LiquidGlass key={project.title} variant="card" className={`project-card accent-${project.accent}`} widthHint={340} heightHint={380} blur={10}>
            <div className="project-card__poster">
              <span>{project.category}</span>
              <strong>{project.title}</strong>
            </div>
            <div className="project-card__body">
              <p>{project.summary}</p>
              <div className="badge-row">
                {project.stack.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
              <ul>
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link href={project.link} className="text-link" target={project.link.startsWith('http') ? '_blank' : undefined}>
                View project
              </Link>
            </div>
          </LiquidGlass>
        ))}
      </div>
    </SectionShell>
  );
}
