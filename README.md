# BeyondChat

[![CI](https://github.com/ReignnRule11/Beyondchat/actions/workflows/ci.yml/badge.svg)](https://github.com/ReignnRule11/Beyondchat/actions/workflows/ci.yml)

BeyondChat is a connection platform being designed around clarity, meaningful interaction and user safety.

## Current stage

The repository now contains the initial Next.js application foundation and product documentation. This is not yet a live matchmaking service.

### Confirmed product direction

- One integrated platform with distinct Friendship, Dating, Companionship and Communities modes.
- Lagos, Nigeria is the first pilot market.
- Friendship and Companionship are the first pilot modes.
- Dating is deferred until age assurance and safety operations are ready.
- Essential messaging after mutual connection is intended to remain free.
- No coins or pay-per-message in the MVP.

### Initial technical direction

- Next.js App Router, React and TypeScript.
- Tailwind CSS.
- Neon Postgres for persistence.
- Vercel is the intended deployment target, subject to technical review.
- GitHub Actions for lint, type checks, tests and production builds.

Authentication is intentionally not implemented yet. The provider and session architecture must be reviewed by the technical lead before account flows are built. No Neon project, credentials, schema, migrations or production deployment are included in this foundation.

## Local development

Requirements: Node.js 24 LTS or newer supported LTS release and npm.

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local`.
3. Add a Neon pooled connection string to `DATABASE_URL` when database-backed features are introduced.
4. Start the development server: `npm run dev`

Useful checks:

- `npm run lint`
- `npm run typecheck`
- `npm test`
- `npm run build`

Never commit `.env.local`, database credentials or production secrets.

## Documentation

See the `docs/` directory for the product requirements, architecture and authorization blueprint, safety readiness plan, Lagos research kit, user flows, globalization foundation and go-to-market strategy.
