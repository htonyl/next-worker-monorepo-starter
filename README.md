# Next.js + Cloudflare Worker Monorepo Starter

This is a monorepo starter template containing multiple Cloudflare applications managed with Yarn workspaces.

## Repository Structure

```
next-worker-monorepo-starter/
├── apps/
│   ├── next-app/       # Next.js web application (OpenNext + Cloudflare Workers)
│   └── worker/         # Standalone Cloudflare Worker service
├── packages/           # Shared packages (future)
└── package.json        # Root workspace configuration
```

## Apps

### Next.js App (`apps/next-app`)

A [Next.js](https://nextjs.org) application deployed to Cloudflare Workers using [OpenNext](https://opennext.js.org/cloudflare).

**Key files:**
- `apps/next-app/src/` - Next.js application source code
- `apps/next-app/wrangler.jsonc` - Cloudflare Workers configuration
- `apps/next-app/open-next.config.ts` - OpenNext configuration

### Worker App (`apps/worker`)

A standalone Cloudflare Worker for API endpoints, background jobs, webhooks, and more.

**Key files:**
- `apps/worker/src/index.ts` - Worker entry point
- `apps/worker/wrangler.jsonc` - Cloudflare Workers configuration

## Development

Install dependencies for all apps:

```bash
yarn install
```

### Develop Next.js App

Run the Next.js development server:

```bash
yarn dev:next-app
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

You can start editing by modifying `apps/next-app/src/app/page.tsx`.

### Develop Worker App

Run the Cloudflare Worker development server:

```bash
yarn dev:worker
```

The worker will be available at [http://localhost:8787](http://localhost:8787).

Edit `apps/worker/src/index.ts` to modify the worker logic.

## Preview

Preview applications locally on the Cloudflare runtime:

```bash
yarn workspace @next-worker-monorepo-starter/next-app preview
```

## Deployment

Deploy applications to Cloudflare:

```bash
# Deploy Next.js app
yarn deploy:next-app

# Deploy worker app
yarn deploy:worker
```

## Build

Build applications:

```bash
# Build Next.js app
yarn build:next-app

# Build worker app (dry-run deployment)
yarn build:worker
```

## Adding New Apps

To add a new app to the monorepo:

1. Create a new directory in `apps/` (e.g., `apps/new-app`)
2. Add a `package.json` with name `@next-worker-monorepo-starter/new-app`
3. Configure the app with necessary config files
4. Add scripts to root `package.json`:
   ```json
   "dev:new-app": "yarn workspace @next-worker-monorepo-starter/new-app dev",
   "deploy:new-app": "yarn workspace @next-worker-monorepo-starter/new-app deploy"
   ```
5. Run `yarn install` to link the workspace

## Learn More

### Next.js & OpenNext
- [Next.js Documentation](https://nextjs.org/docs)
- [OpenNext Cloudflare Documentation](https://opennext.js.org/cloudflare)

### Cloudflare Workers
- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- [Workers TypeScript Types](https://github.com/cloudflare/workers-types)

### Yarn Workspaces
- [Yarn Workspaces Documentation](https://yarnpkg.com/features/workspaces)
