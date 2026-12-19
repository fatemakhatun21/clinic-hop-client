# ClinicHop Client

The client is the Next.js App Router frontend for ClinicHop. Phase 01 serves a temporary brand and design-system preview at `/`.

With a supported Node.js version and npm, run these commands from this directory.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run lint` to run ESLint, `npm run build` to create a production build, and `npm start` to serve that build. Next.js fetches Inter at build time and serves it with the application.

The app uses JavaScript, Tailwind CSS, shadcn/ui with Base UI, and the `@/*` alias for `src/*`. The API origin in `.env.example` is a public setting reserved for later API calls. The preview form shows a local Sonner toast and runs without this setting.

See [PROJECT_ARCHITECTURE.md](../PROJECT_ARCHITECTURE.md) from the full ClinicHop workspace for the route plan and assignment coverage.
