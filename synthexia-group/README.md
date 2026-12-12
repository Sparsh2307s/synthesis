# Synthexia Group — Website starter

A premium, responsive Next.js website starter for Synthexia Group, using a obsidian black / metallic gold visual system.

## Included

- Cinematic intro animation and animated S-monogram visual
- Responsive navigation with a nine-division mega menu
- Corporate homepage sections: about, divisions, approach, vision, founder, projects, global outlook, investor relations, careers and contact
- Contact inquiry form wired for Supabase once environment variables are configured
- Supabase PostgreSQL schema for profiles, divisions, projects, news, inquiries, careers, applications, client documents, content and audit logs
- Initial row-level security policies and founder-admin promotion instructions
- SEO metadata and Organization JSON-LD

## Requirements

- Node.js 20.9 or later
- npm
- A Supabase project for live data and authentication
- A Vercel account for the recommended deployment route

## Run locally

1. Extract the project folder.
2. Open a terminal in the project folder.
3. Install packages:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env.local` and fill in the Supabase project URL and anon/public key.
5. Start the development server:

   ```bash
   npm run dev
   ```

6. Visit http://localhost:3000.

The site renders without Supabase keys, but the inquiry form displays a setup notice instead of storing data.

## Supabase setup

1. Create a Supabase project. Choose Mumbai if available and appropriate for your data-residency needs.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Copy the Project URL and anon/public key into `.env.local`.
4. Enable email authentication and configure your production redirect URLs.
5. Register the founder's account using a verified company email.
6. Find that account's UUID in Supabase Authentication, then run the founder promotion SQL at the bottom of `supabase/schema.sql` with the real UUID.
7. Enable MFA for the founder/admin account.

Do not expose a Supabase service-role key in browser code or commit secrets to Git.

## Deployment with Vercel

1. Push this folder to a private GitHub repository.
2. Import the repository into Vercel.
3. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_SITE_URL` as environment variables.
4. Deploy and test the preview deployment.
5. In Vercel project settings, add `synthexia-group.in` and `www.synthexia-group.in` as domains. Follow the exact DNS records Vercel displays.
6. In your domain registrar’s DNS management, add/update only the records Vercel specifies. Avoid deleting existing MX records if the domain uses email.
7. Set the preferred canonical domain and verify HTTPS, redirects and the live forms.

## Current implementation status

This is a first website codebase and backend foundation, not a fully launched production platform. Client registration/login, complete admin CRUD screens, career application upload handling, private client workspace, email notifications, analytics dashboards, and production anti-abuse controls still need implementation and end-to-end testing before launch. The SQL schema and policies are a starting point and should receive a security review before production use.

No live projects, awards, client logos, offices, revenue, investor figures or job vacancies are fabricated. The contact form needs Supabase setup before it stores submissions.
