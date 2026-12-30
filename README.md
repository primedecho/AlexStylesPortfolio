# Alex Styles Portfolio

A graphic designer portfolio website for the fictional designer **Alex Styles**. This project is developed for a Microsoft front-end development peer-graded assignment.

The site uses HTML5, CSS3 and vanilla JavaScript only. It does not use React, Bootstrap, Tailwind or other frontend frameworks.

## Project objectives

- Build a professional, client-facing portfolio that presents Alex Styles as a graphic designer
- Communicate a clear personal brand through visual identity, typography and layout
- Showcase selected design work in a way that is easy to browse
- Provide a direct contact path for potential clients and collaborators
- Apply UI/UX design principles so the site is usable, accessible and consistent
- Keep all asset paths relative so the site can be published with GitHub Pages
- Develop the website in planned stages, with each stage committed separately

## Planned development activities

The work is organised into three activities. Each activity builds on the previous one.

### Activity 1 — CSS foundations

Establish the visual identity and core page structure:

- Semantic HTML for the main portfolio sections
- Typography, colour palette and spacing
- CSS layout with Flexbox and Grid
- Hover and focus states for interactive elements

### Activity 2 — Responsive design

Adapt the layout so the portfolio works across screen sizes:

- Mobile-first or equivalent responsive rules
- Media queries for phone, tablet and desktop widths
- Fluid spacing and readable type at each breakpoint
- Navigation and content that remain usable on smaller screens

### Activity 3 — UI/UX polish

Add interactivity and finishing details:

- JavaScript enhancements such as project viewing and navigation behaviour
- Accessibility improvements, including keyboard use and clear feedback
- Motion and interaction details that support the design without getting in the way
- Final checks for usability, consistency and GitHub Pages compatibility

## Current status

The repository currently contains only the project scaffold: a valid HTML document, connected stylesheet and script files, and the planned folder structure. Portfolio design and functionality are not implemented yet.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

## Project structure

```
AlexStylesPortfolio/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   └── images/
├── docs/
├── README.md
└── .gitignore
```

All CSS, JavaScript and image references use relative paths so the site can be served from a GitHub Pages repository subdirectory, for example `https://primedecho.github.io/AlexStylesPortfolio/`.

## Run locally

From the repository root:

```bash
python -m http.server 8080
```

Then open [http://127.0.0.1:8080/](http://127.0.0.1:8080/) in a browser.

You can also open `index.html` directly. A local server is recommended because it matches normal hosting more closely.
