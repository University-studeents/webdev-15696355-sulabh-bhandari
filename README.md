# Community Wellbeing Hub

## Running the website

1. Install Node.js if it is not already available.
2. Run `node server.js` from this folder.
3. Visit `http://127.0.0.1:8000`.

No npm packages or build step are required. The API needs the Node server; opening `index.html` directly will not submit forms.

## Project structure

- `index.html` - semantic page structure and content
- `css/style.css` - design tokens, layout, components and responsive styles
- `js/script.js` - directory filters, search, navigation, dialog and form validation
- `server.js` - local static server and form-validation API
- `tests/server.test.js` - built-in Node.js API tests
- `assets/images/` - local image asset directory
- `assets/icons/` - local icon asset directory
- `evidence/screenshots/` - testing screenshots can be stored here

## Demonstration notice

All organisations, events and user-facing outcomes are fictional. Booking, contact and feedback forms send JSON to the local API on `127.0.0.1`. It validates each request, responds with a demo confirmation, and immediately discards the data; it does not save, log or forward submissions. No real event place is reserved and no real service receives an enquiry. The server binds to loopback only. Use fictional details, never real or sensitive information, and do not deploy this demo server publicly.

## Implemented functionality

- Responsive navigation and active section indicators
- Service and event search with category filters
- Accessible event booking dialog
- Client-side and server-side validation for booking, contact and feedback forms
- Local API submission and confirmation feedback; no persistence
- FAQ accordion
- Keyboard-visible focus states and reduced-motion support
- Responsive layouts for mobile, tablet and desktop

## Testing checklist

- [ ] Run `node --test`
- [ ] Start with `node server.js` and submit valid and invalid forms
- [ ] Open at 320px, 375px, 430px, 768px, 1024px and 1440px widths
- [ ] Verify no horizontal overflow
- [ ] Open and close the mobile navigation with keyboard and pointer
- [ ] Search and filter services and events
- [ ] Register for an event and test empty, invalid and valid form values
- [ ] Submit valid and invalid contact and feedback forms
- [ ] Open and close every FAQ item
- [ ] Navigate all sections using the skip link and keyboard
- [ ] Test with browser zoom at 200%
- [ ] Test with `prefers-reduced-motion`
- [ ] Follow the real Narrator and participant procedure in [tests/manual-testing-guide.md](./tests/manual-testing-guide.md)

## Checks run

Browser checks were run on 2026-12-08 using Playwright. No horizontal overflow was found at 320px, 375px, 430px, 768px, 1024px or 1440px. Keyboard checks covered the skip link, mobile navigation, filters, booking dialog focus, Escape dismissal and focus return. Booking, contact and feedback submissions reached the local API and showed its confirmation messages; no browser console errors were observed.

`node --test tests/server.test.js` passed 3 tests covering static serving, valid submissions, validation errors, unsupported request types, malformed/oversized bodies, and keeping project notes private. The server does not persist or log submitted form data.

An axe-core 4.10.3 scan using WCAG 2.0/2.1/2.2 A and AA tags reported 0 violations (27 passing rules on the main page; 20 on the open booking dialog). It marked 28 main-page contrast checks incomplete because it could not determine contrast over gradients, overlays or decorative symbols. A manual calculation of selected text/background color pairs measured 4.73:1 to 13.42:1; this was not an exhaustive contrast audit. These are automated and spot checks, not a formal WCAG conformance audit.

No human-participant usability study or actual screen-reader session was completed. Windows Narrator did not expose a usable window in this session. The browser accessibility tree and labels were inspected, but those checks do not replace spoken-output testing with a screen reader or testing with real participants. A blank, unfilled procedure is provided in [tests/manual-testing-guide.md](./tests/manual-testing-guide.md); do not report those studies as completed until you have performed them and recorded genuine results.

## Accessibility checks

Perform a keyboard-only pass, use a screen reader to verify page landmarks and form labels, run an automated accessibility scan, inspect text and control contrast, verify touch target sizes, and check that status messages are announced. Any results should be recorded by you as genuine testing evidence; this prototype does not invent them.

## Main JavaScript components

- `renderServices()` and `renderEvents()` generate card markup from data arrays
- `filterServices()` and `filterEvents()` combine text search and category filters
- `setupFilters()` handles accessible filter button state
- `validateField()` provides inline HTML and email validation
- `postToLocalApi()` sends validated form data to the local server
- `openBooking()` uses a native modal dialog
- `IntersectionObserver` powers reveal and navigation state effects

## Main HTML and CSS components

The HTML uses semantic landmarks, sections, articles, labelled forms and native controls. The CSS uses custom properties for colours and spacing, reusable buttons and cards, and breakpoints for tablet and mobile layouts. The server uses Node.js built-ins only and intentionally has no database.
