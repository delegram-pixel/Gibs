# WoodTypes

## Structure

- section section

## Reference content

products only wood All our woods are sustainably deforested and 01. Walnut Walnut’s deep brown and dark coloring makes it a premier choice. It’s a fine-grained wood that can be stained easily and looks great when polished. Though it’s one of the more expensive hardwoods, its beautiful appearance makes it worth. 02. Pine Pine is generally an indoor wood unless it’s been treated for outdoor use. Pine can be stained, painted or finished. There are many different types of wood for furniture, and pine is an excellent choice. 03. Redwood Redwood is fairly soft and has a reddish tint. It comes from redwood trees, which have a straight grain. The wood is easy to cut and form to the shape and length you require. 04. Mahagony Mahogany has a tint ranging from reddish-brown to deep-red. It’s fairly soft compared to other softwoods. The wood has a straight grain and a medium texture. 05. Birch Birch is one of the harder types of hardwood, with yellow and white varieties. White birch has a lighter color and looks similar to maple. Yellow birch has a pale yellow appearance, with a reddish-brown tint in the heartwood.

## Assets

- /images/birch.webp
- /images/mahagony.webp
- /images/pine.webp
- /images/redwood.webp
- /images/walnut.webp

## Behavior

- SCROLL_INTO_VIEW · Image Reveal
- SCROLL_INTO_VIEW · Line Scroll In
- SCROLL_INTO_VIEW · Line Vertical Scroll In
- SCROLL_INTO_VIEW · Text Scroll Up

## Responsive layout

The selectors below use the original cascade in src/app/webflow.css, including its 991px, 767px and 479px viewport breakpoints.

.column .container-large .divider-line .grid .image-fill .image-overlay .image-wrapper .is-wood .overflow-hidden .padding-global .padding-vertical .section .section-title .st0 .st1 .text-color-grey .text-subtitle .vertical .w-embed .w-inline-block .w-layout-grid .wood .wood-component-content .wood-component-icon .wood-component-icon_arrow .wood-component-item .wood-component-link .wood-component-text .wood-component-title .wood-component-wrapper .wood-left .wood-right

## Layout declarations

- All widths · `.grid.is-wood` · `grid-column-gap: 0em; grid-row-gap: 0em; grid-template-rows: auto; grid-template-columns: .4fr 1fr; align-items: start; justify-items: start`
- All widths · `.wood-component-wrapper` · `width: 100%; grid-column-gap: 2.25rem; grid-row-gap: 2.25rem; flex-direction: column; grid-template-rows: auto; grid-template-columns: minmax(auto,19.375rem) 1fr; grid-auto-columns: 1fr; display: flex`
- All widths · `.wood-component-icon` · `width: 2.75rem; height: 2.75rem; border: 1px solid var(--black); border-radius: 50%; justify-content: center; align-items: center; transition: transform .35s cubic-bezier(.165,.84,.44,1),opacity .35s cubic-bezier(.165,.84,.44,1); display: flex`
- All widths · `.wood-component-text` · `max-width: 27rem; font-size: .9rem`
- All widths · `.wood-component-item` · `width: 100%; grid-column-gap: 2.25rem; grid-row-gap: 2.25rem; display: flex`
- screen and (max-width:991px) · `.grid.is-wood` · `grid-template-columns: .55fr 1fr`
- screen and (max-width:767px) · `.grid.is-wood` · `grid-template-columns: 1fr`
- screen and (max-width:767px) · `.wood-component-item` · `grid-column-gap: 1.5rem; grid-row-gap: 1.5rem`
- screen and (max-width:479px) · `.grid.is-wood` · `grid-column-gap: 2em; grid-row-gap: 2em; grid-template-columns: 1fr`
- screen and (max-width:479px) · `.wood-component-item` · `grid-column-gap: 1rem; grid-row-gap: 1rem; flex-direction: column`
