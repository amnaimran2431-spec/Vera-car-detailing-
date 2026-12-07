# Vera Detailing Studio

Luxury automotive detailing, ceramic coating, paint protection, paint correction, and bespoke interior restoration studio located at **Main Road, near Gourmet Bakers, Samanabad Town, Lahore, 54000, Pakistan**.

## Contact Information
- **Studio Phone / WhatsApp:** `0323 7888979418`
- **Address:** Main Road, near Gourmet Bakers, Samanabad Town, Lahore, 54000, Pakistan

## Features
- **Cinematic Luxury Presentation:** Obsidian black, deep charcoal, and metallic gold design system with `Cormorant Garamond` and `Plus Jakarta Sans` typography.
- **8 Specialized Detailing Services:** Exterior Car Detailing, Interior Deep Cleaning, Ceramic Coating, Paint Protection, Paint Correction, Car Polishing, Interior Restoration, and Premium Car Wash.
- **Interactive Before & After Comparison:** Drag, touch, or keyboard-controlled slider showcasing multi-stage paint correction, hydrophobic ceramic protection, and cabin restoration.
- **Filterable Photography Gallery:** Category filtering and high-resolution lightbox inspection.
- **Studio Owner Customization:** Built-in Studio Owner Mode allows updating service prices, opening hours, and sample testimonial placeholders directly in the browser (`localStorage` persisted) without modifying code.
- **Appointment & WhatsApp Integration:** Validated booking form and instant WhatsApp deep-linking to `0323 7888979418`.

## Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

## Production Build

```bash
npm run build
```

Build output is emitted to `dist/`.

## Netlify Deployment

This repository includes a production-ready `netlify.toml` in the root directory configured for Vite SPA routing (`dist/` publish directory, Node 20, `/* -> /index.html` status 200 redirect, and security headers).

1. Push this repository to GitHub.
2. In Netlify, select **Add new site -> Import an existing project**.
3. Choose your GitHub repository; Netlify automatically reads `netlify.toml` (`npm run build` -> `dist`).
4. Deploy.
