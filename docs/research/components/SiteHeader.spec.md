# SiteHeader

## Structure

- div navbar w-nav

## Reference content

Home Products Case study About Contact contact@stryker-beds.com menu

## Assets

- /images/brand-mark.svg
- /images/instagram.svg
- /images/linkedin.svg
- /images/pinterest.svg

## Behavior

- NAVBAR_CLOSE · Navbar / Close
- NAVBAR_OPEN · Navbar / Open

## Responsive layout

The selectors below use the original cascade in src/app/webflow.css, including its 991px, 767px and 479px viewport breakpoints.

.container-navbar .grid .is-bottom .is-contact .is-social .is-top .link .navbar .navbar-brand .navbar-button .navbar-button-container .navbar-button-wrapper .navbar-line .navbar-link .navbar-menu .navbar-overlay .navbar-social .w--current .w-inline-block .w-layout-grid .w-nav .w-nav-brand .w-nav-button .w-nav-link .w-nav-menu

## Layout declarations

- All widths · `.navbar` · `background-color: transparent; padding: 1rem 2.5rem`
- All widths · `.navbar-button` · `z-index: 999; grid-column-gap: .5rem; grid-row-gap: .5rem; text-transform: uppercase; flex-direction: row; justify-content: flex-start; align-items: center; padding: 0; font-size: .8rem; display: block`
- All widths · `.navbar-overlay` · `width: 100%; height: 100vh; background-color: rgba(25,25,25,.7); display: none; position: fixed; top: 0%; bottom: 0%; left: 0%; right: 0%`
- All widths · `.navbar-menu` · `width: 40vw; height: 100vh; background-color: var(--color); color: var(--white-smoke); padding: 4.5rem 2.5rem 2.5rem; top: 0%; bottom: 0%; left: auto; right: 0%`
- All widths · `.navbar-link` · `color: var(--white-smoke); text-transform: uppercase; padding-left: 0; padding-right: 0; font-size: 2rem`
- screen and (max-width:767px) · `.navbar` · `padding-left: 1rem; padding-right: 1rem`
