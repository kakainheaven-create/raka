# Shivay Construction — PRD

## Problem Statement
Premium corporate website for Shivay Construction (Chhindwara, MP). Owner: Er. Rakesh Choure, +91 8878887207, rakeshchour701@gmail.com. Verticals: CC Roads, Highway, Civil, Real Estate, Machinery Rental, Subcontracting. Style: L&T / NCC / IRB.

## User Choices
- Lead submissions: MongoDB + Resend email (key needs user) + WhatsApp redirect
- No LLM / AI — rule-based career auto-reply
- Unsplash stock images
- No admin panel — leads via GET endpoints
- Palette: Navy #0A2540 + Orange #FF6B1A + White #F8FAFC
- Typography: Outfit (display) + Manrope (body)
- Resume upload via Drive/Dropbox link

## Architecture
- Backend: FastAPI + MongoDB (Motor) + Resend SDK
- Frontend: React 19 + Tailwind + shadcn/ui + framer-motion + react-router
- 21 routes with shared Layout wrapper

## Implemented (2026-02-01 to 2026-02-02)
### Backend (5 resources, POST + GET each)
- /api/ (health)
- /api/leads
- /api/careers
- /api/rental-inquiries
- /api/real-estate-inquiries
- /api/quotations

### Frontend Routes (21)
- /  Home (hero "Building Roads. Building Trust.", about, services bento, projects, why-us, testimonials, gallery, contact)
- /about  AboutPage (mission/vision/values, 5-milestone timeline, leadership, stats)
- /services  ServicesPage (5 detailed services)
- /projects  ProjectsPage (summary strip + detailed cards)
- /gallery  GalleryPage
- /machinery-rental  4 machines + rental inquiry form
- /real-estate  3 properties + 3 construction packages + inquiry form
- /career  5 job listings + rule-based auto-reply + apply form with resume link
- /blog  6 sample posts + 4 category filters
- /quotation  4-step quotation flow + WhatsApp success state
- /contact  Contact page with form + Google map embed
- /policies  Policies index (grid of 8)
- /privacy-policy, /terms, /refund-policy, /rental-policy, /quotation-policy, /service-agreement, /safety-policy, /career-policy  (each via PolicyLayout with numbered sidebar)
- * → /NotFound (404)

### Components
- Sticky glassmorphic Navbar with 9 links + Policies dropdown + mobile collapse
- PageHeader, PolicyLayout (reusable)
- Floating WhatsApp + Call buttons site-wide

### Testing
- Iter 1: 5/5 backend + frontend 100% pass
- Iter 2: 17/17 backend pass; 1 HIGH UI bug (navbar bg-white/92 invalid Tailwind) → FIXED (bg-white/95)

## Backlog (P1)
- Add RESEND_API_KEY to enable email notifications
- Real project photos to replace Unsplash
- Individual blog post detail pages (`/blog/:slug`)

## Backlog (P2)
- Admin dashboard for all 5 resources
- Hindi language toggle
- Project detail pages
- Full file-upload for resumes (requires object storage)
