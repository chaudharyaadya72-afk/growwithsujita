# Grow With Sujita

A lightweight, multi-page digital marketing website built with semantic HTML, modern CSS, and minimal vanilla JavaScript.

## Local preview

1. Run `npm run build`.
2. Run `npm run preview`.
3. Open `http://localhost:4173`.

## Content updates

- Page content and shared layout live in `build.mjs`.
- Design tokens and responsive styles live in `src/styles.css`.
- Navigation, scroll reveals, filtering, and form validation live in `src/site.js`.

## Before public launch

- Replace the placeholder email, phone number, location, and social links.
- Connect the contact form to a form service or server endpoint by setting its `action` and removing the demo submit handler in `src/site.js`.
- Replace demonstration portfolio concepts and testimonial placeholders with approved, verified material.
- Add final canonical domain and analytics/consent tools if required.

The hosted Site is configured by `.openai/hosting.json`; do not change its `project_id`.
