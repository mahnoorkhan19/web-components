# Task 2 (Easy): Interactive Web Components — "UI Kit"

## Objective
Build a set of dynamic, reusable UI features/components on a single showcase page, demonstrating DOM manipulation, state handling, accessibility basics, and event-driven interaction patterns in vanilla JavaScript.

## Components Included
1. **Tabs** — switchable content panels with active-state styling
2. **Accordion** — expandable FAQ items (single-open behavior, animated height)
3. **Modal dialog** — overlay with backdrop click, `Escape` key, and confirm/cancel actions
4. **Carousel** — auto-playing image slider with prev/next controls, dot navigation, and pause-on-hover
5. **Live form validation** — real-time field validation (name, email, password) with inline error messages
6. **Toast notifications** — dismissible success/error/info toasts, auto-expire after 3s
7. **Star rating widget** — hover preview + click-to-select rating

All components also respect a global dark-mode toggle (persisted via `localStorage`).

## Tech Stack
Plain HTML5, CSS3, and vanilla JavaScript — no frameworks, no dependencies.

## File Structure
```
task2-web-components/
├── index.html   # Markup for all 7 component demos
├── style.css    # Component styling + dark theme
└── script.js    # All component logic, isolated per feature
```

## How to Run
```bash
cd task2-web-components
python3 -m http.server 8000
# visit http://localhost:8000
```
Or simply double-click `index.html`.

## Key Implementation Notes
- Each component is self-contained in `script.js` — no shared global state beyond the DOM itself, which keeps the code easy to extract into separate files/components later.
- Form validation uses a small `validators` map (`{ fieldName: (value) => true | errorMessage }`) so new fields can be added without touching the submit handler.
- The accordion uses a CSS `max-height` transition rather than `height: auto`, since `auto` cannot be animated directly.
