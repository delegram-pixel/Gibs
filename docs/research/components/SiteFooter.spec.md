# SiteFooter

## Structure

- section section is-footer
- div section is-info

## Reference content

home Products case study about contact instagram linkedin Facebook pinterest back to top ©STRYKER. All rights reserved. Privacy Policy Made with ❤️ Hi I'm lukas 👋 I'm a freelance Webflow Designer based in Nuremberg, Germany. Building aesthetic & modern webdesigns with subtle animations for a great UX. Want to work with me? Shoot me a message Website www.lukas-rudrof.de Say Hi LinkedIn

## Assets

- /images/author.webp
- /images/talk-to-us.svg

## Behavior

- MOUSE_OUT · Button Link / Hover Out
- MOUSE_OUT · Footer Link / Hover Out
- MOUSE_OVER · Button Link / Hover In
- MOUSE_OVER · Footer Link / Hover In
- SCROLL_INTO_VIEW · Line Scroll In
- SCROLL_INTO_VIEW · Text Scroll Up

## Responsive layout

The selectors below use the original cascade in src/app/webflow.css, including its 991px, 767px and 479px viewport breakpoints.

.button-arrow-wrapper .button-author .button-group .button-link-content .button-underline .button-underline-progress .column .container-large .divider-line .footer-component .footer-nav .footer-right .grid .h-6 .icon-1x1-small-2 .icon-1x1-small-second .image-author .is-footer .is-info .is-text-link .left-aligned .link .margin-top .overflow-hidden .padding-global .padding-vertical .padding-xhuge .section .social-author .social-wrapper .spacer-footer .spacer-huge .text-color-white .text-size-tiny .text-style-link .w-6 .w-embed .w-inline-block .w-layout-grid

## Layout declarations

- All widths · `.section.is-info` · `background-color: var(--black)`
- All widths · `.grid.is-footer` · `grid-column-gap: 16px; grid-row-gap: 16px; grid-template-rows: auto; grid-template-columns: 1.2fr 1fr; grid-auto-columns: 1fr; display: grid`
- All widths · `.column.footer-right` · `grid-column-gap: 1rem; grid-row-gap: 1rem; justify-content: space-between; display: flex`
- All widths · `.link.is-footer` · `text-transform: uppercase; font-size: 1rem; text-decoration: none; overflow: hidden`
- All widths · `.footer-component` · `padding-top: 2rem; padding-bottom: 1.875rem`
- screen and (max-width:991px) · `.column.footer-right` · `flex-direction: column`
- screen and (max-width:767px) · `.column.footer-right` · `flex-direction: column; justify-content: flex-start`
- screen and (max-width:479px) · `.grid.is-footer` · `grid-template-columns: 1fr`
- screen and (max-width:479px) · `.column.footer-right` · `grid-column-gap: 2rem; grid-row-gap: 2rem`
