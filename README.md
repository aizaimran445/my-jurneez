# MyJurneez

The MyJurneez website: the owner site (short-stay management for apartment owners in Riyadh) and the guest booking app, as plain static files. No build step.

## Pages

| URL | File |
| --- | --- |
| `/` | `index.html` (home) |
| `/about` | `about.html` |
| `/services/expert-advisory` | `services-expert-advisory.html` |
| `/services/rental-management` | `services-rental-management.html` |
| `/services/booking-platform` | `services-booking-platform.html` |
| `/contact` | `contact.html` |
| `/sales` | `sales.html` (Talk to sales form) |
| `/guest-support` | `guest-support.html` (Guest enquiries form) |
| `/privacy`, `/terms`, `/cookies` | legal pages (`/accessibility` redirects home) |
| `/support/faq` | `support-faq.html` |
| `/support/contact` | `support-contact.html` (redirects to `/sales`) |
| `/book` | `book.html` (guest booking app, self-contained) |

The clean URLs come from `vercel.json` (`cleanUrls` plus two rewrites for `/services/*` and `/support/*`). Another static host needs the same rules.

## Shared files

- `ds.css`, `inner.css`, `home.css`, `home2.css`, `motion.css`, `modes.css`: styles. `review.css`, `v2.css`, `v3.css`: the redesign (rounds 1 to 3); `v3.css` is loaded last. `forms.css`: the sales and guest forms.
- `site.js`: header, footer, menus, language and theme switch, section tones, scroll reveals. `v2.js`, `v3.js`: section motion, tabs, autoplay. `forms.js`: form checks.
- `ar.js`, `ar-review.js`: Arabic text (English string → Arabic).
- `assets/`: logos and the WhatsApp QR code. Apartment photos are loaded from Pexels.

## Before launch

- The booking app shows stock photos for the apartments that have no photos yet (see the `DEMO ONLY` block in `book.html`). Replace them with each apartment's real photos.
- Social links in the footer are placeholders.
- The Arabic text needs a review by a native speaker.

## Working on it

Pull before you edit. Pushing to `main` deploys the live site.

## Media and fonts (round 3)

Every photo, the hero video and the fonts are now stored in the repo instead of being loaded from Pexels, Unsplash and Google Fonts:

- `assets/media/`: all photos and the three sizes of the hero video
- `assets/fonts/`: DM Sans and Almarai (`fonts.css` plus .woff2 files)

`book.html` is unchanged and still loads its own images from the web.
