# RoadGo Rentals Demo

Premium, conversion-focused demo website for a car and motorcycle rental business using Next.js 14 App Router.

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- shadcn/ui-style component structure
- React Hook Form + Zod
- Local JSON data (`/data/vehicles.json`)

## Brand Used

- Business: `RoadGo Rentals`
- Service Area: `Tacloban & Nearby Areas`
- Phone: `+63 9xx xxx xxxx`
- Email: `hello@roadgo.rentals`

## Routes

- `/` Home
- `/fleet` Fleet listing + filters
- `/fleet/[slug]` Vehicle details
- `/book` Multi-step booking form
- `/book/success` Booking confirmation summary
- `/packages` Rental packages
- `/about` Brand story + animated stats
- `/contact` Contact form + map placeholder
- `/policies` Rental policies
- `/ads` Ad-optimized landing page
- `/admin-demo` Admin bookings UI demo (no auth)

## Features Included

- Sticky navbar with required links
- Sticky mobile actions: Book Now, Messenger, WhatsApp
- Prefilled Messenger and WhatsApp booking message
- Global sticky `Get Instant Quote` modal with auto-computation and savings display
- Skeleton loaders via App Router loading states
- Metadata on all pages
- Premium dark-neutral visual style with responsive layout
- Local data model with 12 cars + 12 motorcycles

## Data Model

Vehicles are stored in:

- `data/vehicles.json`

Fields per vehicle:

- `slug`
- `type`
- `name`
- `pricePerDay`
- `pricePerWeek`
- `pricePerMonth`
- `transmission`
- `seats`
- `fuel`
- `features`
- `images`
- `availability`

## Run Locally

```bash
npm install
npm run dev
```

Open: `http://localhost:3000`

## Validation Commands

```bash
npm run typecheck
npm run lint
npm run build
```

All three pass in the current state.
