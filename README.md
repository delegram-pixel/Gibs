# The Gibs Hotel

A Port Harcourt hotel website built on the existing Next.js guest stay planner template. The rooms, photographs, contact details, services and rates come from The Gibs Hotel’s published pages. The contact page includes the property’s Google Maps listing and dated guest rating.

## Run locally

Use Node.js 24 and install dependencies with `npm ci`. Run `npm run dev` and open http://localhost:3000.

Run `npm run check` for ESLint, TypeScript and the production build. Run `npm start` to serve the static export. For a file-based preview, open `out/preview.html` and keep the exported directory together.

## Content

Room rates, services and front desk details are in `src/lib/hotel.ts`. Gallery captions and dimensions are in `src/lib/hotel-photos.ts`. The stay planner can prepare an email enquiry or download an itinerary. Reservations are confirmed by the hotel.

Each room card links to an interactive 3D tour. The models use illustrative layouts with finishes based on the room photographs. Guests can explore from above, from the doorway or beside the window.

The photographs and original logo belong to The Gibs Hotel. The local logo has a transparent background. [Hotel content sources](docs/research/gibs-hotel.md) · [Photograph inventory](docs/research/gibs-photo-sources.csv)

STIX Two Text is bundled under the SIL Open Font License in `public/fonts/STIX-OFL.txt`.
# Gibs
# Gibs
