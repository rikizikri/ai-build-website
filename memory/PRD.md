# Ikan Bakar Alin - Product Requirements Document

## Original Problem Statement
Build a highly converting, visually stunning, production-ready full-stack web application for an Indonesian seafood and grilled fish restaurant named "Ikan Bakar Alin".

## Architecture
- **Frontend:** React with Tailwind CSS, Framer Motion, Lucide React
- **Backend:** FastAPI (Python)
- **Database:** MongoDB
- **Authentication:** JWT-based custom auth

## User Personas
1. **Restaurant Customers** - Indonesian users in Bandar Lampung looking for seafood dining
2. **Restaurant Admin/Owner** - Manages menu items and reservations

## Core Requirements
- Dark theme (#121212) with Fire/Grill accents (#FF5A00, #FFB000)
- Bento Grid menu layout
- Glassmorphism navbar
- Indonesian language only
- Operating hours: 09.00-23.00
- Price range: Rp 25.000 - Rp 50.000

## What's Been Implemented (Jan 2026)
- [x] Landing page with cinematic Hero section
- [x] Dynamic Bento Grid menu fetched from database
- [x] Reviews section with Google Maps testimonials
- [x] Functional reservation form saving to database
- [x] Glassmorphism navbar with scroll effect
- [x] Admin login/registration (JWT auth)
- [x] Admin dashboard for menu CRUD
- [x] Admin dashboard for reservations management
- [x] Database seeding with 5 initial menu items
- [x] Responsive design (mobile-friendly)

## P0 Features Completed
- Landing page (Hero, Menu, Reviews, Reservation, Footer)
- Admin authentication
- Menu management (CRUD)
- Reservations management

## P1 Features (Backlog)
- WhatsApp integration for reservation notifications
- Image upload for menu items (currently URL-based)
- Email notifications for confirmed reservations
- Multi-language support (English)

## P2 Features (Future)
- Online ordering/delivery
- Customer loyalty program
- Analytics dashboard
- SEO optimization

## Next Tasks
1. Add WhatsApp notification for new reservations
2. Implement image upload for menu items
3. Add search/filter functionality to menu
