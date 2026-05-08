import { PageIntro } from '@/components/ui/PageIntro';
import { SectionShell } from '@/components/ui/SectionShell';
import { projects } from '@/data/site';
import { LiquidGlass } from '@/components/liquid/LiquidGlass';
import { Badge } from '@/components/ui/Badge';
import Link from 'next/link';

export default function ProjectsPage() {
  return (
    <main className="page-main">
      <PageIntro
        eyebrow="Projects"
        title="Project-led learning across products, tools, and systems"
        description="A portfolio of products spanning study tracking, daily productivity, food delivery, PDF processing, translation, and speech-to-text subtitle generation."
      />
      <SectionShell eyebrow="All projects" title="A practical project spectrum" intro="These builds reflect full stack product work, database-connected systems, and problem-solving tools built with Python and Java.">
        <div className="project-grid project-grid--full">
          {projects.map((project) => (
            <LiquidGlass key={project.title} variant="card" className={`project-card accent-${project.accent}`} widthHint={340} heightHint={410} blur={10}>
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
                <Link href={project.link} target={project.link.startsWith('http') ? '_blank' : undefined} className="text-link">
                  Open project reference
                </Link>
              </div>
            </LiquidGlass>
          ))}
        </div>
      </SectionShell>
    </main>
  );
}
