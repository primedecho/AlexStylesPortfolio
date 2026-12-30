# Activity 3 — Interactive UI/UX and Visual Enhancements

This document records the interaction, accessibility and visual work added after the Activity 1 foundation and Activity 2 responsive layouts. The paper-and-ink identity remains: Fraunces for headings, Source Sans 3 for body text, and the cream, ink and rust palette.

## Hover effects

Interactive states were refined so they feel responsive without shifting layout:

- Buttons keep their size. Hover, keyboard focus and active states change colour only, from ink to rust and then a darker rust.
- Portfolio thumbnails lift with a soft shadow. The image scales slightly inside an overflow-hidden frame, so neighbouring cards do not move.
- The original fade-in animation was reduced to opacity only. A leftover transform from that animation had been cancelling the thumbnail hover scale.
- Navigation links change to rust and show an inset underline through `box-shadow`, which avoids a 1px jump from a border.
- Text links, project titles, the brand and the mobile menu button use the same colour feedback.
- Keyboard users receive the same visual treatment through `:focus-visible`.
- Transitions stay short. `prefers-reduced-motion: reduce` turns off animation and transitions.

## Portfolio project modals

Selecting a project thumbnail, title or “Project details” link opens a native `<dialog>`:

- The dialog is populated from the matching project note, so each of the six projects shows its own image, title, category, description and client, role and outcome metadata.
- A visible **Close** button is provided.
- Escape closes the dialog through native dialog behaviour.
- Clicking the dimmed backdrop outside the dialog also closes it.
- On open, focus moves to the Close button. Tab stays inside the modal because the background is inert.
- On close, focus returns to the thumbnail, title or details link that opened it.
- Background scrolling is locked while the dialog is open.
- The dialog is two columns on desktop and stacks on tablet and mobile, with its own internal scroll if the brief is taller than the viewport.
- Project notes remain in the HTML for visitors without JavaScript. With JavaScript available, those notes are hidden and the dialog becomes the project view.
- Links keep `href="#project-..."` as a progressive-enhancement fallback.

## Navigation tooltips

The three primary links have short tooltips:

- About Me: “Studio background and practice”
- Portfolio: “Selected identity and print work”
- Contact: “Start a project conversation”

Tooltips appear on hover and keyboard focus from `769px` upwards. They sit below the links, do not cover the navigation, and are not required to understand the destinations. On mobile they are not shown, so a tap follows the link immediately.

## Contact form enhancements

The contact form is clearly marked as a demonstration:

- A banner states that messages are checked in the browser only and are not sent or stored.
- Native validation is replaced with custom checks so messages stay consistent.
- Name, email, subject and message are required. Email must look like an address. The message must be at least 12 characters.
- Each field has an associated label and an error paragraph. Invalid fields use `aria-invalid="true"` and show a visible error.
- The form status region uses `role="status"` and `aria-live="polite"`.
- A failed submit focuses the first invalid field. A successful check resets the form and reports that nothing was sent or stored.
- There is no backend, email service or local storage of submissions.

## Visual refinements

The site was tightened so it reads more like a designer’s portfolio than a generic template:

- Supporting text was darkened slightly for stronger contrast on the paper background.
- Focus rings now use the rust accent, matching the rest of the identity.
- Section spacing, portfolio cards and image frames keep the existing editorial layout, with clearer hover and dialog presentation for the work.
- Buttons, the close control and form fields share the same border, type and colour language.
- Project imagery keeps a fine rule and paper-deep ground so the printed pieces remain the visual focus.

## Accessibility improvements

- Semantic landmarks, headings and labels are unchanged and extended for the dialog and form errors.
- Project images keep descriptive alternative text in the grid, notes and dialog.
- Keyboard users can open projects, move through the modal, dismiss it, use the mobile menu and complete the form.
- Focus indicators remain visible on links, buttons, fields and the dialog close control.
- The demonstration banner is associated with the form through `aria-describedby`.
- Reduced-motion preferences disable the fade-in, hover transitions and smooth scrolling.
- Tooltips supplement the visible link labels. They are not the only source of meaning.

## Testing results

Testing used a local Python HTTP server and Cursor browser automation with viewport overrides. Checks covered desktop, tablet and mobile, including the Activity 2 breakpoints.

| Viewport | Layout | Modals | Tooltips | Form | Overflow | Result |
| --- | --- | --- | --- | --- | --- | --- |
| 320px | 1-column portfolio, mobile menu | Opens, stacks, Close and Escape work | Hidden | Errors visible, fields stacked | None | Pass |
| 375px | 1-column portfolio, mobile menu | Riverlight Conservancy opened and closed with Close | Hidden | Demonstration banner and errors readable | None | Pass |
| 768px | Mobile layout retained | Available from project links | Hidden | Usable | None | Pass |
| 820px | 2-column portfolio, inline nav | Atelier 14 stacked dialog fitted the screen | Visible on hover | Usable | None | Pass |
| 1024px | 2-column portfolio, inline nav | Available | Visible | Usable | None | Pass |
| 1025px | 3-column portfolio | Available | Visible | Usable | None | Pass |
| 1440px | 3-column portfolio | All six projects opened the correct brief | Hover and keyboard focus | Empty, invalid and valid submits behaved as expected | None | Pass |

Interaction checks:

- All six projects opened a dialog with the matching title, image, category and description.
- Close, Escape and backdrop click each dismissed the dialog.
- Focus returned to the triggering control after close.
- Tab stayed on the Close button while the dialog was open.
- Enter on a focused project title opened the matching dialog.
- Mobile menu Escape still closed the menu and returned focus to the Menu button. Dialog Escape did not steal that focus when the menu was closed.
- Navigation tooltips appeared on hover and keyboard focus at tablet and desktop widths.
- Contact validation reported missing fields, an invalid email and a short message, then accepted a complete demonstration submission without sending data.
- Thumbnail hover scale applied after the fade-in transform was removed.
- `prefers-reduced-motion` disabled animation, transitions and smooth scrolling.
- CSS, JavaScript, fonts, favicon and project images all returned HTTP 200.
- No horizontal overflow appeared at the tested widths.
- Browser checks did not surface missing assets or failed image loads.

Issues found and fixed during testing:

- The thumbnail fade-in used `animation-fill-mode: both` with a transform. After the animation finished, that transform overrode the hover scale. The animation now changes opacity only.
- The Activity 2 Escape handler always focused the mobile menu button. It now runs only when the mobile menu is open, so closing a dialog can restore focus to the project that opened it.

## AI-assisted development decisions and tools used

Cursor with Grok Build was used to review the Activity 1 and 2 files, implement the HTML, CSS and JavaScript for this activity, run the local server, and exercise the pages in the Cursor browser tools.

Decisions made during that assisted work:

- Use the native `<dialog>` element and `showModal()` rather than a custom overlay, so focus trapping, Escape and background inertness come from the browser.
- Keep the existing project notes in the document for no-JavaScript fallback, then hide them when JavaScript is available.
- Show navigation tooltips only from tablet width upwards, because hover and focus tooltips are a poor fit for touch.
- Keep the contact form client-side only, with an explicit demonstration message, rather than simulating a send.
- Prefer colour, shadow and inset underlines over transforms on buttons and navigation, so hover states do not move the layout.

No frontend framework, CSS library or backend service was added. Local verification used `python -m http.server 8080`. Git commits and the GitHub push used the existing `primedecho/AlexStylesPortfolio` remote.
