# Next + Worker Monorepo Starter Dashboard

A modern, full-featured admin dashboard, built with Next.js 15, shadcn/ui, Tremor, and TanStack Query.

## Features

### 1. Customer Management
- **Users**: View and manage users
- **User Details**: Edit user information

### 2. Role-Based Access Control
- **Super Admin**: Full access including admin user management
- **Admin**: Manage content and approve submissions
- **Viewer**: Read-only access

## Getting Started

### Prerequisites
- Node.js 18+ and Yarn
- A deployed worker (backend)

### Installation

1. Install dependencies:
```bash
cd apps/next-app
yarn install
```

2. Configure environment variables:
Create a `.env.local` file:
```bash
NEXT_PUBLIC_API_URL=http://localhost:8787  # or your deployed worker URL
```

3. Start the development server:
```bash
yarn dev
```

The app will be available at `http://localhost:3000`.

### Initial Setup

1. First, ensure your backend worker has the necessary secrets configured in `wrangler.jsonc`:
```bash
# Set the admin setup secret
npx wrangler secret put ADMIN_SETUP_SECRET

# Set the JWT signing secret
npx wrangler secret put JWT_SECRET
```

2. Create the first super admin using the setup script:
```bash
# From the project root
export API_URL="http://localhost:8787"  # or your deployed URL
export ADMIN_SETUP_SECRET="your-secret-here"
yarn tsx scripts/setup-super-admin.ts
```

3. Login to the dashboard using the credentials you just created.

## Project Structure

```
apps/next-app/
├── src/
│   ├── app/
│   │   ├── (authenticated)/     # Protected routes
│   │   │   ├── page.tsx         # Dashboard
│   │   │   ├── customers/       # Customer management
│   │   │   └── settings/        # Admin settings
│   │   ├── login/               # Login page
│   │   ├── layout.tsx           # Root layout
│   │   └── providers.tsx        # React Query provider
│   ├── components/
│   │   ├── ui/                  # shadcn/ui components
│   │   ├── layout/              # Layout components
│   │   └── data-table.tsx       # Reusable data table
│   └── lib/
│       ├── api-client.ts        # API wrapper
│       ├── auth-context.tsx     # Authentication context
│       ├── types.ts             # TypeScript types
│       └── utils.ts             # Utility functions
└── public/                      # Static assets
```

## Tech Stack

- **Framework**: Next.js 15 (React 19)
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Charts**: Tremor
- **Data Fetching**: TanStack Query (React Query)
- **Forms**: React Hook Form + Zod
- **Authentication**: Custom JWT-based auth
- **Deployment**: Cloudflare Pages (static build)

## Deployment

### Cloudflare Pages

1. Build the application:
```bash
yarn build
```

2. Deploy to Cloudflare Pages:
```bash
npx wrangler pages deploy .next/static
```

Or connect your repository to Cloudflare Pages for automatic deployments.

### Environment Variables

Make sure to set the following environment variable in your Cloudflare Pages settings:
- `NEXT_PUBLIC_API_URL`: Your deployed worker URL

## API Endpoints

The dashboard communicates with the following backend endpoints:

### Authentication
- `POST /admin/auth/setup` - Initial super admin setup
- `POST /admin/auth/login` - Login
- `GET /admin/auth/me` - Get current user
- `POST /admin/auth/refresh` - Refresh token
- `POST /admin/auth/logout` - Logout

### Customer Management
- Users: CRUD at `/admin/users` and `/admin/users/:lineId`

### Admin Users (Super Admin Only)
- Full CRUD at `/admin/admin-users`

## Security

- JWT-based authentication with httpOnly cookies
- Role-based access control (RBAC)
- Protected routes with automatic redirection
- Secure password hashing (bcrypt) on the backend
- Environment-based secrets management

## Development

### Adding New Pages

1. Create a new page in `src/app/(authenticated)/[your-route]/page.tsx`
2. Add the route to the sidebar in `src/components/layout/app-sidebar.tsx`
3. Create necessary API client methods in `src/lib/api-client.ts`

### Adding New Components

Use shadcn/ui CLI to add new components:
```bash
npx shadcn@latest add [component-name]
```

## License

MIT

