import React from 'react';
import Link from 'next/link';

import Navigation from '@/components/Navigation';
import ContentErrorBoundary from '@/components/ContentErrorBoundary';
import SiteFooter from '@/components/SiteFooter';
import { Mark } from '@/components/Brand';
import {
  Container,
  ProjectFeature,
  ProjectFeatureWide,
  ProjectLine,
  Section,
  externalLinkProps,
  hasImages,
  isLandscape,
} from '@/components/SiteUI';
import { EmailIcon, GitHubIcon, LinkedInIcon } from '@/components/icons';
import { getCVData, getProjectsData, getSiteConfig } from '@/lib/content';

export default function Home(): React.JSX.Element {
  const { site } = getSiteConfig();
  const { cv } = getCVData();
  const { projects } = getProjectsData();

  const shown = [...projects.featured, ...projects.open_source.filter((project) => project.home), ...projects.wip];
  const pictured = shown.filter(hasImages);

  const socials = [
    { label: 'GitHub', href: site.contact.github, icon: GitHubIcon },
    { label: 'LinkedIn', href: site.contact.linkedin, icon: LinkedInIcon },
    { label: 'Email', href: `mailto:${site.contact.email}`, icon: EmailIcon },
  ];

  return (
    <>
      <Navigation />

      <ContentErrorBoundary>
        <main>
          <Container>
            {/* Hero */}
            <section
              id="top"
              className="grid gap-x-12 gap-y-8 pt-12 sm:pt-20 md:grid-cols-[minmax(0,1fr)_auto] md:items-center lg:pt-24"
            >
              <Mark className="-ml-1 h-16 w-16 md:order-last md:ml-0 md:h-44 md:w-44 lg:mr-8 lg:h-64 lg:w-64" />

              <div>
                {/* The name is the wordmark, so it has the weight and tracking of the one in the nav. */}
                <h1 className="text-[3.25rem] leading-[1.02] font-medium tracking-[-0.025em] sm:text-[4.5rem] lg:text-[5.5rem]">
                  {site.name}
                </h1>
                <p className="mt-3 text-muted sm:text-title-3">Analytics lead · builder</p>
                {site.hero.subtitle ? <p className="lede mt-6">{site.hero.subtitle}</p> : null}

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/projects" className="button-primary">
                    See my projects
                  </Link>
                  <Link href="/about" className="button-quiet">
                    About me
                  </Link>
                </div>

                <ul className="mt-5 flex flex-wrap items-center gap-x-5 text-subheadline">
                  {socials.map(({ label, href, icon: Icon }) => (
                    <li key={label}>
                      <a href={href} {...externalLinkProps(href)} className="quiet-link">
                        <Icon className="h-4 w-4" />
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* The pictures need the whole width, so this heading sits above rather than beside. */}
            <section id="projects" className="mt-14 border-t rule pt-8 sm:mt-20">
              <h2 className="heading">Projects</h2>

              <ul className="mt-6 grid gap-x-8 gap-y-12 sm:grid-cols-3">
                {pictured
                  .filter((project) => !isLandscape(project))
                  .map((project) => (
                    <ProjectFeature key={project.name} project={project} />
                  ))}
              </ul>

              <ul className="mt-12 grid gap-y-12">
                {pictured.filter(isLandscape).map((project) => (
                  <ProjectFeatureWide key={project.name} project={project} />
                ))}
              </ul>

              <ul className="mt-12 border-t rule">
                {shown
                  .filter((project) => !hasImages(project))
                  .map((project) => (
                    <ProjectLine key={project.name} project={project} />
                  ))}
                <li className="rise grid gap-x-10 gap-y-1 border-b rule py-4 last:border-b-0 last:pb-0 md:grid-cols-[15rem_minmax(0,1fr)_7rem]">
                  <p className="font-semibold">And more</p>
                  <p className="text-callout leading-normal md:pt-0.5">
                    Screenshots and details for these, plus more libraries, tools and small web things.
                  </p>
                  <div className="flex items-start text-subheadline md:justify-end">
                    <Link href="/projects" className="text-link">
                      All projects
                    </Link>
                  </div>
                </li>
              </ul>
            </section>

            <Section id="about" title="About">
              <div className="space-y-4">
                {site.about.short.map((paragraph, index) => (
                  <p key={index} className="body-copy">
                    {paragraph}
                  </p>
                ))}
              </div>

              <ol className="mt-8 border-t rule">
                {cv.experience.map((experience) => (
                  <li
                    key={`${experience.company}-${experience.period}`}
                    className="grid gap-x-8 border-b rule py-2.5 text-callout sm:grid-cols-[8rem_minmax(0,1fr)_11rem]"
                  >
                    <span className="font-semibold">{experience.company.replace(/ \(.*\)$/, '')}</span>
                    <span>{experience.title}</span>
                    <span className="text-muted tabular-nums sm:text-right">{experience.period}</span>
                  </li>
                ))}
              </ol>

              <Link href="/about" className="text-link mt-4 text-subheadline">
                More about me
              </Link>
            </Section>

            <Section title="Say hello.">
              <p className="body-copy">
                I&apos;m happy to talk about analytics, the apps, or anything you found here.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`mailto:${site.contact.email}`} className="button-primary">
                  Send an email
                </a>
                <Link href="/contact" className="button-quiet">
                  Other ways to reach me
                </Link>
              </div>
            </Section>
          </Container>
        </main>
      </ContentErrorBoundary>

      <SiteFooter />
    </>
  );
}
