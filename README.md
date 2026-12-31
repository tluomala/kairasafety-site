# Kaira Safety landing page

Static, trilingual (FI / SV / EN) landing page for `kairasafety.com`.
Goal: validate interest via waitlist / contact form.
Standards focus: **ISO 25119** (highlighted) alongside IEC 61508, ISO 12100, EU Machinery Regulation, EASA SORA and ISO 13849.

## What it includes

- `index.html` — page content (hero, problem, solution, target customers, why now, contact/waitlist form)
- `styles.css` — responsive styling
- `main.js` — language switching (FI/SV/EN), form validation, mailto-based form submit
- `assets/logo.svg` — simple Kaira Safety mark

## Contact form behavior

The form is **static-hosting friendly** (no backend). On submit it opens the visitor's email client with a pre-filled message to the configured address. No data is stored on the website.

To change the receiving address, edit one line in `main.js`:

```js
const CONTACT_EMAIL = "toni@kairasafety.com";
```

> Confirm this mailbox exists (or replace it) before publishing.

## Language

- Default: auto-detects from browser language (`fi` / `sv` / `en`), falls back to English.
- Manual switcher in the header (FI / SV / EN).
- Can be linked directly with `?lang=fi`, `?lang=sv`, or `?lang=en`.

## Preview locally

From this folder:

```bash
python3 -m http.server 8790
```

Then open http://localhost:8790

## Deploy

Upload the folder contents to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, or your domain's web hosting). Point `kairasafety.com` to the host.

## Next improvements (optional)

- Add a real form backend (e.g. Formspree, Netlify Forms, or a small endpoint) to store leads instead of mailto.
- Add privacy/analytics only if needed (and add a privacy note/cookie banner as required).
- Add real company details (business ID, postal address) to the footer when ready.
