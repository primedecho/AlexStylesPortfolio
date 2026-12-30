# Alex Styles Portfolio

A graphic designer portfolio website for the fictional designer **Alex Styles**. This project was developed for a Microsoft front-end development peer-graded assignment.

The site presents Alex as an independent Chicago designer working in identity, editorial design and print. It uses HTML5, CSS3 and vanilla JavaScript only.

## Project overview

Alex Styles Portfolio is a single-page studio site. Visitors can read about the practice, browse six selected projects, open a project brief, and use a demonstration contact form. The visual identity uses paper tones, ink text, a rust accent, Fraunces for headings and Source Sans 3 for body copy.

The work was built in three activities:

1. Foundational CSS and page structure
2. Responsive layouts for mobile, tablet and desktop
3. Interactive UI/UX features, accessibility and visual polish

## Screenshot

![Alex Styles portfolio homepage on a desktop screen](docs/screenshots/desktop-complete.png)

Additional viewport screenshots are stored in [docs/screenshots/](docs/screenshots/).

## Technologies used

- HTML5
- CSS3, including custom properties, Flexbox, Grid, media queries, transitions and animations
- Vanilla JavaScript
- Local fonts and original project images
- Git and GitHub
- GitHub Pages

No React, Bootstrap, Tailwind or other frontend framework is used.

## Features

- Semantic page structure with hero, About Me, Portfolio and Contact sections
- Six portfolio projects with local images, categories and detailed briefs
- Demonstration contact form with client-side validation
- Relative asset paths suitable for GitHub Pages
- Skip link, labelled form fields and visible keyboard focus states

## Responsive design approach

The layout is desktop-first, with the three required media queries:

- Desktop: `min-width: 1025px` — three-column portfolio grid and two-column hero, about and contact layouts
- Tablet: `min-width: 769px` and `max-width: 1024px` — two-column portfolio grid, stacked hero, about and contact, inline navigation
- Mobile: `max-width: 768px` — one-column layout, stacked form fields, reduced spacing and a disclosure menu

Flexible techniques include a centred `.shell` with a maximum width of `72rem`, `clamp()` heading sizes, percentage-based images and gutters that shrink at smaller breakpoints.

## Interactive UI/UX features

- Hover and keyboard-focus states for buttons, links, navigation and portfolio thumbnails
- Native `<dialog>` project modals with Close, Escape, backdrop click, focus restore and background scroll lock
- Navigation tooltips on tablet and desktop, shown on hover and keyboard focus
- Mobile menu with `aria-expanded`, Escape to close, and link selection to close
- Contact-form validation with field errors and a live status message
- Short CSS transitions, a thumbnail fade-in, and `prefers-reduced-motion` support

## Accessibility considerations

- Semantic landmarks, headings and labels
- Descriptive alternative text for portfolio images
- Keyboard access to navigation, projects, the modal and the form
- Visible `:focus-visible` indicators
- Accessible modal behaviour using the native dialog element
- Associated labels and error messages on the contact form
- Colour contrast that meets WCAG AA for the main text and interface colours
- Reduced-motion support that disables animation, transitions and smooth scrolling
- Tooltips that supplement navigation labels and are not required to use the site

## Local development

From the repository root:

```bash
python -m http.server 8080
```

Then open [http://127.0.0.1:8080/](http://127.0.0.1:8080/) in a browser.

You can also open `index.html` directly. A local server is recommended because it matches GitHub Pages hosting more closely.

## GitHub Pages

- Repository: [https://github.com/primedecho/AlexStylesPortfolio](https://github.com/primedecho/AlexStylesPortfolio)
- Live site: [https://primedecho.github.io/AlexStylesPortfolio/](https://primedecho.github.io/AlexStylesPortfolio/)

GitHub Pages is published from the `main` branch and the repository root.

## AI-assisted development summary

The assignment specifies Microsoft Copilot as the AI development assistant. Copilot was not used on this project, and that use is not claimed here.

The work was completed in Cursor. Activity 1 documentation records Cursor with the Auto agent router. Later activities used Cursor with Grok Build. Those assistants helped write and revise HTML, CSS, JavaScript and documentation, and they were used with a local Python server and Cursor browser tools to test layouts and interactions.

Human direction kept the assignment constraints in place: no frontend frameworks, relative GitHub Pages paths, the required media queries, demonstration-only form handling, and original local artwork after automated image generation failed.

## Documentation

- [docs/activity-1.md](docs/activity-1.md) records the Activity 1 structure, typography, colour, layout, motion and optimisation decisions.
- [docs/activity-2.md](docs/activity-2.md) records the Activity 2 media queries, responsive layout changes and viewport test results.
- [docs/activity-3.md](docs/activity-3.md) records the Activity 3 hover effects, project dialogs, tooltips, form validation, visual refinements, accessibility work and test results.
- [docs/submission.md](docs/submission.md) records the repository URL, live site URL, AI-assistance summary and completed assignment requirements.

## Project structure

```
AlexStylesPortfolio/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── fonts/
│   └── images/
├── docs/
│   ├── activity-1.md
│   ├── activity-2.md
│   ├── activity-3.md
│   ├── submission.md
│   └── screenshots/
├── README.md
└── .gitignore
```
