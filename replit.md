# Aromas for the Soul - Company Website

## Overview
A beautiful bilingual (Spanish/English, primarily Spanish) landing page for "Aromas for the Soul" - a custom candle arrangement and figurine business based in Fremont, CA. The site features a hero section, about section, gallery preview with link to full gallery page, services for all occasions, and a contact form that sends emails.

## Architecture
- **Frontend**: React + Vite + TailwindCSS with warm luxury candle theme
- **Backend**: Express.js with nodemailer for email sending
- **Database**: PostgreSQL via Drizzle ORM (stores contact inquiries)
- **Styling**: Playfair Display (headings) + Lora (body) fonts, warm amber/brown palette

## Key Features
- Bilingual content (Spanish primary, English subtitles)
- Contact form with email/phone/WhatsApp options → sends to bere@aromasforthesoul.com
- Landing page gallery preview (6 curated photos) + full gallery page at /galeria (28 photos with category filtering and lightbox)
- Gallery data centralized in `client/src/lib/gallery-data.ts`
- Services: Bodas, Bautizos, Primeras Comuniones, Cumpleanos, Funerales, Figurillas, Custom
- Framer Motion animations (hero title/tagline rendered without animation delay for LCP)
- Responsive design
- Phone: (510) 750-0144
- Location: Fremont, CA, USA

## Project Structure
- `client/src/pages/home.tsx` - Main landing page
- `client/src/pages/gallery.tsx` - Full gallery page with category filters
- `client/src/lib/gallery-data.ts` - Centralized gallery data (featuredGalleryItems + allGalleryItems)
- `client/src/components/` - All section components (navbar, hero, about, gallery, services, contact, footer)
- `server/routes.ts` - Contact form API endpoint
- `server/db.ts` - Database connection
- `shared/schema.ts` - Drizzle schemas for contact_inquiries

## Performance Notes
- Old AI-generated images removed from client/public/images/ (were ~13MB total)
- Hero uses real product photo imported via @assets (not from public/)
- Hero title/tagline rendered without framer-motion delay to improve LCP
- Viewport meta tag does not restrict zoom (accessibility)
- All product images imported via Vite @assets alias for bundling

## Environment Variables
- `EMAIL_USER` - Gmail address for sending
- `EMAIL_PASS` - Gmail app password
- `DATABASE_URL` - PostgreSQL connection string

## Domain
- aromasforthesoul.com
