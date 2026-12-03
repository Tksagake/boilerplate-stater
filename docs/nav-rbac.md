# Navigation Visibility and Authorization

Navigation filtering is a presentation concern only. Hiding a link does not protect a route or data.

## Current implementation

`src/hooks/use-nav.ts` returns configured navigation groups unchanged. It intentionally does not infer roles, organizations, or permissions from Supabase Auth user metadata.

## Adding application-specific access rules

1. Define roles and memberships in your application's database schema.
2. Enable Row Level Security on exposed tables and write policies for each access pattern.
3. Verify the signed-in user on the server using `supabase.auth.getUser()` or `getClaims()`.
4. Enforce permissions in Server Components, Server Actions, and Route Handlers.
5. Add client-side navigation filtering only as a convenience, using trusted role data fetched from your application.

Do not use user-editable `user_metadata` as an authorization source. Use server-managed `app_metadata` claims or database-backed role and membership records.
