# Portfolio — Rohith Reddy G

Production-grade developer portfolio built with **Next.js 14**, **Tailwind CSS**, and **GitHub Actions** — auto-deployed to **GitHub Pages**.

> Every push to `main` rebuilds the site, pulling fresh profile data, repos,
> and activity from the GitHub API. A daily cron job keeps it in sync even
> without code changes.

## Tech Stack

| Layer           | Technology                          |
|-----------------|-------------------------------------|
| Framework       | Next.js 14 (App Router, SSG)        |
| Styling         | Tailwind CSS 3.4                    |
| Language        | TypeScript                          |
| Data Source     | GitHub REST API v3 (build-time)     |
| CI / CD         | GitHub Actions → GitHub Pages       |
| Hosting         | GitHub Pages (free, global CDN)     |

## Getting Started

### Prerequisites
- **Node.js 20+** and **npm**

### Local Development

```bash
# 1. Clone the repo
git clone https://github.com/<your-username>/<repo>.git
cd <repo>

# 2. Install dependencies
npm install

# 3. Start dev server (hot reload)
npm run dev
```

The site is now running at **http://localhost:3000**.

### Production Build

```bash
npm run build    # outputs static files to ./out
npm start        # serve the built output locally
```

## Project Structure

```
├── .github/workflows/
│   └── deploy.yml          # CI/CD pipeline (build + deploy to GH Pages)
├── src/
│   ├── app/
│   │   ├── globals.css     # Tailwind + global styles
│   │   ├── layout.tsx      # Root layout, metadata, fonts
│   │   └── page.tsx        # Main page (composes all components)
│   ├── components/
│   │   ├── Hero.tsx           # Avatar, name, stats, CTA
│   │   ├── LanguageChart.tsx  # Language bar + legend
│   │   ├── RepoCard.tsx       # Repository card with topics
│   │   ├── ActivityTimeline.tsx # Recent GitHub events
│   │   └── Footer.tsx         # Footer with links
│   └── lib/
│       └── github.ts          # GitHub API fetching (runs at build time)
├── next.config.mjs          # Static export config
├── tailwind.config.ts       # Theme + custom colors
├── tsconfig.json
└── README.md
```

## Deployment

### Automatic (via GitHub Actions)

1. Push this repository to GitHub.
2. In your repo, go to **Settings → Pages**.
3. Set **Source** to **GitHub Actions** (not "Deploy from a branch").
4. The workflow runs automatically on every push to `main` and daily at 06:00 UTC.

Your site will be live at:
```
https://<your-username>.github.io/<repo-name>/
```

### Manual Trigger

You can also trigger a rebuild manually from the **Actions** tab:
**Actions → Build & Deploy → Run workflow**.

## Keeping the Site in Sync

The site is **statically generated at build time**, which means data is fetched from the GitHub API when `npm run build` runs. To keep the profile data fresh:

| Mechanism        | When it runs                          |
|------------------|---------------------------------------|
| Push to main     | Any code change triggers a full rebuild |
| Cron schedule    | Daily at 06:00 UTC (even with no code changes) |
| Manual trigger   | Via Actions tab "Run workflow"         |

This ensures repositories, stars, languages, and activity are always up to date.

## Environment Variables

| Variable        | Required | Description                                     |
|-----------------|----------|-------------------------------------------------|
| `GITHUB_TOKEN`  | Optional | Automatically provided by GitHub Actions. Raises API rate limit from 60/hr to 5,000/hr. |

## Performance

- **Fully static output** — no server required, served from GitHub's global CDN.
- **Zero client-side JavaScript** — all data is fetched at build time.
- **Optimized bundle** — Next.js tree-shakes unused code automatically.
- **Lighthouse-optimized** — dark theme, responsive, semantic HTML.

---

Built with Next.js 14 · Tailwind CSS · GitHub Pages
