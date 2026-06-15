Supabase + Vercel Deployment Guide

1) Create a Supabase project
- Go to https://app.supabase.com and create a new project.
- In the project settings find the Project URL and anon/public key.
- Copy the Project URL and the anon key into `.env.local` (or put them in Vercel as environment variables):
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- If your server needs to perform privileged actions (server-side inserts, triggers, or Row Level Security bypass), also copy the `Service Role` key to `SUPABASE_SERVICE_ROLE_KEY` and store it only as a secret in Vercel.

2) Run the database schema
- Open the Supabase project, go to the SQL Editor, and paste the contents of `db/schema.sql`.
- Run the query to create the `quotes` and `contact_inquiries` tables.

3) Local environment
- Copy `.env.local.example` -> `.env.local` and fill in your values.
- Restart your Next.js dev server after adding env vars.

4) Media assets
- Collect high-resolution photos (recommended: JPEG/WEBP, 3000px wide, sRGB, 80-90% quality).
- Place the images under `public/images/factory/` preserving predictable filenames (e.g., `public/images/factory/1.jpg`).
- Replace the placeholders in `public/images/*` with your professional photos or update the components referencing them.

5) Vercel deployment
- Push your repo to Git (GitHub/GitLab/Bitbucket).
- In Vercel, import the repository and configure build settings (default Next.js settings should work).
- In Vercel > Settings > Environment Variables add:
  - `NEXT_PUBLIC_SUPABASE_URL` (value: your supabase URL)
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY` (value: anon key)
  - `SUPABASE_SERVICE_ROLE_KEY` (value: service role key) — mark as "Encrypted" and only for Production if needed
- Deploy. Verify the site and that forms/inserts produce rows in Supabase.

Troubleshooting
- If inserts fail, check Row Level Security (RLS) policies in Supabase for the tables and the key you're using.
- Use the Supabase Dashboard > Table Editor to confirm rows arrive.

6) Adding an additional/custom domain (example: `gsplywood.com.np`)
- Register the domain with your domain registrar (if you haven't already).
- In Vercel dashboard → Project → Domains click "Add" and enter `gsplywood.com.np`.
- Choose verification method shown by Vercel. Two common approaches:
  - Nameservers (recommended): update your domain's nameservers to Vercel's nameservers so Vercel manages DNS.
  - Manual DNS: keep your registrar's DNS and add the DNS records Vercel provides (TXT for verification, and A/CNAME or ALIAS/ANAME for root domains).
- Wait for verification and DNS propagation (can take minutes to hours). Vercel will automatically provision SSL.
- Optional: configure redirects so one domain is canonical (Vercel → Domains → set Primary Domain).

Notes specific to country-code domains (.np)
- Some country-code TLDs have extra registration requirements (local presence, documentation). Follow your registrar's rules.
- If your registrar requires manual verification steps for `.np`, complete those steps before adding the domain in Vercel.

Once `gsplywood.com.np` is verified and DNS points to Vercel, your site will serve on that domain. Test form submissions and check Supabase for incoming rows.

Fast deploy (one-liners)
- Install Vercel CLI and deploy quickly from your machine:

```bash
npm i -g vercel
vercel login
# In project root, deploy to Production (interactive the first time)
vercel --prod
```

Optional non-interactive deploy (CI or script)
- Export a Vercel token (see `vercel login` or `vercel token create`) and then run:

```bash
export VERCEL_TOKEN=your_token_here
vercel --prod --confirm --token $VERCEL_TOKEN
```

Notes:
- Using Vercel's Git integration (recommended) makes deploys automatic on push — connect the repo and push to `main`/`master`.
- If you want me to add a small deploy helper script (`vercel-deploy.sh`) in the repo, tell me and I'll add it.

CI deploy (GitHub Actions)
- You can automate deploys on push by adding the provided GitHub Actions workflow: `.github/workflows/vercel-deploy.yml`.
- Required GitHub repository secrets (Settings → Secrets → Actions):
  - `VERCEL_TOKEN` — create a Personal Token in Vercel (https://vercel.com/account/tokens) and add it here.
  - `NEXT_PUBLIC_SUPABASE_URL` — your Supabase Project URL
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY` — your anon/public key
  - `SUPABASE_SERVICE_ROLE_KEY` — optional, keep secret if needed
- After adding secrets, push to `main` to trigger the workflow which will build and run `vercel --prod` to deploy.

What I can't do from here
- I cannot create the Vercel project, generate Vercel tokens, or add the custom domain on your behalf — you must perform those steps in your Vercel account (or provide credentials/tokens to do so).

How you'll get the live URL
- After the first successful deploy, Vercel will provide a live URL (e.g., `https://<project-name>.vercel.app`). You'll see the domain in the Vercel dashboard and can add `gsplywood.com` and `gsplywood.com.np` there.

