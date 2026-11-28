# Verification

- The production build, TypeScript compilation and ESLint pass.
- The exported homepage’s visible text matches the source after whitespace normalization. Section order and layout classes match. The injected style container moved to the stylesheet.
- Compared all 49 image placements, including 179 file and width-descriptor checks, to the original. Every checked file matches the original bytes.
- All source interaction identifiers and their multiplicities match. All 104 event targets and the child selectors used by the 22 action lists still resolve.
- Ran the exported Next.js entry in a DOM environment with its static assets served from disk. Hydration loaded both local scripts and initialized navigation without runtime errors.
- Ran the offline preview’s scripts at simulated viewport widths of 1440, 768 and 390 pixels. Checked each menu opening, selecting Products, closing, and a product teaser’s hover-in and hover-out states. All passed.
- Verified file paths and anchor targets in both the exported homepage and the offline preview. The build retains external links to the original credits and profiles.
- Chromium and Firefox could not start under the session’s process and socket restrictions. Desktop and mobile screenshot comparisons remain unverified. A dev server bind at 127.0.0.1:3000 was also denied. The production export includes an offline entry for direct browser review.
