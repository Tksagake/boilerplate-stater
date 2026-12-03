# Supabase Authentication Setup

This starter uses Supabase Auth with Next.js 16 and cookie-based sessions through `@supabase/ssr`.

## Create a project

Create a project in the [Supabase Dashboard](https://supabase.com/dashboard). Copy the Project URL and publishable key from **Project Settings → API** and add them to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

Never expose a secret or service-role key through a `NEXT_PUBLIC_` variable.

## Configure Auth URLs

In **Authentication → URL Configuration**, set the Site URL to your application origin and add `http://localhost:3000/auth/callback` to the allowed redirect URLs. Add your production callback URL before deploying.

The signup flow stores the display name in user metadata and sends email-confirmation links to `/auth/callback`. Configure email confirmation in Supabase Auth to suit your application.

## Implementation

- `src/lib/supabase/client.ts`: browser client.
- `src/lib/supabase/server.ts`: server client for Server Components, Server Actions, and Route Handlers.
- `src/proxy.ts`: refreshes cookie-backed sessions.
- `src/app/auth/callback/route.ts`: exchanges the PKCE code for a session.
- `src/app/dashboard/layout.tsx`: protects dashboard routes with server-verified `auth.getUser()`.

Use `getUser()` or `getClaims()` to verify identity on the server. Do not rely on a user object from an unverified client-side session for authorization.

## Authorization and profiles

Supabase Auth authenticates users; it does not automatically define application roles, organizations, team memberships, billing plans, or permissions. Model those concepts in your own tables, enable Row Level Security on exposed tables, and enforce authorization in server-side code and database policies. Do not use editable `user_metadata` for authorization decisions.

## Local development

```bash
bun install
bun dev
```

Open `http://localhost:3000/auth/sign-up` to create an account.
