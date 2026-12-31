import Image from 'next/image';
import React from 'react';

import { ArrowOutIcon } from '@/components/icons';
import { RELEASE_LABELS } from '@/lib/content';
import type { Project } from '@/lib/content';

interface PageHeaderProps {
  title: string;
  children?: React.ReactNode;
}

interface SectionProps {
  title: string;
  children: React.ReactNode;
  id?: string;
}

interface ProjectProps {
  project: Project;
}

interface ContactRowProps {
  label: string;
  value: string;
  href: string;
  icon?: React.ReactNode;
}

/** Headings in a left column and content on the right, on every page wide enough for both. */
const RAIL = 'grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-x-12';

export function externalLinkProps(href: string) {
  return href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

function getProjectLinks(project: Project): Array<{ label: string; href: string }> {
  const entries = [
    { label: 'GitHub', href: project.links.github || '' },
    { label: 'TestFlight', href: project.links.testflight || '' },
    { label: 'App Store', href: project.links.app_store || '' },
    { label: 'Demo', href: project.links.demo || '' },
    { label: 'Website', href: project.links.website || '' },
  ];

  return entries.filter((entry) => entry.href.trim().length > 0);
}

/** The hero picture first, where a project names one. */
function getProjectImages(project: Project): string[] {
  const { hero, gallery = [] } = project.images ?? {};

  return hero ? [hero, ...gallery] : gallery;
}

export function isLandscape(project: Project): boolean {
  return project.images?.aspect === 'landscape';
}

export function hasImages(project: Project): boolean {
  return getProjectImages(project).length > 0;
}

/** Page width container used by every section. */
export function Container({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto max-w-page px-4 sm:px-6 ${className}`}>{children}</div>;
}

/** The title at the top of an inner page, with its opening text beside it. */
export function PageHeader({ title, children }: PageHeaderProps): React.JSX.Element {
  return (
    <header className={`${RAIL} gap-y-5 pt-12 sm:pt-20 lg:items-baseline`}>
      <h1 className="title">{title}</h1>
      <div>{children}</div>
    </header>
  );
}

/** A section under a hairline, with its heading in the left column. */
export function Section({ title, children, id }: SectionProps): React.JSX.Element {
  return (
    <section id={id} className={`${RAIL} mt-14 gap-y-6 border-t rule pt-8 sm:mt-16`}>
      <h2 className="heading lg:sticky lg:top-22 lg:self-start">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

/** Short items as one quiet run of text. */
export function DotList({ items, label, className = '' }: { items: string[]; label?: string; className?: string }) {
  return (
    <ul className={`dot-list ${className}`} aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** A project's type and stage, then how far it has got out. */
function ProjectMeta({ project }: ProjectProps): React.JSX.Element {
  const status = project.status ? project.status.replaceAll('_', ' ') : null;

  return (
    <p className="meta">
      {project.type}
      {status ? ` · ${status}` : null}
      {project.release ? (
        <>
          {' · '}
          <span className="font-medium text-ink">{RELEASE_LABELS[project.release]}</span>
        </>
      ) : null}
    </p>
  );
}

function ProjectLinks({ project }: ProjectProps): React.JSX.Element[] {
  return getProjectLinks(project).map((link) => (
    <a key={link.label} href={link.href} {...externalLinkProps(link.href)} className="text-link">
      {link.label}
      <ArrowOutIcon className="h-4 w-4" />
    </a>
  ));
}

/** Name, type, one line and links: the text of a project on the homepage. */
function ProjectSummary({ project }: ProjectProps): React.JSX.Element {
  return (
    <>
      <h3 className="text-title-3 leading-snug font-semibold tracking-[-0.02em]">{project.name}</h3>
      <ProjectMeta project={project} />
      <p className="mt-2 text-callout leading-normal">{project.summary}</p>
      <div className="mt-2 flex flex-wrap gap-x-5 text-subheadline">
        <ProjectLinks project={project} />
      </div>
    </>
  );
}

/** An app on the homepage, led by its first two phone screens. */
export function ProjectFeature({ project }: ProjectProps): React.JSX.Element {
  return (
    <li className="rise">
      <div className="mb-5 grid grid-cols-2 gap-3">
        {getProjectImages(project).slice(0, 2).map((image, index) => (
          <div key={image} className="shot">
            <Image
              src={image}
              alt={`${project.name} screenshot ${index + 1}`}
              width={660}
              height={1434}
              sizes="(min-width: 1152px) 11rem, (min-width: 640px) 16vw, 45vw"
            />
          </div>
        ))}
      </div>
      <ProjectSummary project={project} />
    </li>
  );
}

/** A desktop app on the homepage: its window, with the text beside it. */
export function ProjectFeatureWide({ project }: ProjectProps): React.JSX.Element {
  const image = getProjectImages(project)[0];

  return (
    <li className="rise grid items-center gap-x-10 gap-y-4 md:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
      {image ? (
        <Image
          src={image}
          alt={`${project.name} screenshot 1`}
          width={1624}
          height={971}
          sizes="(min-width: 1152px) 44rem, (min-width: 768px) 62vw, 92vw"
          className="shot-window"
        />
      ) : null}
      <div>
        <ProjectSummary project={project} />
      </div>
    </li>
  );
}

/** A project without pictures on the homepage: one row between hairlines. */
export function ProjectLine({ project }: ProjectProps): React.JSX.Element {
  const hasLinks = getProjectLinks(project).length > 0;

  return (
    <li className="rise grid gap-x-10 gap-y-1 border-b rule py-4 last:border-b-0 last:pb-0 md:grid-cols-[15rem_minmax(0,1fr)_7rem]">
      <div>
        <h3 className="font-semibold">{project.name}</h3>
        <ProjectMeta project={project} />
      </div>
      <p className="text-callout leading-normal md:pt-0.5">{project.summary}</p>
      <div className="flex items-start text-subheadline md:justify-end">
        {hasLinks ? <ProjectLinks project={project} /> : <span className="meta md:pt-1">Not released</span>}
      </div>
    </li>
  );
}

/** A project in full, for the projects page. */
export function ProjectRow({ project }: ProjectProps): React.JSX.Element {
  const images = getProjectImages(project);
  const landscape = isLandscape(project);

  return (
    <article className="rise border-b rule py-8 first:pt-0 last:border-b-0 last:pb-0 sm:py-10 sm:first:pt-0 sm:last:pb-0">
      <h3 className="text-[1.125rem] leading-snug font-semibold tracking-[-0.02em] lg:text-title-3">{project.name}</h3>
      <ProjectMeta project={project} />

      {images.length > 0 ? (
        <div
          className={`shot-strip mt-5 ${landscape ? 'shot-strip--landscape' : ''}`}
          // Windows are too wide to fit side by side, so a keyboard has to be able to scroll them.
          {...(landscape ? { tabIndex: 0, role: 'group', 'aria-label': `${project.name} screenshots` } : {})}
        >
          {images.map((image, index) => (
            <div key={image} className={landscape ? '' : 'shot'}>
              <Image
                src={image}
                alt={`${project.name} screenshot ${index + 1}`}
                width={landscape ? 1624 : 660}
                height={landscape ? 971 : 1434}
                sizes={landscape ? '(min-width: 764px) 42rem, 88vw' : '13rem'}
                className={landscape ? 'h-auto w-full' : ''}
              />
            </div>
          ))}
        </div>
      ) : null}

      <p className="body-copy mt-4">{project.description}</p>

      {project.features && project.features.length > 0 ? (
        <DotList items={project.features} label="Key features" className="mt-4 max-w-text text-subheadline leading-normal text-muted" />
      ) : null}

      <div className="mt-3 flex flex-wrap items-center gap-x-5 text-subheadline">
        <ProjectLinks project={project} />
        {project.note ? <p className="meta">{project.note}</p> : null}
        {project.technologies.length > 0 ? (
          <p className="text-footnote text-muted">{project.technologies.join(' · ')}</p>
        ) : null}
      </div>
    </article>
  );
}

export function ContactRow({ label, value, href, icon }: ContactRowProps): React.JSX.Element {
  return (
    <li className="flex flex-col border-b rule py-3 sm:flex-row sm:items-center sm:gap-8">
      <div className="flex w-36 shrink-0 items-center gap-3 text-muted">
        {icon}
        <span>{label}</span>
      </div>
      <a href={href} {...externalLinkProps(href)} className="text-link break-all">
        {value}
      </a>
    </li>
  );
}
