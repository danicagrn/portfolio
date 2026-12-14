# Danica Green Portfolio: Design System (PD3)

Design system for the portfolio in the `PD3` folder. The colours, fonts and components are reused from PD2. PD3 adds the Hospital Triage page and a hamburger menu on every page. Everything new is listed under [Changes in PD3](#changes-in-pd3).

## Site structure 

| File | Page | Contents |
| --- | --- | --- |
| `index.html` | Resume | Highlights, featured project link, other technologies, education, volunteer, school activities |
| `yatzy.html` | Yatzy Game | Overview, screenshots, technologies, architecture, REST API, game flow, game design system, challenges |
| `triage.html` | Hospital Triage App | Overview, screenshots, technologies, architecture and ERD, queue logic, REST API, design decisions, challenges, local setup |
| `styles.css` | All pages | One shared stylesheet |
| `menu.js` | All pages | Opens and closes the hamburger menu |
| `images/` | Yatzy, Triage | Screenshots and the database diagram |

## 1. Colours 

All colours are CSS custom properties defined on `:root` in `styles.css`.

| Token | Hex | Usage |
| --- | --- | --- |
| `--primary` | `#0B6B4B` | Navigation bar, links, section headings, card left border |
| `--primary-dark` | `#12332A` | Header and footer background, code blocks, nav hover |
| `--accent` | `#F2A541` | Heading underline, badges, tagline, focus outline |
| `--bg` | `#F7FAF8` | Page background |
| `--surface` | `#FFFFFF` | Cards and tables |
| `--text` | `#2B2F2E` | Body text |
| `--muted` | `#5F6B66` | Dates, intro text |
| `--border` | `#D5E3DC` | Card, table and chip borders |
| `--surface-tint` | `#EEF5F1` | Table headers, tag chips, inline code |

## 2. Typography
 
| Role | Font | Token |
| --- | --- | --- |
| Headings | Inter, Arial, sans-serif | `--font-heading` |
| Body text | Inter, Arial, sans-serif | `--font-body` |
| Dates and notes | Inter, Arial, sans-serif | `--font-dates-notes` |
| Code  | System monospace stack (`ui-monospace`, Consolas, Menlo) | `--font-code` |
 
Inter weights loaded: 400, 600, 700.

## 3. Components
 
| Component | Class | Notes |
| --- | --- | --- |
| Card | `.card` | White box, 5 px green left border, 12 px radius |
| Badge | `.badge` | Orange pill, used for status labels such as "In progress" |
| Navigation | `.site-nav` | Green bar with a brand link and a hamburger button (see [Hamburger menu](#hamburger-menu)) |
| Flex grid | `.grid` | Wrapping cards, each at least 280 px wide |
| Stack | `.stack` | Cards in a single column |

## Changes in PD3
 
PD3 adds **no new colours and no new fonts**. Every colour and font token in sections 1 and 2 is unchanged. The changes are components and behaviour.
 
### Hamburger menu
The old navigation bar (a row of links that became a column on phones) is replaced by a hamburger menu on every page and every screen size. The bar stays green and sticks to the top of the window once JavaScript is running. The panel lists the portfolio pages first, then the sections of the page you are on.
 
| Part | Class / attribute | Notes |
| --- | --- | --- |
| Bar | `.nav-bar` | Flex row, same 1000 px width as the page content |
| Brand link | `.nav-brand` | "Danica Green", links to the resume page |
| Button | `.nav-toggle` | Outlined white button with the word "Menu"; has `aria-expanded` and `aria-controls` |
| Icon | `.nav-toggle__icon` | Three CSS bars that turn into an X when open (no image or icon font) |
| Panel | `.nav-menu`, `.is-open` | Dark green dropdown (`--primary-dark`); full width on phones |
| Group label | `.nav-menu__heading` | "Portfolio pages" and "On this page" |
| Page link | `.site-nav__page` | Orange, as in PD2 |
| Current page | `a[aria-current="page"]` | White text, bold, orange bar on the left |
 
How it behaves (`menu.js`):
- Click the button to open or close. Clicking a link or anywhere outside also closes it.
- **Esc** closes the menu and puts focus back on the button.
- Tabbing out of the menu closes it.
- Progressive enhancement: a one-line script in each `<head>` adds the `js` class to `<html>`. Without JavaScript the panel stays open as a plain list of links, so the site is still fully navigable.
 
### Other new or updated styles
 
| Item | Class / rule | Purpose |
| --- | --- | --- |
| Spacing helper | `.spaced` | Adds 1.2 rem above a block that follows another block, so pages need no inline styles |
| Pre spacing | `.card + pre`, `.section > pre`, `.gallery + pre` | Keeps code blocks from touching the block above |
| Reduced motion | `@media (prefers-reduced-motion: reduce)` | Turns off the menu icon animation for people who ask for less motion |
| Scroll offset | `.section`, `#main-content` | `scroll-margin-top` raised to 4.5 rem so headings clear the sticky menu bar |
| Steps text | `.steps li > span` | Step text is wrapped in a `<span>` so bold text and code stay on one line next to the number |
 
### Existing components reused on the Hospital Triage page
Cards, featured card, badges, tag chips, tables, code blocks, numbered steps, gallery and figures are all reused as they are. The queue rules use `.steps` because they are a real sequence.
 
### Resume page
The Featured Projects section now holds two featured cards (Hospital Triage and Yatzy). Five new cards were added to Other Technologies: AJAX, PostgreSQL, ORM, MongoDB and NoSQL, and ACID and transactions.
 
### Accessibility
- The menu button reports its state with `aria-expanded`, and the panel's two lists are named with `aria-labelledby`.
- The current page is marked with `aria-current="page"`.
- Visible focus outline on the button and links (white on the green bar).
- Esc closes the menu.
 
## Changes in PD2 (kept for history)
 
### New design tokens
- `--surface-tint` colour and `--font-code` font stack (see above).
 
### New components
 
| Component | Class | Purpose |
| --- | --- | --- |
| Featured card | `.card--featured` | Card with an orange left border, used for the Yatzy project |
| Green badge | `.badge--green` | Second badge colour so two badges can sit together |
| Tag chips | `.tags` / `.tag` | Short technology labels |
| Table | `.table` in `.table-wrap` | Technologies and API reference; scrolls sideways on small screens |
| Code | `code`, `pre` | Inline code and dark code blocks |
| Numbered steps | `.steps` | Game turn sequence (a real sequence, so numbering is meaningful) |
| Colour swatches | `.swatches` / `.swatch` | Shows the Yatzy game palette |
| Figure / gallery | `.figure`, `.figure--narrow`, `.gallery` | Captioned screenshots; images keep natural size and never stretch |
| Section intro | `.section-intro` | Short paragraph under a heading, limited to 70 characters wide |
| Skip link | `.skip-link` | Hidden until focused, jumps past navigation |
| Page link | `.site-nav__page` | Orange nav link that goes to the other page instead of a section |
| Back link | `.back-link` | "Back to resume" link at the end of the Yatzy page |
 
### Accessibility
- Visible `:focus-visible` outline on links.
- Sections use `aria-labelledby`, and the nav has `aria-label`.
- Nav links jump straight to their section (no smooth scrolling), with `scroll-margin-top` so headings are not flush with the window edge.
 
 
## 4. Yatzy game design system
 
The Yatzy game keeps its own palette and fonts (Lagoon, Bone, Pip Red, Brass; Bricolage Grotesque and Atkinson Hyperlegible). It is documented in the Yatzy README and summarized in the portfolio's Yatzy section. The Hospital Triage app uses its own design system from Lab 10 inside the app; the portfolio page documents the app with the portfolio design system above. Its colours are not mixed into the portfolio tokens above, except as swatches that show the game palette.