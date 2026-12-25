# Click Studio — Chishtian

Modern, mobile-first, fast-loading portfolio and online event booking website for **Click Studio, Chishtian** (Punjab, Pakistan).

## Features
- **Fast, image-only portfolio** — Responsive WebP assets with JPEG fallback, `fetchpriority="high"` LCP hero, lazy loading, and zero video bloat for slow mobile networks.
- **Accessible HD Lightbox** — Native `<dialog closedby="any">` with keyboard arrows (`←` / `→` / `Esc`) and Safari light-dismiss fallback.
- **Video Style Selector** — Interactive cards (Story Type, Cinematic Highlight, Traditional Full Event, Social Reels) synced directly with the booking form.
- **Multi-Date Booking Calendar** — Customers can select multiple dates for Mehndi, Baraat, Walima, or Birthdays. **No dates are disabled** because multiple photographer crews can cover same-day bookings.
- **Direct Discussion (No Online Payment)** — Generates a booking reference, saves the last inquiry locally, copies a formatted summary for Instagram/Facebook DM, opens a pre-filled WhatsApp message, and lets customers download a `.ics` calendar file.
- **Firebase Hosting + GitHub Actions CI/CD** — Pre-configured for `clickstudio.web.app`.

## Project Structure
```text
public/
  index.html         # Semantic HTML5 markup
  styles.css         # Warm editorial light design system
  app.js             # Portfolio filter, lightbox, calendar & booking logic
  images/            # Responsive WebP + JPEG photography assets
firebase.json        # Firebase Hosting caching & security headers
.firebaserc          # Default Firebase project alias (clickstudio)
.github/workflows/   # Automated Firebase Hosting deploy & PR previews
```

## Customization Checklist
1. **WhatsApp number**: In `public/app.js`, update `https://wa.me/?text=` to `https://wa.me/92XXXXXXXXXX?text=` with the studio's real WhatsApp number.
2. **Real studio photos**: Replace files in `public/images/` with real Click Studio photos (keeping the same filenames or updating `srcset` in `index.html` and `galleryItems` in `app.js`).

## Deploy to GitHub & Firebase Hosting (`clickstudio.web.app`)
```bash
# 1. Create a GitHub repository named `click-studio-chishtian` and push:
git remote add origin https://github.com/usama29ch/click-studio-chishtian.git
git push -u origin main

# 2. Authenticate Firebase CLI and deploy:
npx -y firebase-tools@latest login
npx -y firebase-tools@latest projects:create clickstudio   # if not created yet
npx -y firebase-tools@latest deploy --only hosting

# 3. Enable automatic GitHub CI/CD:
npx -y firebase-tools@latest init hosting:github
```
This links the repository secret `FIREBASE_SERVICE_ACCOUNT_CLICKSTUDIO` used by `.github/workflows/firebase-hosting-merge.yml` and `.github/workflows/firebase-hosting-pull-request.yml`.
