# Trace

Subscription tracker that finds what you pay for, warns you before renewals and shows it all in one place. This monorepo holds the website, its API and the mobile app.

**Live site:** https://sub-website-seven.vercel.app

![Trace website: feature cards for subscriptions, alerts and savings](docs/screenshots/features.jpg)

| Trace for Chrome | What it does |
| --- | --- |
| ![Chrome extension section with example data](docs/screenshots/chrome-extension.jpg) | ![Feature overview](docs/screenshots/what-it-does.jpg) |

Related projects: [trace-web](https://github.com/lena-khn/trace-web), the dashboard, and [trace-extension](https://github.com/lena-khn/trace-extension), the Chrome extension.

## Layout

- **apps/website** — Next.js website and API (onboarding, privacy policy, contact). Web only.
- **apps/mobile** — Expo + React Native app (iOS and Android).
- **packages/shared** — Platform-independent code only (`@trace/shared`).
- **packages/subscription-scanner** — Server-side email scanner. Never imported by mobile.

## Rule

Website code and mobile code never import each other. They share code only through `packages/shared`.

## Scripts

- `npm run dev:website` — run the Next.js website
- `npm run build:website` — production build for the website
- `npm run lint` — lint the website
- `npm run dev:mobile` — start the Expo mobile app
