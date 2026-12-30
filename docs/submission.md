# Submission — Alex Styles Portfolio

## Project title

Alex Styles Portfolio

## Public GitHub repository

[https://github.com/primedecho/AlexStylesPortfolio](https://github.com/primedecho/AlexStylesPortfolio)

## GitHub Pages URL

[https://primedecho.github.io/AlexStylesPortfolio/](https://primedecho.github.io/AlexStylesPortfolio/)

## AI assistance during Activities 1, 2 and 3

The assignment specifies Microsoft Copilot as the AI development assistant. Microsoft Copilot was not used for this project. No claim is made that Copilot generated, reviewed or deployed the work.

The tools actually used were:

- Cursor, with the Auto agent router recorded for Activity 1
- Cursor with Grok Build for later implementation, review, local testing and documentation
- Cursor browser tools and a local Python HTTP server for viewport and interaction checks
- GitHub and the GitHub CLI for the public repository and Pages deployment

### Activity 1

The assistant helped scaffold the repository, write semantic HTML, create the foundational CSS, organise local fonts and images, and draft `docs/activity-1.md`. Automated image generation was attempted and failed, so original project artwork was drawn locally with Python and Pillow. Human review kept the identity, content and no-framework constraint in place.

### Activity 2

The assistant helped add the required media queries, flexible layouts, mobile navigation and responsive typography, then tested the listed phone, tablet and desktop widths. Screenshots and `docs/activity-2.md` record that work. Human direction kept the Activity 1 visual identity unchanged and required the exact breakpoint values from the assignment.

### Activity 3

The assistant helped add hover and focus refinements, native dialog project modals, navigation tooltips, contact-form validation, accessibility improvements and `docs/activity-3.md`. Browser testing covered desktop, tablet and mobile interactions. Human direction kept the form demonstration-only and required relative paths for GitHub Pages.

## Completed assignment requirements

### 1. Public GitHub repository and GitHub Pages deployment

- The repository is public at `https://github.com/primedecho/AlexStylesPortfolio`.
- GitHub Pages is published from the `main` branch and the repository root.
- The live site is `https://primedecho.github.io/AlexStylesPortfolio/`.
- CSS, JavaScript, fonts and images use relative paths.

### 2. AI-assisted foundational CSS development and enhancement

- Semantic HTML for the hero, About Me, Portfolio, Contact and footer
- Self-hosted Fraunces and Source Sans 3 typography
- CSS custom properties for colour, spacing and type
- Flexbox and Grid layouts
- Hover, focus, transition and animation styles
- Activity 1 documentation, including the tools actually used

### 3. Responsive design using media queries and flexible layouts

- `@media (max-width: 768px)` for mobile
- `@media (min-width: 769px) and (max-width: 1024px)` for tablet
- `@media (min-width: 1025px)` for desktop
- Portfolio grid of 1, 2 and 3 columns at those breakpoints
- Flexible images, gutters, type and navigation, including a mobile menu

### 4. Interactive UI/UX features

- Hover and keyboard-focus effects that do not shift layout
- Project modals for all six portfolio pieces
- Modal close button, Escape key, backdrop click, focus management and scroll lock
- Navigation tooltips on hover and keyboard focus
- Client-side contact-form validation with accessible messages
- Demonstration-only form handling, with no backend

### 5. Polished and professional visual design

- Consistent paper, ink and rust identity
- Editorial typography and composed headings
- Portfolio imagery presented as printed studio work
- Responsive spacing and a professional contact section
- Visual refinements recorded in Activity 3

### 6. AI development assistant summary

- This file and the README state how AI assistance was used in each activity
- Microsoft Copilot is identified as the tool specified by the assignment
- Copilot use is not claimed, because it was not verified or used
- The assistants actually used are named accurately

## Notes for peer review

The contact form checks input in the browser and then reports that the demonstration did not send or store a message. Project notes remain in the HTML for visitors without JavaScript. With JavaScript available, selecting a project opens the accessible dialog.
