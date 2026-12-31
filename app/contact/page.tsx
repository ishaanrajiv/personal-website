import Navigation from '@/components/Navigation';
import ContentErrorBoundary from '@/components/ContentErrorBoundary';
import SiteFooter from '@/components/SiteFooter';
import { ContactRow, Container, PageHeader } from '@/components/SiteUI';
import { EmailIcon, GitHubIcon, LinkedInIcon } from '@/components/icons';
import { getSiteConfig } from '@/lib/content';

export default function ContactPage() {
  const { site } = getSiteConfig();

  return (
    <>
      <Navigation />

      <ContentErrorBoundary>
        <main>
          <Container>
            <PageHeader title="Contact">
              <p className="lede">
                Feel free to reach out if you&apos;d like to connect, collaborate, or just have a conversation about
                analytics, development, or emerging technologies.
              </p>

              <ul className="mt-8 border-t rule">
                <ContactRow
                  label="Email"
                  value={site.contact.email}
                  href={`mailto:${site.contact.email}`}
                  icon={<EmailIcon className="h-5 w-5" />}
                />
                <ContactRow
                  label="LinkedIn"
                  value={site.contact.linkedin.replace('https://in.linkedin.com/in/', 'linkedin.com/in/')}
                  href={site.contact.linkedin}
                  icon={<LinkedInIcon className="h-5 w-5" />}
                />
                <ContactRow
                  label="GitHub"
                  value={site.contact.github.replace('https://github.com/', 'github.com/')}
                  href={site.contact.github}
                  icon={<GitHubIcon className="h-5 w-5" />}
                />
              </ul>
            </PageHeader>
          </Container>
        </main>
      </ContentErrorBoundary>

      <SiteFooter />
    </>
  );
}
