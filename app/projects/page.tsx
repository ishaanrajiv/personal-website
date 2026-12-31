import Navigation from '@/components/Navigation';
import ContentErrorBoundary from '@/components/ContentErrorBoundary';
import SiteFooter from '@/components/SiteFooter';
import { Container, PageHeader, ProjectRow, Section } from '@/components/SiteUI';
import type { Project } from '@/lib/content';
import { getProjectsData } from '@/lib/content';

function ProjectGroup({ title, projects }: { title: string; projects: Project[] }) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <Section title={title}>
      {projects.map((project) => (
        <ProjectRow key={project.name} project={project} />
      ))}
    </Section>
  );
}

export default function ProjectsPage() {
  const { projects } = getProjectsData();

  return (
    <>
      <Navigation />

      <ContentErrorBoundary>
        <main>
          <Container>
            <PageHeader title="Projects">
              <p className="lede">
                Apps for iPhone and Mac, and the servers, libraries and tools around them. Each one says how far it has
                got: open source, on the App Store, in beta, or still in progress.
              </p>
            </PageHeader>

            <ProjectGroup title="Apps" projects={projects.featured} />
            <ProjectGroup title="WIP" projects={projects.wip} />
            <ProjectGroup title="Libraries and tools" projects={projects.open_source} />
            <ProjectGroup title="On the web" projects={projects.web} />
          </Container>
        </main>
      </ContentErrorBoundary>

      <SiteFooter />
    </>
  );
}
