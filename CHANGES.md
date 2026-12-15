# MyJurneez owner website: review changes, 14 Dec 2026

Local copy of https://myjurneez.vercel.app with the 14 Dec review applied.

**Run it:** `powershell -ExecutionPolicy Bypass -File serve.ps1`, then open http://localhost:5173
(no Node or Python needed). `original/` is the untouched copy of the live site, for comparison.

# Second review, 15 Dec 2026

The direction: premium, established and rooted in Saudi Arabia, with high contrast and no pastel filler. Green is kept for "Talk to sales" only. Pill tags and boxed icons are gone. Text is shorter and there are more visuals.

## New and changed files
| File | What changed |
|---|---|
| `site/v2.css` | New, loaded last. Palette (ink, paper, sand, teal, aubergine, gold), an eight-point-star pattern, Najdi and Al Sadu bands, section tones, gold subheadings in place of eyebrows, aubergine secondary buttons, illustrations and their animation, steps, ecosystem, numbers, journey, testimonials, inner-page parts, contact page, form side panels, dark mode |
| `site/v2.js` | New. Plays the animations when seen. Also runs the steps tabs (with a review switcher for layouts A to D), the ecosystem tabs and the testimonial slider |
| `site/index.html` | Business development steps with new illustrations, rental ecosystem, booking platform with two links, numbers infographic, journey (Riyadh skyline, photos, timeline), "What our clients say" slider, closing CTA "Talk to sales" |
| `site/services/expert-advisory.html` | Rebuilt: arch hero, the four illustrated steps, a question grid with pictograms, "How we work" line, landing CTA |
| `site/services/rental-management.html` | Rebuilt: hero, the ecosystem, the stay timeline (including Shomoos), who stays, terms, landing CTA |
| `site/services/booking-platform.html` | New page explaining the platform. "Book a stay" goes to /book. The nav links here now, not to /book |
| `site/contact.html` | New headline and lead, icons without boxes, owner and guest cards with photos |
| `site/sales.html` | Handshake photo, short "Let's sit down together" panel, "Submit" button, smaller privacy text |
| `site/guest-support.html` | Its own identity (aubergine, Riyadh at night). Topic field removed. Field label is "Let us know how we can help you". Urgent-help line kept |
| `site/forms.css`, `site/forms.js` | Fixed the broken "Choose one" select: its placeholder class `ph` clashed with the phone mock-up class in modes.css. Renamed to `is-ph` |
| `site/site.js` | Footer columns: Direct links / About us (FAQ) / Contact us (Talk to sales, Guest support). Tagline removed. Buttons no longer appear on scroll |
| `site/ar-review.js` | Arabic for all new text (draft) |

## Steps layout
On the home page, a switcher at the bottom left shows the four steps layouts: A Tabs, B Panels, C Rows, D Grid. You can also use `?steps=a`, `b`, `c` or `d`. Decided 15 Dec: C Rows. The home page is fixed to C (`data-fixed`) and the switcher no longer shows.

## Still to confirm
- Client photos are stock placeholders until real client photos are supplied.
- Footer item 32 was read as: "About us" becomes a heading link, with FAQ listed under it.
- The rental page still says cleaning stays with the owner for now, while the home "We run" step shows cleaning. Which is true today?
- Office address, the 2,900+ nights estimate, the platform list and the legal drafts are carried over from the first review.
- The About page shows blank until the first scroll in the preview pane. This happened before this round too.

## Where things live
| File | What changed |
|---|---|
| `site/review.css` | New. Global rules (buttons, focus, fonts, nav, dropdowns, no fake containers, purple/gold accents, Najdi + Al Sadu bands) and the new home sections |
| `site/forms.css`, `site/forms.js` | New. Contact, sales, guest support and legal pages; rounded dropdown, confirm dialog, thank-you screen |
| `site/site.js` | Nav, footer, contact corner icon; sales side panel and sticky button removed |
| `site/index.html` | Home sections reworked |
| `site/contact.html`, `sales.html`, `guest-support.html` | New pages (the old `/support/contact` now redirects to `/sales`) |
| `site/privacy.html`, `terms.html`, `cookies.html`, `accessibility.html` | New legal pages, marked as drafts |
| `site/ar-review.js` | Arabic for all new text (draft, like `ar.js`) |
| `tools/grid8.ps1` | Snapped 383 padding/margin/gap values to the 8-point grid |

## Review items
**Global:** button hover = darker tone, no glow · primary buttons have a slight shadow · focus sweep and double border removed · secondary hover fills in · tertiary has no container in any state · 8-point spacing · DM Sans for headings, buttons and labels, Almarai for body, all Almarai in Arabic · purple and gold accents · header on every page · fake containers removed · rounded dropdowns · "Owner portal" replaced with "dashboard" · headings checked for we/you.

**Nav:** Our services (click to open) → Business development, Rental management, Booking platform, each opening in a new tab · About us, dark mode, Arabic, Book a stay · selected dropdown item now has dark text and a purple bar · contact icon in the corner opens the contact page in a new tab.

**Home:** eyebrow + new heading; CTA now "Explore business development" · study card reads AI insights → Action items, with the three new actions · plan checklist: Pricing, Brand guidelines, Interior design, Guest experience · new "We run" and "We market" copy · devices replaced by platform tiles; the listing ticket kept · the 4-step scroll now has a labelled step bar with progress, and the old step leaves fully before the next arrives (no in-between frame) · phones replaced by the ecosystem breakdown (Dashboard, Operations, Notifications, 24/7 guest care), each animated · numbers without boxes, with infographics and clear labels · journey reworked with Najdi crenellations, Al Sadu weave, the Riyadh skyline and Arabic names · closing CTA says "property".

**Footer:** same labels as everywhere else · Support: Talk to our sales team, FAQ (owners only), Contact us · legal links · phone, email, office · copyright and socials as secondary · sticky sales button removed.

**Intro:** plays on the first visit only.

**Sales form:** +966 by default with a country dropdown · name, email, district kept · left panel now "See what's possible" (no process steps) · required "How can we help? What would you like to discuss?" · privacy acknowledgement · "Are you sure you want to submit?" · thank-you screen, then back to the homepage.

## To confirm before launch
- **Office street address**: not in the handover; the site shows "Riyadh, Saudi Arabia".
- **Nights booked "2,900+"**: estimated from the site's own figures (12 listings × 68% × 12 months). Replace with the real count.
- **Five booking sites**: the FAQ names Airbnb, Booking.com, Gathern, Agoda and MyJurneez.com; the company overview names only three.
- **Cleaning**: "We run ... cleaning" (new copy, as requested) conflicts with the FAQ answer that cleaning is not included yet.
- **Legal pages**: drafts for legal review. Arabic body text on them stays English until approved.
- **Focus state**: removed as asked; keyboard focus now shows the hover tone. Worth an accessibility check.
- Forms are not connected to a backend yet (same as the live site).
- `/book` (the guest booking app) was not changed.


## Round 3 (15 Dec 2026)

**How to review the versions.** A small "Review" panel sits bottom-left on the home page. It switches between versions of three sections. You can also add these to the address: `?steps=d|e|a|f`, `?eco=a|b|c`, `?numbers=a|b|c`. Remove the panel (v3.js, `x-pick`) once you have picked.

- Steps: d Grid (2x2), e Story (sticky index), a Tabs (autoplay), f Rail (scroll-driven).
- Ecosystem: a List + laptop and phone, b Tabs, c Cards around the phone. Rows show a chevron and autoplay.
- Numbers: a Arches, b Night skyline (each lit window is 50 nights), c Weave (diamond grid).

**Whole site**
- Everything is scaled down to fit a desktop view; the wrap is 1280px max and headings are smaller.
- The pattern is more visible. A Riyadh skyline (`assets/sky-riyadh.svg`) and a generated heritage skyline (`assets/sky-heritage.svg`) appear on every page, along with the sadu band, stars and moon.
- Scroll-linked motion (CSS `animation-timeline`) has no on/off transition states. It is off under reduced motion.
- Header: "Book a stay" is now "Contact us" (goes to /contact).
- Footer:
  - Direct links stay.
  - About us and FAQ are headings.
  - "Client support" holds Talk to sales.
  - "Guest support" holds Book a stay and Guest enquiries.

**Home**
- Plan, Run and Market have new copy and detailed illustrations:
  - Plan: business umbrella.
  - Run: operations calendar, tasks, smart lock, Shomoos, inspection.
  - Market: brand, photo shoot, social, five booking sites, top result, daily pricing.
- Booking section: "Learn about our platform" is now the main button and Book a stay is secondary.
- "Results our clients can count on."
- Removed:
  - the journey sub, lead and stop texts
  - the "Our clients" sub and the Trusted by row.
- Testimonials autoplay every 7s and have pause/play; the arrows stay.

**Service pages** (why, what, how, CTA). Business development now covers strategy, brand, marketing and setup. Rental management has a 24-hour clock. Booking platform has a commission vs direct receipt.

**About.** The page is rebuilt:
- night hero
- why we started
- mission and vision arches
- Our leadership
- clients
- a journey thread that draws as you scroll.

**Contact, sales, guest**
- Contact:
  - a night hero with two arched doors (arrow headings, one-liners)
  - direct details below.
- Sales and guest:
  - a night background
  - a cream form card
  - less text.
- Submit hover now goes to a darker shade and adds a lift and a gold ring.
- The guest page is renamed **Guest enquiries**.

**Placeholders to replace before launch**
- Leadership names, roles and photos are placeholders (stock photos).
- Stock photos (Pexels) on contact, sales and guest: the people's nationality cannot be verified. Swap them for your own shoot if it matters.
- Arabic for the new text is a draft (in ar-review.js); a native speaker should check it.
- The figures come from the existing site: 68%, 2,900+, SAR 1.2M, 10,019 AirDNA, 2 clients, 12 listings.
## Round 4: QA, accessibility and visibility (15 Dec 2026)

- Photos, the hero video and the fonts are stored in the site (`assets/media`, `assets/fonts`), so nothing loads from Pexels, Unsplash or Google Fonts any more.
- The eight-point lattice pattern is about 25% more transparent on every section, so the text above it reads more easily.
- Contrast fixes (all now meet WCAG AA in light and dark mode):
  - Menu: the current page ("Our services", "About us") was dark green on black in dark mode. It is now light teal.
  - "Book a stay" on the booking-platform closing banner was purple on dark green. It is now gold.
  - Guest enquiries Submit button in dark mode: dark text on lavender (it was white). Its hover gets lighter instead of darker.
  - Form hints ("All fields are required") and the "Choose one" placeholder are lighter in dark mode.
  - The gold star on About keeps dark text in dark mode.
  - The testimonial slider's arrow buttons use dark text on hover in dark mode.
- The hidden native dropdown on the sales form is labelled for screen readers.
- Splash screen: plays on the first visit only (stored in `mj-intro-seen`), and the floating contact button is hidden while it plays.
- QA run: all 13 pages in light and dark at 1280px, and at 375px; no contrast failures, no missing labels or alt text, no duplicate IDs, one H1 per page, no horizontal overflow, every internal link works, no console errors.