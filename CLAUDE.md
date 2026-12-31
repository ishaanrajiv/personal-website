# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## ⚠️ IMPORTANT: Public Repository

This is a PUBLIC open source repository. When making any changes or suggestions:
- **NEVER** add, suggest, or reference any sensitive information (API keys, secrets, passwords, tokens)
- **NEVER** include private file paths, system information, or personal details beyond what's already public
- **AVOID** adding any configuration that could expose sensitive data
- **ALWAYS** follow security best practices for public repositories

The repository uses dual licensing:
- Code: MIT License (freely usable)
- Content: Creative Commons Attribution 4.0 (requires attribution)

## Project Overview

This is a Next.js 15 personal website built with:
- React 19
- TypeScript 5
- Tailwind CSS 4
- App Router (Next.js 13+ app directory structure)

The project uses Turbopack for development builds. Its design follows the shared design language also used by the Lyrate site (lyrate.ishaanrajiv.com): content straight on a near-white or near-black page between hairlines, label-colour text in Geist, one navy or cream "lit" button, a Sky accent and the "ir" mark. The language is public at github.com/ishaanrajiv/design; the site follows its version 2027-01-01.

## Development Commands

- **Start development server**: `npm run dev` (uses Turbopack for faster builds)
- **Build for production**: `npm run build`
- **Start production server**: `npm start`
- **Lint code**: `npm run lint` (ESLint with Next.js rules)

## Architecture

The project follows Next.js App Router conventions:
- `/app/` - Contains all routes, layouts, and page components
- `/app/layout.tsx` - Root layout with font loading and metadata
- `/app/page.tsx` - Home page: hero with the mark, the projects led by their screenshots, a short about with the experience list
- `/app/about/page.tsx` - Background, experience, education and skills
- `/app/not-found.tsx` - The 404 page
- `/app/globals.css` - Global styles with Tailwind directives
- `/app/icon.svg`, `/app/apple-icon.tsx`, `/app/opengraph-image.tsx` - Favicon (switches with the system appearance), generated touch icon and share image, all showing the "ir" mark
- `/lib/mark.ts` - The mark's geometry, shared by `components/Brand.tsx` (`Mark`, `Wordmark`) and the generated images (`lib/brand-image.tsx`)
- `/components/` - Reusable React components (Navigation, SiteUI, SiteFooter, Brand, ErrorBoundary, etc.)
- `/public/` - Static assets (SVG icons)

### Content Management System

The site uses a YAML-based content management system:
- `/content/` - Contains YAML files for all site content
- `/content/site.yaml` - Site configuration, hero, about and contact info
- `/content/cv.yaml` - CV/resume data
- `/content/projects.yaml` - Projects in four groups (`featured`, `wip`, `open_source`, `web`). `release` (`open_source`, `app_store`, `testflight`, `wip`) is shown after the type, `home: true` puts an `open_source` project on the homepage, a one-line `summary` for the homepage, and a `note` when it has no links (screenshots go in `images.gallery`, with an optional `images.hero` shown first; the homepage shows the first two phone screens or the first window, and lists projects without pictures as rows; set `images.aspect: "landscape"` for desktop window captures, which then show unframed at a fixed width instead of as cropped phone screens)
- `/lib/content.ts` - Content loading utilities with functions like `getSiteConfig()`, `getCVData()`, `getProjectsData()`

The content system uses js-yaml for parsing and provides typed access to structured content data.

TypeScript configuration includes path mapping with `@/*` alias pointing to the root directory.

## Styling

Uses Tailwind CSS 4 with PostCSS configuration. Every value in `app/globals.css` comes from the design language; add one there before inventing one here.

**Colour.** Tokens sit in `:root` and `.dark` and reach Tailwind through `@theme inline` (`bg-paper`, `text-muted`, `border-line`…). Each has one job:
- `paper` is the page and carries nearly everything; `line` is the hairline between rows and sections
- `raised` with `--lift` is for a button that isn't the next action. In light mode the lift draws its edge, so add no border. `field` is the soft fill behind a picture or code
- `ink` is text and `muted` is secondary text (both pass 4.5:1; don't fade text with an opacity instead)
- `lit` with `on-lit` (navy / cream) fills only the next action and the mark. Never a text colour, and never a selection
- `press` marks the current page in the navigation, with a semibold label; `hover` is the lighter step
- `accent` (Sky) is for links, focus rings and selection
- If the mark or accent changes, update `app/icon.svg`, `lib/mark.ts`, `lib/brand-image.tsx` and the mark variables in `globals.css` together

**Shape and layout.** Content sits on the page under a heading and a hairline, not in cards. Corners are 8px on controls (`rounded-control`) and 12px on images and groups (`rounded-group`); no capsules or filled chips. Short lists are a run of text (`DotList`). `PageHeader` and `Section` put headings in a left column from `lg:` up.

**Sizes.** Text is by purpose: body 17, opening text 20 (18 on a phone), section headings 22, page titles 40 (32), secondary lines 14. Running text is at most 680px wide (`max-w-text`). Control heights (`--button`, `--control`, `--target`) follow the pointer, not the width: 28 to 36 with a mouse, 44 by touch.

**Classes** in `globals.css`: `title`, `heading`, `lede`, `body-copy`, `meta`, `button-primary`, `button-quiet`, `icon-button`, `text-link`, `quiet-link`, `rule`, `dot-list`, `shot`, `shot-strip`, `shot-window`.

**Themes and motion.** `next-themes` sets a `.dark` class on `<html>`; the default follows the system and `components/ThemeToggle.tsx` switches it. `.rise` settles sections in on scroll where scroll-driven animations are supported, and does nothing under Reduce Motion.

**Type.** Everything is Geist, one variable file (`app/fonts/Geist-Variable.woff2`, SIL OFL, licence beside it) loaded with `next/font/local` as `--font-geist`. `Geist-Medium.ttf` is only for the share image, whose renderer can't read woff2.
