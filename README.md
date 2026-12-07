# Edgewood Art Village Independent Film Festival

**Status: WORK IN PROGRESS.** This is a test website for a new festival idea. Dates, venues, films, tickets, sponsors, and submissions are all still to be announced. Nothing on this site is final, and nothing here should be treated as an announcement.

## What this is

A proposed independent film festival for the Edgewood Art Village in Vero Beach, Florida. Edgewood was established in 1916 and sits between 14th and 20th avenues and 18th and 20th streets, west of downtown Vero Beach. It is being rezoned as a Cultural Arts Village. Sculptor Ross Power is leading that effort.

The festival is a **new, separate idea**. It is not the Vero Beach Film Festival, and this site does not copy that festival's dates, sponsors, films, or branding.

Domain: `edgewoodfilmfest.com`. Registered Dec 7, 2026 in Vercel, and owned. It is the production custom domain for this project in Vercel, Valid Configuration, live at https://edgewoodfilmfest.com/. The Vercel address https://edgewood-art-village-film-festival.vercel.app/ still works too.

## Stack

- Next.js 16, App Router, TypeScript
- Tailwind CSS 4 (CSS-first config in `app/globals.css`)
- No database, no CMS, no form that collects data. All content is local and static.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build and start

```bash
npm run build
npm run start
```

## Organizer info form

Ross and the organizers add festival details through the live Google Form, "Edgewood Art Village Independent Film Festival - Info for the Website", 64 items in 10 sections:

https://docs.google.com/forms/d/e/1FAIpQLSczHte5YjH8oHR9fqwozAmtVZ5MjurxMX0NqXf_xpFWpbeRFA/viewform

It is linked from the Get Involved and Contact pages as "Add festival info for the website". It is the organizer info form, not a filmmaker submission form. Keep all TBD fields on the site until Ross fills it in.

## Photos on the site

Two real stills from the WPTV report on the Vero Beach Art Village
(November 17, 2026), extracted at full resolution from the local copy of
the report in `~/workspace/rosspower-video/`:

- `public/ross-power-alley.jpg` (1280x720): Ross Power in an Edgewood
  alleyway, murals on both sides. Used on the home page.
- `public/lychee-tree.jpg` (1280x720): dance under the century-old lychee
  tree, Ross Power reading nearby. Used on the About page.

Both carry a caption crediting WPTV and the November 17, 2026 report date.
No stock photos, no invented images. Anything else on the site is text or
a drawn outline map, and is labeled as such.

## Deploy

Live: https://edgewoodfilmfest.com/ and https://edgewood-art-village-film-festival.vercel.app/
GitHub: https://github.com/web3vero/edgewood-art-village-film-festival
Vercel project: edgewood-art-village-film-festival, team Mike Foley's projects, git-connected to main. Pushes to main auto-redeploy. No custom domain changes without Mike's go-ahead.

## Pages

- `/` Home, festival vision, Edgewood, Ross Power
- `/about` About the Village
- `/call-for-films` Call for Films (categories TBD, submissions not open, no submission platform link)
- `/schedule` Schedule (TBD)
- `/venue` Venue and Visit Edgewood, with a simple area outline map
- `/get-involved` Get Involved, volunteer and sponsor (TBD)
- `/contact` Contact, via rosspower.com and verobeachartvillage.com only, no invented email

## Rules this site follows

- No invented facts. No festival dates, venue times, ticket prices, sponsors, judges, selected films, or submission deadlines anywhere. All of those are marked TBD, Coming Soon, or To Be Announced, with a Work in Progress banner on every page.
- No em dashes anywhere in site copy, code comments, or docs. Use commas, colons, periods, or parentheses.
- No lorem ipsum, no generic stock claims, no cookie-cutter hero. Copy uses real Edgewood specifics: the 1916 founding, the avenue and street bounds, the 11 alleyways, the named artists, and Under the Lychee Tree. Photos are real stills from the WPTV report, credited on the page, never stock.
- No secrets in the repo. No `.env` with real values.

## TODO, decisions Mike and Ross still need to make

- [ ] Festival dates and length (first edition)
- [ ] Venues inside Edgewood, and which spaces host which screenings
- [ ] Film categories and eligibility rules
- [ ] Submission route and platform, deadlines, and entry fees (if any)
- [ ] Judges and selection process
- [ ] Ticket prices, passes, and box office
- [ ] Sponsors and sponsorship levels
- [ ] Festival email address and contact route
- [x] Register the domain `edgewoodfilmfest.com` (done Dec 7, 2026, in Vercel)
- [ ] Photography and artwork for the site (two real WPTV stills added in Phase 2; more photos and artist artwork still needed, with credit, before launch)
- [x] Approve deployment to Vercel and a GitHub repo (done Dec 4, 2026)
- [ ] Decide whether search engines should index the test site (currently `noindex`)
