# Lucas Dunhão — Portfolio

Static portfolio site for `ldunhao.github.io` featuring a Home page (`/`) and a Dev Setup & Toolkit catalog (`/setup`) in PT-BR and EN.

## Stack

- Vite + React + TypeScript
- pnpm 10, Node 24
- Tailwind CSS v4 (strict 4-color Paper token palette) + shadcn/ui Sheet
- Motion (`motion/react`) with full `prefers-reduced-motion` support
- React Router (`BrowserRouter` with `404.html` SPA fallback)
- Self-hosted Fontsource variable fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`)
- ESLint, Vitest + Testing Library

## Scripts

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm preview
```

## Refreshing the `/setup` content snapshot

The `/setup` file drawer serves a committed snapshot of `~/Templates/orca-dev-flow-bots` under `content/orca-dev-flow-bots/`. To refresh it manually:

```bash
rsync -a --delete --exclude .git ~/Templates/orca-dev-flow-bots/ content/orca-dev-flow-bots/
```

Before committing a refresh, confirm no absolute home paths or personal emails appear in the repo.

## GitHub Pages deployment

Pushes to `main` run `.github/workflows/deploy.yml`, which executes `lint`, `typecheck`, `test`, `build`, verifies `dist/404.html`, and deploys `dist/` to GitHub Pages.

**One-time repository setting:** in GitHub → Settings → Pages → Build and deployment, set **Source** to **GitHub Actions**.

## Repository link visibility flag

Links to upcoming public repositories (`Ver no GitHub ↗` on the Second Brain card and `GitHub ↗` in the `/setup` file drawer) are controlled by a single flag in `src/config/site.ts`:

```ts
export const siteConfig = {
  showGithubRepoLinks: false,
} as const
```

Set `showGithubRepoLinks: true` once the repositories are public (and verify the URLs in `src/data/profile.ts`).
