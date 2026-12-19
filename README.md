# ClinicHop Client

The client is the Next.js App Router frontend for ClinicHop. Phase 02 serves the design preview at `/` inside the public layout. Other navigation destinations open labeled placeholders while the corresponding features are in development.

With a supported Node.js version and npm, run these commands from this directory.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run lint` to run ESLint, `npm run build` to create a production build, and `npm start` to serve that build. Next.js fetches Inter at build time and serves it with the application.

The app uses JavaScript, Tailwind CSS, shadcn/ui with Base UI, and the `@/*` alias for `src/*`. The public header's theme toggle saves a preference cookie so Next.js can render the selected theme on reload. The API origin in `.env.example` is reserved for later API calls. The preview form shows a local Sonner toast and runs without this setting.

See [PROJECT_ARCHITECTURE.md](../PROJECT_ARCHITECTURE.md) from the full ClinicHop workspace for the route plan and assignment coverage.
