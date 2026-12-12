# Casa Zitouna Website - Project Context

Casa Zitouna is a static website for a rural guesthouse near Chefchaouen, Morocco. The page is built from `index.html`, `styles.css` and `index.js`, with optimized WebP assets in `images/`.

## Current Build

- Warm sand, terracotta and olive visual palette.
- Playfair Display headings and DM Sans body text.
- Responsive sticky navigation controlled by `index.js` (collapses to a menu below 1024px).
- Language switcher (EN / ES / FR / AR) in the nav. English is read from `index.html`; ES/FR/AR strings live in the `translations` object in `index.js`, keyed by `data-i18n` / `data-i18n-placeholder` attributes. Arabic switches the page to right-to-left. The choice is saved in localStorage, the first visit follows the browser language, and `?lang=fr` (etc.) forces a language. Guest reviews stay in their original language.
- Hero image `images/hero.webp` (real Casa Zitouna terrace photo).
- "The House" section with property photos, amenities and Soufian host intro.
- Activity cards with duration and difficulty.
- Location section with a Google Maps embed and transport notes.
- Reviews section with a featured pull-quote and platform badges.
- Contact section with rate context, WhatsApp booking links and a Formspree-ready form.
- Footer with Instagram, Facebook and Google Maps links.

## Images

All site images are WebP files under 300 KB. The former JPG, JPEG and PNG originals were replaced with WebP equivalents.

## Contact Form

The form action is currently:

```html
https://formspree.io/f/your-form-id
```

Replace `your-form-id` with the live Formspree form ID before publishing.

## Placeholders to fill before publishing

All are listed in a comment at the top of `<head>` in `index.html`:

- `SITE_URL` in `og:url` / `og:image` (Open Graph needs absolute URLs).
- Soufian's WhatsApp number in both `wa.me` links (`https://wa.me/2126XXXXXXXX?text=...`).
- Real email address (`mailto:`), Instagram and Facebook profile URLs.
- Rate line ("Rooms from €X / night") and room count / max guests (commented `house-facts` block).
- More real property photos (bedroom, breakfast, view) for The House section.
- Additional genuine guest reviews (Yolanda's avatar exists but has no review text).

## Deployment

The site can be deployed directly to any static host, including GitHub Pages, Netlify or Vercel.
