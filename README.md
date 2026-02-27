# vibenotes

A minimalist notes app. Less, but better.

Built with Next.js, Supabase, and Tailwind CSS. Designed with Swiss typography, Teenage Engineering aesthetics, and Dieter Rams principles.

## Setup

### 1. Create a Supabase project

Go to [supabase.com](https://supabase.com) and create a new project.

### 2. Set up the database

Open the SQL Editor in your Supabase dashboard and run the contents of `supabase/schema.sql`. This creates the `notes` table with Row Level Security policies.

### 3. Configure environment variables

Copy the example env file and fill in your Supabase credentials:

```bash
cp .env.local.example .env.local
```

You can find your project URL and anon key in: Supabase Dashboard > Settings > API.

### 4. Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech stack

- **Framework**: Next.js 14 (App Router)
- **Auth & Database**: Supabase
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Project structure

```
app/
  page.tsx            Landing page
  layout.tsx          Root layout
  login/page.tsx      Login page
  signup/page.tsx     Signup page
  notes/page.tsx      Notes app (protected)
  auth/callback/      OAuth callback handler
components/
  NotesList.tsx       Notes sidebar + layout
  NoteEditor.tsx      Note editor with auto-save
lib/supabase/
  client.ts           Browser Supabase client
  server.ts           Server Supabase client
middleware.ts         Auth middleware (protects /notes)
supabase/
  schema.sql          Database schema + RLS policies
```
