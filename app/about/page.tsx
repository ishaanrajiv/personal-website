import React from 'react';
import type { Metadata } from 'next';

import Navigation from '@/components/Navigation';
import ContentErrorBoundary from '@/components/ContentErrorBoundary';
import SiteFooter from '@/components/SiteFooter';
import { Container, DotList, PageHeader, Section } from '@/components/SiteUI';
import { getCVData, getSiteConfig } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About - Ishaan Rajiv',
  description: 'Ishaan Rajiv: a decade in product analytics at DB Digital, Hike, Roposo and Flipkart, and the software built outside work.',
};

export default function AboutPage(): React.JSX.Element {
  const { site } = getSiteConfig();
  const { cv } = getCVData();

  return (
    <>
      <Navigation />

      <ContentErrorBoundary>
        <main>
          <Container>
            <PageHeader title="About">
              <div className="space-y-5">
                {site.about.paragraphs.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? 'lede' : 'body-copy'}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </PageHeader>

            <Section id="experience" title="Experience">
              <ol className="-mt-5">
                {cv.experience.map((experience, index) => (
                  <li
                    key={`${experience.company}-${experience.period}`}
                    className="grid gap-x-8 gap-y-1 border-b rule py-5 last:border-b-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_14rem]"
                  >
                    <div>
                      <h3 className="font-semibold">{experience.title}</h3>
                      <p className="text-callout text-muted">{experience.company}</p>
                      {index === 0 ? <p className="body-copy mt-2 text-callout">{experience.description}</p> : null}
                    </div>
                    <div className="meta sm:pt-1 sm:text-right">
                      <p className="tabular-nums">{experience.period}</p>
                      {index === 0 ? <p>{experience.location}</p> : null}
                    </div>
                  </li>
                ))}
              </ol>
            </Section>

            <Section id="education" title="Education">
              <ul className="-mt-5">
                {cv.education.map((education) => (
                  <li
                    key={`${education.institution}-${education.year}`}
                    className="grid gap-x-8 gap-y-1 border-b rule py-5 last:border-b-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_14rem]"
                  >
                    <div>
                      <h3 className="font-semibold">{education.degree}</h3>
                      <p className="text-callout text-muted">{education.institution}</p>
                    </div>
                    <p className="meta sm:pt-1 sm:text-right">Class of {education.year}</p>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="skills" title="Skills">
              <div className="-mt-5">
                {cv.technical_skills.map((group) => (
                  <div
                    key={group.category}
                    className="grid gap-x-8 gap-y-1 border-b rule py-5 last:border-b-0 last:pb-0 sm:grid-cols-[9rem_minmax(0,1fr)]"
                  >
                    <h3 className="font-semibold">{group.category}</h3>
                    <DotList items={group.skills} />
                  </div>
                ))}
              </div>
            </Section>
          </Container>
        </main>
      </ContentErrorBoundary>

      <SiteFooter />
    </>
  );
}
