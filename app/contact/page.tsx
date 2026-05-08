import { PageIntro } from '@/components/ui/PageIntro';
import { ContactPanel } from '@/components/sections/ContactPanel';

export default function ContactPage() {
  return (
    <main className="page-main">
      <PageIntro
        eyebrow="Contact"
        title="Let’s discuss roles, projects, and opportunities"
        description="Samir is based in Nagpur, Maharashtra and open to remote, hybrid, on-site, internship, part-time, and project-based work."
      />
      <ContactPanel />
    </main>
  );
}
