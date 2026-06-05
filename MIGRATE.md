# Migrate: create `users` table

This project uses InsForge for backend services. Create the application-level `users` table so the sign-in/sign-up API routes can persist user data.

SQL migration (Postgres):

```sql
-- db/create_users.sql
CREATE TABLE IF NOT EXISTS public.users (
  id TEXT PRIMARY KEY,
  name TEXT,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
```

How to apply:

- Preferred (InsForge dashboard):
  1. Open your InsForge project dashboard.
  2. Open SQL editor and run the contents of `db/create_users.sql`.

- Using psql (local or remote):
  1. Ensure `DATABASE_URL` is set to your InsForge Postgres connection string.
  2. Run:

```powershell
psql "$env:DATABASE_URL" -f db/create_users.sql
```

- Using `psql` on Windows (PowerShell):

```powershell
$env:DATABASE_URL = "postgres://user:pass@host:5432/dbname"
psql $env:DATABASE_URL -f db/create_users.sql
```

Notes:
- The `id` column uses the InsForge `auth.users(id)` user identifier. If you prefer to use a serial integer primary key, adjust the schema and the insertion code accordingly.
- After creating the table, sign-ups/sign-ins will attempt to insert rows (the API routes handle insert errors gracefully).

If you want, I can scaffold an InsForge migration or run the migration for you if you provide DB access (or grant CLI access).