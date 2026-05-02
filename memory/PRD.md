# Shivay Construction — PRD

## Problem Statement
Premium corporate website for Shivay Construction (Chhindwara, MP, India).
Owner: Er. Rakesh Choure, +91 8878887207, rakeshchour701@gmail.com.
Domain: CC Roads, Highway, Civil, Real Estate, Machinery Rental, Subcontracting.
Style: L&T / NCC / IRB — premium dark+light hybrid, navy + orange + white palette,
glassmorphism, bold corporate typography, mobile-first.

## User Choices (locked)
- Lead submissions: Save to MongoDB + send email via Resend + WhatsApp redirect button
- AI Lead System: Simple acknowledgment toast (no AI)
- Gallery: Unsplash stock construction images
- No admin panel (leads fetched via GET /api/leads)
- Palette: Navy #0A2540 + Orange #FF6B1A + White #F8FAFC
- Typography: Outfit (display) + Manrope (body)

## Architecture
- Backend: FastAPI + MongoDB (Motor) + Resend SDK (async)
- Frontend: React 19 + Tailwind + shadcn/ui + framer-motion + lucide-react
- Single-page marketing site at /

## Implemented (2026-02-01)
- Backend endpoints:
  - GET  /api/            — health
  - POST /api/leads       — save lead, send email via Resend (if RESEND_API_KEY set)
  - GET  /api/leads       — list leads (desc)
- Frontend sections (all with data-testids):
  - Sticky glass navbar (scrolled/transparent states, mobile hamburger)
  - Hero (dark, highway bg, H1 "Building Strong Roads, Strong Futures", 3 CTAs, stats strip)
  - About (split layout, engineer-led, 4 highlights, owner card)
  - Services (dark bento grid: 5 categories with sub-services + images)
  - Projects (3 cards: Nanded/Goa completed, Nagpur ongoing)
  - Why Choose Us (dark 6-grid with lucide icons)
  - Testimonials (3 reviews, 5-star ratings)
  - Gallery (asymmetric 8-image grid with Unsplash)
  - Contact (split: info + Google map embed + lead form with Submit + WhatsApp)
  - Footer (4-column with socials, nav, services, contact)
  - Floating WhatsApp + Call buttons (WhatsApp has pulse)
- SEO meta tags in public/index.html

## Backlog (P1)
- Add RESEND_API_KEY from user to enable email delivery
- Replace Unsplash gallery with real project photos
- Lead CRM dashboard (admin) with filtering/export

## Backlog (P2)
- Blog / news section
- Hindi language toggle
- Project detail pages
- Client logo marquee
