# MyJurneez

The MyJurneez website: the owner site (short-stay management for apartment owners in Riyadh) and the guest booking app, as plain static files. No build step.

## Pages

| URL | File |
| --- | --- |
| `/` | `index.html` (home) |
| `/about` | `about.html` |
| `/services/expert-advisory` | `services-expert-advisory.html` |
| `/services/rental-management` | `services-rental-management.html` |
| `/support/faq` | `support-faq.html` |
| `/support/contact` | `support-contact.html` |
| `/book` | `book.html` (guest booking app, self-contained) |

The clean URLs come from `vercel.json` (`cleanUrls` plus two rewrites for `/services/*` and `/support/*`). Another static host needs the same rules.

## Shared files

- `ds.css`, `inner.css`, `home.css`, `home2.css`, `motion.css`, `modes.css`: styles. `modes.css` is loaded last and holds dark mode, Arabic, page transitions and the latest fixes.
- `site.js`: header, footer, menus, language and theme switch, section tones, scroll reveals. `home.js`: home page only.
- `ar.js`: Arabic text for the owner site (English string → Arabic).
- `assets/`: logos and the WhatsApp QR code. Apartment photos are loaded from Pexels.

## Before launch

- The booking app shows stock photos for the apartments that have no photos yet (see the `DEMO ONLY` block in `book.html`). Replace them with each apartment's real photos.
- Social links in the footer are placeholders.
- The Arabic text needs a review by a native speaker.

## Working on it

Pull before you edit. Pushing to `main` deploys the live site.
