# Aromas for the Soul - Company Website

## Overview
A beautiful bilingual (Spanish/English, primarily Spanish) landing page for "Aromas for the Soul" - a custom candle arrangement and figurine business. The site features a hero section, about section, gallery, services, and a contact form that sends emails.

## Architecture
- **Frontend**: React + Vite + TailwindCSS with warm luxury candle theme
- **Backend**: Express.js with nodemailer for email sending
- **Database**: PostgreSQL via Drizzle ORM (stores contact inquiries)
- **Styling**: Playfair Display (headings) + Lora (body) fonts, warm amber/brown palette

## Key Features
- Bilingual content (Spanish primary, English subtitles)
- Contact form with email/phone/WhatsApp options → sends to bereglezwork@gmail.com
- Image gallery with lightbox
- Framer Motion animations
- Responsive design

## Project Structure
- `client/src/pages/home.tsx` - Main landing page
- `client/src/components/` - All section components (navbar, hero, about, gallery, services, contact, footer)
- `server/routes.ts` - Contact form API endpoint
- `server/db.ts` - Database connection
- `shared/schema.ts` - Drizzle schemas for contact_inquiries

## Environment Variables
- `EMAIL_USER` - Gmail address for sending
- `EMAIL_PASS` - Gmail app password
- `DATABASE_URL` - PostgreSQL connection string

## Domain
- aromasforthesoul.com
