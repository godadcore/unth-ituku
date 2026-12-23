# UNTH Ituku-Ozalla website concept

A multi-page website concept for the University of Nigeria Teaching Hospital, Ituku-Ozalla, Enugu.

Designed and built by Bodunde Emmanuel.

Public repository: [github.com/godadcore/unth-ituku](https://github.com/godadcore/unth-ituku)

![Cover](docs/01-cover.png)

## Walkthrough

[![Walkthrough preview](docs/walkthrough.gif)](docs/walkthrough.mp4)

The full walkthrough is [docs/walkthrough.mp4](docs/walkthrough.mp4). The same file is on the site at `/media/walkthrough.mp4`.

## Before and after

[![Before and after preview](docs/before-after.gif)](docs/before-after.mp4)

The live hospital site, then this concept. The full comparison is [docs/before-after.mp4](docs/before-after.mp4), and it is also on the site at `/media/before-after.mp4`.

## Showcase

![The glass cross stays whole and breathes](docs/02-cross.png)
![The same opening on a phone](docs/03-mobile.png)
![Services](docs/04-services.png)
![About](docs/05-about.png)
![Contact](docs/06-contact.png)
![Not found](docs/07-missing.png)
![The kit](docs/08-kit.png)
![All slides](docs/board.png)

## What was built

This is unofficial work. It is not the hospital's live website.

The layout is a card-on-canvas board in the hospital green. The navigation sits inside the opening card. The hospital crest, photographs published by UNTH, and facts from the hospital pages stay in place. The glass cross, heart, eye, and tooth are illustration assets made for this concept and coloured to the crest.

On the home page the glass cross stays whole. It breathes on a slow loop, then soft rings fade into the card. Hover brings those rings closer. Reduced motion stops the breath and hides the rings.

Hospital settings, services, news, and schools are stored in Sanity. The site reads that content when it builds. If Sanity is empty, the same published copy stays in the project.

## Pages

- Home, with the welcome address, the hospital story videos, the photograph rail, the visit guide, and the contact card
- About, following the hospital listing: history, milestones, gallery, and contact
- Administration
- Services, with a page for each featured service
- Patients
- Education and training
- News and events
- UNTH Foundation
- Contact
- A not-found page
- Studio, at `/studio`, for editing the Sanity content

## Run locally

```bash
npm install
npm run dev -- -H 127.0.0.1 -p 4317
```

Open `http://127.0.0.1:4317`.

The Sanity project id and dataset are in `.env.example`. A write token is only needed to seed content again:

```bash
npx tsx scripts/seed-sanity.ts
```

## How it works

The site is a Next.js app. Pages share one header, one footer, and the hospital green. Service pages stay short and keep the photographs. The visit guide uses published next steps only. It does not estimate a fee.

The contact form opens an email. It does not book a clinic slot. The service list is a custom menu. When the footer is close, the list opens upward so the footer stays clear.

Videos pause when you leave the page.

## Things to know

Emergency details on the concept match the hospital site: 0703 132 2008, open 24 hours. Clinic times are confirmed by the hospital.

The browser icon uses the hospital crest. The source crest is a small image, so the icon is soft when it is shown large.

Designed and built by Bodunde Emmanuel.
