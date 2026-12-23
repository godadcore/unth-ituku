# UNTH Ituku-Ozalla website concept

A multi-page website concept for the University of Nigeria Teaching Hospital, Ituku-Ozalla, Enugu.

Designed and built by Bodunde Emmanuel.

Public repository: [github.com/godadcore/unth-ituku](https://github.com/godadcore/unth-ituku)

![Cover](docs/01-cover.png)

## What was built

This is unofficial work. It is not the hospital's live website.

The concept turns the hospital site into a card-on-canvas layout in the crest green. Each page sits on a pale card, with the hospital green around it. The crest, the photographs published by UNTH, and the facts from the hospital pages stay in place.

The home page opens with the hospital line, Service to humanity, the glass cross, and the emergency call button. The glass cross stays whole. It breathes on a slow loop, then soft rings fade into the card. Hover brings those rings closer. Reduced motion stops the breath and hides the rings.

The same opening is shown on iPhone 17 with the full card on the screen: the crest, the headline, the glass cross, Specialist care, taught here, and Call 0703 132 2008. The phone menu opens over the page and leaves the page in view.

Pages cover the hospital story, administration, services, patients, education, news, the foundation, and contact. A missing address keeps the crest, a way home, and the hospital phone line.

Hospital settings, services, news, and schools can be edited in Sanity. The site reads that content when it builds. If Sanity is empty, the same published copy stays in the project.

The slides below are screenshots of this concept, placed in a MacBook Pro and an iPhone 17.

## Walkthrough

[![Walkthrough preview](docs/walkthrough.gif)](docs/walkthrough.mp4)

The full walkthrough is [docs/walkthrough.mp4](docs/walkthrough.mp4). The same file is on the site at `/media/walkthrough.mp4`.

## Before and after

[![Before and after preview](docs/before-after.gif)](docs/before-after.mp4)

The live hospital site, then this concept. The full comparison is [docs/before-after.mp4](docs/before-after.mp4), and it is also on the site at `/media/before-after.mp4`.

## Showcase

![Home](docs/01-cover.png)

The home page on a MacBook Pro. The opening card holds the crest, the headline, the glass cross, and the call button.

![The glass cross](docs/02-cross.png)

The glass cross stays whole and breathes. Soft rings fade into the card.

![iPhone 17](docs/03-mobile.png)

The full opening on iPhone 17. The whole card is on the screen, including the call button. The second phone shows the menu open.

![Services](docs/04-services.png)

Centres and services, department by department, with the hospital photographs.

![About](docs/05-about.png)

The About page follows the hospital listing: history, milestones, leadership, gallery, and contact.

![Contact](docs/06-contact.png)

The contact card. The service list opens on the card. The form opens an email. It does not book a clinic slot.

![Not found](docs/07-missing.png)

A missing page keeps the crest, the way home, and the hospital phone line.

![The kit](docs/08-kit.png)

Crest green, the hospital mark, Plus Jakarta Sans, and the call buttons. The phone shows the services page.

![All eight slides](docs/board.png)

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

## What changed from the live site

- The pages use one card layout and the crest green, so the hospital mark stays visible on every page
- The opening keeps the published welcome and the emergency number, with the glass cross as the centre of the card
- Service pages stay short and keep the photographs
- The visit guide uses published next steps only. It does not estimate a fee
- The contact form opens an email. It does not book a clinic slot
- The service list is a custom menu. When the footer is close, the list opens upward so the footer stays clear
- Side space stays at 20 pixels on a phone, 32 pixels on a tablet, and 48 pixels on a wide screen
- Videos pause when you leave the page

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

## Things to know

Emergency details on the concept match the hospital site: 0703 132 2008, open 24 hours. Clinic times are confirmed by the hospital.

The browser icon uses the hospital crest. The source crest is a small image, so the icon is soft when it is shown large.

Designed and built by Bodunde Emmanuel.
