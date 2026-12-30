# Activity 1 — Writing and Enhancing CSS

This document records the foundational desktop design for the Alex Styles portfolio. Device-specific responsive work is planned for Activity 2.

## HTML structure

The page is a single HTML document with semantic landmarks:

- `header.site-header` contains the Alex Styles branding and primary navigation links for About Me, Portfolio and Contact.
- `main` contains four sections: hero, About Me, Portfolio and Contact.
- The hero introduces the designer, states the value proposition and includes a View Portfolio call-to-action.
- About Me covers the designer’s background, creative expertise and professional skills.
- Portfolio presents six fictional projects. Each project has a local thumbnail, title, category, brief description and a link to a detailed project note further down the same page.
- Contact contains a labelled form with name, email, subject, message and a submit button.
- `footer.site-footer` repeats the navigation and includes copyright information.

A skip link is provided for keyboard users. All CSS, JavaScript, font and image paths are relative so the site can be served from a GitHub Pages repository subdirectory.

## Typography decisions

Two self-hosted families establish the identity:

- **Fraunces** is used for the brand name and headings. Its slightly literary serif gives the site a print-studio character without looking like a generic software landing page.
- **Source Sans 3** is used for body copy, navigation, labels and metadata. It stays readable at interface sizes and leaves the display face for hierarchy.

Heading sizes are deliberately large on the desktop layout: about `4.15rem` for the hero and `2.7rem` for section titles. Headings use `text-wrap: balance`, and supporting paragraphs use `text-wrap: pretty`. Hero and section titles are split into semantic line spans so the phrases wrap as composed statements rather than arbitrary fragments.

Fonts are stored in `assets/fonts/` and loaded with `@font-face` and `font-display: swap`. No external font CDN is required at runtime.

## Color palette

The palette is defined as CSS custom properties on `:root`:

| Token | Value | Role |
| --- | --- | --- |
| `--ink` | `#1b1914` | Primary text, buttons, footer |
| `--ink-soft` | `#4d473d` | Supporting copy |
| `--paper` | `#f4efe6` | Page background |
| `--paper-deep` | `#e8e0d2` | Contact band and image grounds |
| `--cream` | `#faf6ef` | About section and form surface |
| `--rule` | `#d2c8b6` | Hairline dividers and field borders |
| `--accent` | `#b4331f` | Eyebrows, hover states, emphasis |

The colours are warm paper, ink and a single vermillion accent. Sections change tone gently through related paper values and thin rules, so the page reads as one composition rather than a stack of contrasting blocks.

## Grid and Flexbox implementation

Flexbox is used for one-dimensional alignment:

- Header inner row: branding on the left, navigation on the right
- Brand lockup: monogram beside the name and role
- Navigation and footer link lists
- Primary button alignment

CSS Grid is used for the larger page structures:

- Hero: a full-width introduction, then a two-column row for the supporting copy and studio image
- About: introduction and narrative, then a full-width expertise and skills pair
- Portfolio: three-column project grid
- Project notes: image beside the detailed brief
- Contact: introduction beside the form
- Skills: two-column list
- Project metadata: label and value columns

Shared spacing comes from custom properties such as `--gutter`, `--section-space` and `--shell`. The content width is capped at `72rem` and centred with `.shell`.

## CSS transitions and animations

- Buttons, navigation links, text links and branding use short colour and border transitions.
- Portfolio thumbnails scale slightly on hover.
- Portfolio thumbnails fade in on load with a short upward motion and staggered delays.
- Keyboard users receive a visible `:focus-visible` outline.
- `prefers-reduced-motion: reduce` disables smooth scrolling, animations and transitions.

## CSS optimization

- Repeated values live in custom properties.
- Shared patterns such as `.shell`, `.button`, `.text-link`, `.eyebrow` and `.section-intro` are reused instead of copied.
- The stylesheet is organised into commented sections: fonts, tokens, reset, shared layout, header, hero, about, portfolio, contact, footer and motion.
- Unused tokens were removed after the layout settled.
- The site has no CSS framework, preprocessor or JavaScript animation library.
- Images are original JPEG artwork created for this project and stored locally. Export sizes are kept close to their display size, and file sizes currently range from about 59 KB to 113 KB.
- Font files are local TrueType files and are only the weights the interface uses. Unused italic and unused display weights were removed after the layout settled.
- A small SVG favicon is included so browsers do not request a missing `favicon.ico`.

## AI-assisted development decisions and tools actually used

Activity 1 was implemented in Cursor with the Auto agent router.

Tools actually used:

- Cursor editor and agent file tools to write HTML, CSS and documentation
- Cursor `GenerateImage` was attempted for photographic mockups, but image generation failed, so it was not used for the final assets
- Python 3.12 and Pillow to draw original portfolio artwork with the project fonts
- Local TrueType files downloaded from the Google Fonts GitHub/gstatic distribution of Fraunces and Source Sans 3, both under the SIL Open Font License
- A local Python HTTP server and the Cursor browser tools to check layout, links, assets and console errors

Design decisions kept under human direction:

- The brief required a distinctive graphic-designer identity, local imagery, CSS Grid and Flexbox, and no frontend frameworks.
- Photographic AI mockups were abandoned after generation failed. Original print-like boards were drawn instead so the portfolio imagery stays legally original and consistent with the paper-and-ink identity.
- Project details are reached through ordinary links rather than modal dialogs, because richer interaction belongs to Activity 3.
- Responsive breakpoints were not added in this activity, in line with the assignment sequence.
