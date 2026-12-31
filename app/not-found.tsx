import Navigation from '@/components/Navigation';
import SiteFooter from '@/components/SiteFooter';
import { Container, PageHeader } from '@/components/SiteUI';

export default function NotFound() {
  return (
    <>
      <Navigation />

      <main>
        <Container>
          <PageHeader title="404">
            <p className="lede">This page could not be found.</p>
          </PageHeader>
        </Container>
      </main>

      <SiteFooter />
    </>
  );
}
