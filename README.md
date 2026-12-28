# Still Meadow Yoga

A one-page website for a small yoga studio: classes, weekly schedule, reviews and a booking request.

> **Demo website.** The studio, teacher and reviews are fictional. Built as a UX and front-end portfolio project; nothing you enter is sent or stored.

**[▶ View the live demo](https://dgamketelaars-star.github.io/still-meadow-yoga/)**

<p align="center"><img src="docs/preview.jpg" alt="The yoga website on desktop and phone, with the heading Find your balance over a misty meadow" width="860"></p>

## The brief

A small studio needs a site that feels as calm as a class and turns interest into bookings. Visitors should understand the classes, see when they run and book a spot without hunting for a contact form.

## UX decisions

- **Calm, nature-inspired look.** Soft colours, airy spacing and a misty meadow photo set the tone before a word is read.
- **The schedule books.** Every class in the weekly schedule has its own Book button that fills in the class and day in the form and moves focus there.
- **The form prevents mistakes.** The day options follow the chosen class, so you can only request a day the class actually runs.
- **Short path to action.** Hero, classes, schedule and booking follow the order of a visitor's questions: what is it, when is it, how do I join.

## What's in it

- **Classes:** three class types (Hatha, Vinyasa, Yin) with level and length.
- **Weekly schedule:** scannable list with a Book action per class.
- **Booking form:** linked class and day fields, inline validation and a confirmation you can reset.
- **Mobile menu:** keyboard-friendly, closes with Esc and returns focus.

## Quality

- **Accessible:** skip link, semantic landmarks, one `h1` per page, visible keyboard focus, AA colour contrast, 44 px touch targets, labelled form fields and support for `prefers-reduced-motion`.
- **Tested:** 12 end-to-end checks in [`e2e/`](e2e/) run the production build in a real browser with Playwright, on desktop and phone widths. They cover booking straight from the schedule, day options that follow the chosen class, form validation and the confirmation, plus the phone menu and reduced motion, along with keyboard focus, touch target size, horizontal overflow and console errors.
- **Responsive:** designed mobile-first and checked from 390 px phones to 1440 px desktops.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · lucide icons

## Run locally

```bash
npm install
npm run dev      # http://localhost:8080/still-meadow-yoga/
npm run build    # production build in dist/
```

To run the end-to-end tests:

```bash
npx playwright install chromium   # once
npm run build
npm run test:e2e                  # starts a preview server and runs the checks
npm run test:e2e -- <url>         # or test a deployed copy, e.g. the live demo
```

Every push to `main` builds and publishes the site to GitHub Pages through `.github/workflows/deploy.yml`.
