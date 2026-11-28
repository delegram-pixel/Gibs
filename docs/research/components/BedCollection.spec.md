# BedCollection

## Structure

- section section is-fullscreen

## Reference content

8 Designer 125 Products Stryker designs and manufactures circular furniture for modern homes. With a focus on innovation and circularity, we rethink the role of furniture in the built environment. For the benefit of people, the planet and the climate. products our beds Exclusively designed double beds Veng Double Rustic See Product Divan beds Presley Premium See Product

## Assets

- /images/dark-arrow.svg
- /images/hero-room.webp
- /images/presley-detail.webp
- /images/presley-room.webp
- /images/veng-detail.webp
- /images/veng-room.webp

## Behavior

- MOUSE_OUT · Button Primary / Hover Out
- MOUSE_OUT · Product Teaser / Hover Out
- MOUSE_OVER · Button Primary / Hover In
- MOUSE_OVER · Product Teaser / Hover In
- SCROLLING_IN_VIEW · Hero Image Fade In
- SCROLLING_IN_VIEW · Intro Section Fade In
- SCROLL_INTO_VIEW · Line Scroll In
- SCROLL_INTO_VIEW · Line Vertical Scroll In
- SCROLL_INTO_VIEW · Text Scroll Up
- SCROLL_INTO_VIEW · Text Scroll Up / 0.2

## Responsive layout

The selectors below use the original cascade in src/app/webflow.css, including its 991px, 767px and 479px viewport breakpoints.

.button .button-bg .button-text .column .container-large .divider-line .grid .icon-1x1-tiny .image-hero .intro-left .intro-number .intro-number-text .intro-right .is-bed .is-fullscreen .is-hero-image .is-intro .is-product .is-product-teaser .is-teaser .link .nospace-right .overflow-hidden .padding-global .padding-vertical .product-image .product-left .product-right .product-teaser-right .section .section-title .text-capitalize .text-color-grey .text-size-large .text-subtitle .vertical .w-inline-block .w-layout-grid .wrapper

## Layout declarations

- All widths · `.wrapper.is-hero-image` · `width: 100%; min-height: 60rem; position: -webkit-sticky; position: sticky; top: 0; overflow: hidden`
- All widths · `.wrapper.is-intro` · `background-color: var(--white-smoke); position: relative`
- All widths · `.wrapper.is-product-teaser` · `width: 100%; flex-direction: row; display: flex`
- All widths · `.grid.is-intro` · `grid-column-gap: 2.375rem; grid-row-gap: 2.375rem; grid-template-rows: auto; grid-template-columns: .75fr 1fr; align-items: center`
- All widths · `.grid.is-product` · `grid-column-gap: 0em; grid-row-gap: 0em; grid-template-rows: auto; grid-template-columns: .4fr 1fr; align-items: start; justify-items: start`
- All widths · `.image-hero` · `width: 115%; height: 115%; max-width: none; object-fit: cover; position: absolute`
- screen and (max-width:991px) · `.grid.is-product` · `grid-column-gap: 1rem; grid-row-gap: 1rem; grid-template-columns: .55fr 1fr`
- screen and (max-width:991px) · `.image-hero` · `object-fit: cover`
- screen and (max-width:767px) · `.wrapper.is-product-teaser` · `flex-direction: column`
- screen and (max-width:767px) · `.grid.is-intro` · `grid-column-gap: 0rem; grid-row-gap: 0rem; grid-template-columns: 1fr`
- screen and (max-width:767px) · `.grid.is-product` · `grid-template-columns: 1fr`
- screen and (max-width:479px) · `.grid.is-product` · `grid-column-gap: 2em; grid-row-gap: 2em; grid-template-columns: 1fr`
