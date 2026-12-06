# Content guide

How to update the website without touching layouts or code.

## Changing contact details

Edit `src/data/business.ts`. The phone number, email, WhatsApp link and location update everywhere:
header, footer, contact page and structured data.

- Social links appear only after you fill in a URL.
- `mapsUrl` adds a "Get directions" link on the contact page once filled.
- `streetAddress` and `postalCode` go into structured data only once filled.

## Adding a project

1. Put the images in `src/assets/projects/<project-slug>/`. Use the original, highest-quality files
   (JPEG or PNG, at least 2000 px on the long side). The site creates the smaller versions.
2. Create `src/content/projects/<project-slug>.md`. The file name becomes the address:
   `contemporary-courtyard-residence.md` → `/projects/contemporary-courtyard-residence/`.
3. Copy this template:

```md
---
title: Contemporary courtyard residence
summary: One or two sentences describing what the images actually show.
categories: [residential, contemporary]   # residential, contemporary, traditional-kerala, interiors, visualisations, commercial
presentation: visualisation              # visualisation, built, interior, under-construction
cover: ../../assets/projects/contemporary-courtyard-residence/front.jpg
coverAlt: Two-storey house with a sloped tiled roof and a shaded front verandah, 3D render
featured: true      # show on the homepage
homeHero: false     # true on ONE project only: its cover becomes the homepage hero
order: 10           # lower numbers appear first
gallery:
  - src: ../../assets/projects/contemporary-courtyard-residence/side.jpg
    alt: Side view showing the car porch and first-floor balcony
    kind: render    # render, photograph, interior, construction
# Only add these when the client has confirmed them:
# location: Ezhupunna, Kochi
# year: 2025
---

A short paragraph about the visible design features: roof form, materials, openings, verandahs.
```

Rules for project content:

- `presentation` and each image's `kind` must be accurate. A 3D render is never labelled as a completed building.
- Do not add a location, year, area, budget or client name unless the client has confirmed it.
- Different views of the same building belong in one project's gallery, not separate projects.
- Write alt text that describes what is in the image. Mention when it is a render.
- Add `draft: true` to hide a project from the live site while you work on it.

Categories with no projects are hidden from the filter automatically.

## Editing a service page

Each service is a Markdown file in `src/content/services/`. The top section holds the summary,
benefits, "what this may include" list, FAQs and related services. The paragraphs below it are the main text.

Keep the safeguards in place: no guaranteed permit or loan approvals, and no implied government affiliation.

## Adding team members

Fill in `src/data/team.ts`. The team section on the About page appears automatically once there is at
least one entry. Only use details the person has supplied or approved.

## Replacing the wordmark with the logo

Put the approved logo SVG in `src/assets/` and update `src/components/common/Wordmark.astro`.
Replace `public/og-default.png` (1200 × 630) with an approved image for social sharing.
