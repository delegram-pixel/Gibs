# Alder House Hotel

A static Next.js boutique hotel concept set in the Hudson Valley. Each guest room has its own photo gallery and an interactive Three.js tour. Visitors can orbit the furnished model, switch to views from the doorway and window, and download an itinerary for their dates. The models illustrate the bedroom layouts from the supplied images. The planner runs entirely in the browser. A downloaded plan does not reserve a room.

## Preview and development

Use Node.js 24. On a fresh checkout, install dependencies with `npm ci`. Run `npm run dev` and open http://localhost:3000.

Run `npm run check` for linting, TypeScript checks and a production build. To serve the export, run `npm start`. For an offline preview, open `out/preview.html` directly and keep the exported directory together.

## Content and credits

The working hotel name, location and guest information are illustrative. Edit room details, amenities, navigation and the guest guide in `src/lib/hotel.ts`.

The interior imagery comes from the original Stryker Beds showcase by Lukas Rudrof. Image credits include [iwood](https://unsplash.com/de/fotos/%EC%B9%A8%EC%8B%A4%EC%97%90-%ED%9A%8C%EC%83%89-%EC%B9%A8%EB%8C%80-R5v8Xtc0ecg), [Hemant Kanojiya](https://unsplash.com/de/fotos/ein-schlafzimmer-mit-einem-bett-und-einem-deckenventilator-gFq5pVpXzf8), [Bilal Mansuri](https://unsplash.com/de/@itsbilalmn) and [vecstock on Freepik](https://www.freepik.com/free-ai-image/luxury-hotel-suite-modern-elegance-illuminated-naturally-generated-by-ai_41317369.htm). STIX Two Text is bundled under the SIL Open Font License in `public/fonts/STIX-OFL.txt`.
# Alder-House
