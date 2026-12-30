# Activity 2 — Responsive Design

This document records the responsive work added after the Activity 1 desktop foundation. The paper-and-ink identity, typography pairing and project content are unchanged.

## Implemented media queries

The stylesheet now includes the three required breakpoint queries:

```css
@media (max-width: 768px) { /* mobile */ }
@media (min-width: 769px) and (max-width: 1024px) { /* tablet */ }
@media (min-width: 1025px) { /* desktop */ }
```

- **Mobile, `max-width: 768px`:** one-column layouts, stacked hero, about, notes, contact and footer, collapsed navigation, stacked form fields, reduced spacing and smaller type.
- **Tablet, `min-width: 769px` and `max-width: 1024px`:** two-column portfolio grid, stacked hero, about, notes and contact, inline navigation, two-column name and email fields.
- **Desktop, `min-width: 1025px`:** three-column portfolio grid and the original two-column hero, about, notes and contact layouts.

## Flexible layout improvements

- `.shell` continues to use a flexible width with a maximum of `72rem`, and the gutter shrinks from `2.5rem` on desktop to `1.75rem` on tablet and `1.15rem` on mobile.
- Hero, about, project notes and contact stack to one column below `1025px` so text is not squeezed beside large images.
- The about expertise and skills panels also stack on tablet and mobile.
- Project metadata stacks on mobile so labels and values remain readable.
- Images keep `width: 100%`, `max-width: 100%` and `height: auto`, so they scale without distortion.
- `overflow-x: clip` is set on `html` and `body` as a safeguard. The tested viewports did not produce horizontal scrolling.
- Header and footer flex layouts wrap or stack on small screens instead of overflowing.

## Navigation

On tablet and desktop the three primary links remain visible in the header.

On mobile, an accessible menu button is shown:

- The button uses `aria-expanded` and `aria-controls="primary-nav"`.
- The menu opens and closes from the button, from a selected link, and from the Escape key.
- Menu links keep a minimum height of about `2.85rem` for touch use.
- If JavaScript is unavailable, the links remain visible and wrap rather than disappearing.

## Responsive typography

- Desktop headings keep the Activity 1 scale, with `clamp()` still used for fluid sizing.
- Tablet headings are reduced to about `2.5rem`–`3.4rem` for the hero and `1.9rem`–`2.35rem` for section titles.
- Mobile headings are reduced further so the hero can sit on two composed lines even at `320px`.
- Body text drops slightly on tablet and mobile, while line height stays open enough for reading.
- The hero title lines were recomposed to “Graphic design with” and “a printmaker’s eye.” so the phrase does not break awkwardly on narrow screens.
- Section spacing is reduced on smaller screens so the page does not feel sparse or cramped.

## Mobile contact form improvements

- Name and email sit side by side on tablet and desktop, then stack on mobile.
- Subject and message remain full width at every size.
- Labels stay associated with their fields.
- Inputs, the menu button and the submit button keep a minimum height of `2.75rem` or more.
- On mobile the submit button becomes full width for easier tapping.
- Form padding is reduced on small screens so the fields keep usable width.

## Viewport test results

Testing used a local Python HTTP server and Cursor browser automation with device-metric overrides. Each width was checked for horizontal overflow, overlapping or overflowing navigation, portfolio column count, form layout, heading wrap, image scaling and section stacking.

| Viewport | Breakpoint | Overflow | Portfolio columns | Navigation | Form | Result |
| --- | --- | --- | --- | --- | --- | --- |
| 320px | Mobile | None | 1 | Menu button, links usable when opened | Fields stacked, full-width submit | Pass |
| 375px | Mobile | None | 1 | Menu button, links usable when opened | Fields stacked, labels visible | Pass |
| 768px | Mobile | None | 1 | Menu button | Fields stacked | Pass |
| 820px | Tablet | None | 2 | Inline links, no overlap | Name and email side by side | Pass |
| 1024px | Tablet | None | 2 | Inline links, no overlap | Name and email side by side | Pass |
| 1025px | Desktop | None | 3 | Inline links | Two-column contact layout | Pass |
| 1440px | Desktop | None | 3 | Inline links | Two-column contact layout | Pass |
| 1920px | Desktop | None | 3 | Inline links | Content remains centred at `72rem` | Pass |

Issues found and fixed during testing:

- At `320px` and `375px` the original hero lines wrapped as “Graphic design / with a / printmaker’s eye.” The title lines and mobile type size were adjusted until both lines stayed intact.
- The Activity 1 desktop layout overflowed and overlapped on small screens. Those sections now stack, and the mobile menu prevents the header links from colliding with the brand.

No distorted images, clipped interface text or unusable navigation remained after those fixes.

Representative screenshots:

- [screenshots/mobile-375.png](screenshots/mobile-375.png)
- [screenshots/mobile-375-contact.png](screenshots/mobile-375-contact.png)
- [screenshots/tablet-820.png](screenshots/tablet-820.png)
- [screenshots/desktop-1440.png](screenshots/desktop-1440.png)

## AI-assisted development decisions and tools actually used

Activity 2 was implemented in Cursor with the Auto agent router.

Tools actually used:

- Cursor editor and agent file tools to update HTML, CSS, JavaScript and documentation
- A local Python HTTP server
- Cursor browser tools, including device-metric overrides, snapshots, clicks and screenshots
- Chrome DevTools Protocol evaluation to measure overflow, grid columns, navigation state and heading wrap

Design decisions kept under human direction:

- The Activity 1 visual identity was preserved. Responsive work changed layout, spacing, type scale and navigation, not the colour or type system.
- The assignment required the three explicit media queries and the three portfolio column counts, so those values were implemented exactly.
- A disclosure menu was used on mobile because the brand and three text links cannot remain inline at `320px` without overlapping.
- Tablet keeps inline navigation because the links still fit at `769px` and above.
- Screenshots were saved from the browser tooling after the final layout fixes.
