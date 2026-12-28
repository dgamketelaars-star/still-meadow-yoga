# Still Meadow Yoga

A one-page website for a small yoga studio: classes, weekly schedule, reviews and a booking request form. It's a portfolio project; the studio, teacher and reviews are fictional.

**Live demo:** https://yoga1demo.netlify.app/

## What's in it

- **Schedule that books.** Each class in the weekly schedule has a Book button that fills in the class and day in the booking form and moves focus there.
- **Booking form.** The day options follow the chosen class. Labelled fields, inline validation with clear messages, focus moved to the first problem, and a confirmation you can reset.
- **Accessible.** Skip link, semantic landmarks, one `h1`, AA colour contrast, visible focus, 44 px touch targets, a keyboard-friendly mobile menu and support for `prefers-reduced-motion`.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · lucide icons

## Run locally

```bash
npm install
npm run dev      # http://localhost:8080/
npm run build    # production build in dist/
```

Deployed on Netlify from `main`.

## Note

The booking form does not send messages.
