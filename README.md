# ForeCast

**Your Trusted Weather Forecast** • a full-stack weather app built for the [Frontend Mentor Weather app challenge](https://www.frontendmentor.io/challenges/weather-app-K1FhddVm49), extended with accounts and saved favourite locations.

<div align="center">
  <a href="https://tanstack.com/start/latest">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/Tanstack%20Start.svg?theme=green&amp;logo=tanstack&amp;mode=dark">
      <img alt="badge" src="https://shieldcn.dev/badge/Tanstack%20Start.svg?theme=green&amp;logo=tanstack&amp;mode=light">
    </picture>
  </a>
  <a href="https://react.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/React.svg?variant=branded&amp;brand=react">
      <img alt="React" src="https://shieldcn.dev/badge/React.svg?variant=branded&amp;brand=react&amp;mode=light">
    </picture>
  </a>
  <a href="https://www.typescriptlang.org/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/TypeScript.svg?brand=typescript&amp;mode=dark">
      <img alt="TypeScript" src="https://shieldcn.dev/badge/TypeScript.svg?brand=typescript&amp;mode=light">
    </picture>
  </a>
  <a href="https://tailwindcss.com/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/Tailwind%20CSS.svg?brand=tailwindcss&amp;mode=dark">
      <img alt="Tailwind CSS" src="https://shieldcn.dev/badge/Tailwind%20CSS.svg?brand=tailwindcss&amp;mode=light">
    </picture>
  </a>
</div>

![](./public/screenshot.png)

<details>
<summary>Table of Contents</summary>

- [What This Does](#what-this-does)
- [Demo](#demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Setup](#setup)
  - [Scripts](#scripts)
- [How It Works](#how-it-works)
- [What I Learned](#what-i-learned)
- [Future Ideas](#future-ideas)
- [License](#license)
- [Acknowledgements](#acknowledgements)

</details>

## What This Does

ForeCast turns [Open-Meteo](https://open-meteo.com/) data into a clean dashboard: current conditions, a 7-day forecast, and an hourly breakdown for any location you search for or share via your browser's geolocation. No API key is needed for weather data.

It goes beyond the challenge brief with real user accounts: email/password sign-up, one-time-code email verification, password reset, profile settings, and up to 10 saved favourite locations per verified user.

## Demo

- **Live site:** https://forecast.web.id/

## Features

- **Location search** with autocomplete results from Open-Meteo's geocoding API, plus a "use my location" button backed by the Geolocation API (with a polyfill fallback)
- **Current weather**: temperature, condition icon, feels-like temperature, humidity, wind speed, and precipitation
- **7-day daily forecast** with high/low temperatures and weather icons
- **Hourly forecast** with a day selector to step through the week
- **Metric / Imperial toggle** for temperature, wind speed, and precipitation
- **Accounts**: sign up, sign in, email OTP verification, password reset
- **Favourite locations**: save, list, and remove up to 10 locations (requires a verified email)
- **Account settings**: update profile details, change email (OTP-verified), change password
- Responsive layout, keyboard-accessible controls, visible focus states, and loading/error/empty states

## Tech Stack

| Layer               | Tech                                                            |
| ------------------- | --------------------------------------------------------------- |
| Framework           | TanStack Start + React 19 (TanStack Router, Query, Form, Store) |
| Styling             | Tailwind CSS v4 (container queries, CSS logical properties)     |
| UI primitives       | React Aria Components, Base UI, Lucide icons                    |
| Auth                | Better Auth (email/password + `emailOTP` plugin)                |
| Database            | Neon Postgres + Drizzle ORM                                     |
| Transactional email | Resend + React Email                                            |
| Validation          | Zod                                                             |
| Dates & time zones  | Luxon                                                           |
| Tooling             | Vite 8, TypeScript 7, Biome, pnpm                               |
| Hosting             | Cloudflare Workers via Wrangler                                 |

## Getting Started

### Prerequisites

- **Node.js 22.12+** (minimum required by TanStack Start)
- **pnpm 12.5.1** (pinned via `packageManager` in `package.json`; run `corepack enable` if needed)
- A **Neon Postgres** database and its connection string
- A **Resend** account and API key (for OTP emails)
- Optional, for deployment: a Cloudflare account with Wrangler authenticated

### Setup

1. Clone the repository

   ```bash
   git clone git@github.com:forceclosee/weather-app.git
   ```

2. Go to the project directory

   ```bash
   cd weather-app
   ```

3. Install dependencies

   ```bash
   pnpm install
   ```

4. Rename `.env.example` to `.env` in the project root and add the environment variable

5. Apply the database migrations

   ```bash
   pnpm db:migrate    # applies migrations in src/db/migrations
   ```

6. Start the dev server

   ```bash
   pnpm dev           # http://localhost:3000
   ```

To preview the OTP email template locally:

```bash
pnpm email:dev        # http://localhost:5000, templates live in src/emails
```

### Scripts

| Command                         | Purpose                                              |
| ------------------------------- | ---------------------------------------------------- |
| `pnpm dev`                      | Start the Vite dev server on port 3000               |
| `pnpm build` / `pnpm preview`   | Build and preview the production bundle              |
| `pnpm deploy`                   | Build and deploy to Cloudflare Workers with Wrangler |
| `pnpm db:generate`              | Generate Drizzle migrations from the schema          |
| `pnpm db:migrate`               | Apply pending migrations                             |
| `pnpm db:push` / `pnpm db:pull` | Push schema to / pull schema from the database       |
| `pnpm db:studio`                | Open Drizzle Studio                                  |
| `pnpm email:dev`                | Preview React Email templates on port 5000           |
| `pnpm check`                    | Run Biome checks (lint + format)                     |
| `pnpm fix`                      | Auto-fix Biome issues                                |

## How It Works

- **Third-party APIs are proxied through server functions.** Weather (`src/utils/weather.functions.ts`), geocoding, and reverse geocoding run as TanStack Start `createServerFn` handlers; responses are validated with Zod so the client only ever sees typed, clean data. TanStack Query wraps these calls with caching, loading, and error states.
- **Units are pushed down to the API.** The chosen unit system is translated into Open-Meteo query parameters (`temperature_unit`, `wind_speed_unit`, `precipitation_unit`) rather than converted on the client.
- **Session-aware routing.** The root route loads the Better Auth session; protected routes (`_profile/dashboard`, `_profile/settings`) redirect unauthenticated users to `/login?redirect=...`.
- **OTP email flows.** Better Auth's `emailOTP` plugin triggers Resend emails for verification, sign-in, password reset, and email change, rendered from a single React Email template (`src/emails/otp-email.tsx`).
- **Favourite limits are enforced in the database.** `addFavouriteLocation` runs a transaction with a per-user advisory lock (`pg_advisory_xact_lock`) and inserts only when the user has fewer than 10 favourites, so concurrent requests can't exceed the cap. Expected failures come back as discriminated unions (`{ ok: true } | { ok: false, reason }`) rather than thrown errors.
- **Accessibility is built in, not bolted on.** The UI is composed from accessible primitives (React Aria Components, Base UI) and small hooks for roving tab index, outside-click dismissal, scroll locking, and focus trapping.
- **Deployment.** `pnpm deploy` builds the app and ships it to Cloudflare Workers using `wrangler.jsonc`.

## What I Learned

- Sending one-time-code (OTP) emails with Resend, wired through Better Auth's `emailOTP` plugin and rendered with React Email.
- Using database transaction queries to enforce the per-user favourites limit safely under concurrent requests (`pg_advisory_xact_lock`).

## Future Ideas

- [ ] Add automated tests (Zod schema unit tests and server-function integration tests) — there's no test script yet
- [ ] Surface the favourites list more prominently (e.g. quick-switch on the dashboard)
- [ ] Add more forecast detail (UV index, sunrise/sunset) behind a secondary panel

## License

MIT © 2026 Force Close — see [LICENSE](./LICENSE).

## Acknowledgements

- Challenge brief and designs: [Frontend Mentor Weather app challenge](https://www.frontendmentor.io/challenges/weather-app-K1FhddVm49) (original brief kept in [`.docs/README.md`](./.docs/README.md))
- Weather and geocoding data: [Open-Meteo](https://open-meteo.com/)
- Reverse geocoding: [Big Data Cloud](https://www.bigdatacloud.com/)
- Weather icon by me with inspiration from [Open Weather](https://openweathermap.org/api/weather-conditions) with [mapping from WMO code by Leo Ueno](https://gist.github.com/stellasphere/9490c195ed2b53c707087c8c2db4ec0c)
- Base cloud [Image by starline on Magnific](https://www.magnific.com/free-vector/line-style-clouds-set-eight_17819629.htm#fromView=keyword&page=1&position=41&uuid=3a11196f-b107-418e-bfe9-fa44f2060fab&track=ais_hybrid&query=Cloud+svg)
- Base lightning, snow, and wind from [SVG Repo](https://www.svgrepo.com/)
- Fonts: Bricolage Grotesque and DM Sans via [Fontsource](https://fontsource.org/)

---

_Last reviewed: December 2026_
