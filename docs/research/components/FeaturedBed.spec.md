# FeaturedBed

## Structure

- section section is-fullscreen
- section section is-fullscreen

## Reference content

double beds Floreur Grand See Product double beds jura Grand See Product

## Assets

- /images/dark-arrow.svg
- /images/floreur-room.webp
- /images/floreur-thumb.webp
- /images/jura-room.webp
- /images/jura-thumb.webp

## Behavior

- MOUSE_OUT · Button Primary / Hover Out
- MOUSE_OVER · Button Primary / Hover In
- SCROLLING_IN_VIEW · Explore Image Parallax

## Responsive layout

The selectors below use the original cascade in src/app/webflow.css, including its 991px, 767px and 479px viewport breakpoints.

.button .button-bg .button-text .column .explore-image-wrapper .explore-info-image .explore-info-item .explore-info-text .icon-1x1-tiny .image-explore .is-explore .is-explore-info .is-explore-info-right .is-fullscreen .is-horizontal-scroll .section .section-title .text-subtitle .w-inline-block .wrapper

## Layout declarations

- All widths · `.wrapper.is-explore, .wrapper.is-horizontal-scroll` · `position: relative`
- All widths · `.column.is-explore-info` · `height: auto; max-width: 25rem; background-color: var(--white-smoke); border-radius: .625rem; padding: .625rem; position: absolute; top: auto; bottom: 5rem; left: 2.5rem; right: auto`
- All widths · `.column.is-explore-info-right` · `height: auto; max-width: 25rem; background-color: var(--white-smoke); border-radius: .625rem; padding: .625rem; position: absolute; top: auto; bottom: 5rem; left: auto; right: 2.5rem`
- All widths · `.image-explore` · `object-fit: cover; position: absolute`
- screen and (max-width:991px) · `.column.is-explore-info` · `max-width: 20rem; bottom: 2.5rem`
- screen and (max-width:767px) · `.column.is-explore-info` · `left: 1rem`
- screen and (max-width:479px) · `.column.is-explore-info` · `max-width: 17rem`
