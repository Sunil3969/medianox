# MediaNox

A Next.js + Supabase site for MediaNox. Visitors sign in with a **magic link** (no password)
to leave a review; you approve or reject reviews from a **password-protected admin panel**.
Only approved reviews show up publicly.

## 1. Create your Supabase project

1. Go to https://supabase.com, create a free account, and create a new project.
2. Wait for it to finish provisioning (~2 minutes).
3. In the sidebar go to **SQL Editor** → **New query**, paste the entire contents of
   `supabase/schema.sql` from this project, and click **Run**. This creates the `reviews` and
   `admins` tables plus the security rules that:
   - let anyone read *approved* reviews,
   - let a signed-in visitor insert only a review under their own email,
   - let only admins read/update/delete everything.

## 2. Turn on email sign-in (magic link)

1. In Supabase, go to **Authentication → Providers → Email** and make sure it's enabled.
2. Go to **Authentication → URL Configuration** and set:
   - **Site URL**: your deployed URL (e.g. `https://your-app.vercel.app`)
   - **Redirect URLs**: add `https://your-app.vercel.app/auth/callback` (and
     `http://localhost:3000/auth/callback` for local dev)
3. By default Supabase sends auth emails from its own shared service, which has a very low
   sending limit — fine for testing, **not** fine for real traffic. Before going live, set up
   a custom SMTP provider under **Authentication → Emails → SMTP Settings** (Resend, Postmark,
   and SendGrid all work well and have free tiers).

## 3. Create your admin login

1. Go to **Authentication → Users → Add user** and create yourself a user with your email and a
   password. This is the login you'll use on `/admin`.
2. Copy that user's **UID** (shown in the users list).
3. Go back to **SQL Editor** and run, replacing the placeholders:

   ```sql
   insert into public.admins (id, email)
   values ('paste-the-uid-here', 'your-email@example.com');
   ```

You can add more admins later the same way.

## 4. Get your API keys

In Supabase, go to **Settings → API**. You'll need:
- **Project URL**
- **anon public** key

## 5. Run it locally

```bash
npm install
cp .env.example .env.local
```

Paste your Project URL and anon key into `.env.local`, then:

```bash
npm run dev
```

Visit http://localhost:3000. Try leaving a review at `/submit-review`, and log in at `/admin`
with the user you created in step 3.

## 6. Deploy it

The easiest path is **Vercel** (free tier is enough):

1. Push this folder to a GitHub repo.
2. Go to https://vercel.com → **Add New Project** → import the repo.
3. In the project's **Environment Variables**, add `NEXT_PUBLIC_SUPABASE_URL` and
   `NEXT_PUBLIC_SUPABASE_ANON_KEY` with the same values from your `.env.local`.
4. Deploy.
5. Once you have your real `https://your-app.vercel.app` URL, go back to Supabase
   **Authentication → URL Configuration** and update the Site URL / Redirect URLs from step 2
   to match it.
6. If you later add a custom domain in Vercel, update those Supabase URLs again.

## How the moderation flow works

- A visitor enters their email on `/submit-review` and gets a magic link.
- Clicking it signs them in and returns them to `/submit-review`, where they fill out server
  name, star rating, and review text.
- The review is inserted with `status = 'pending'` — it does **not** show up on `/reviews` or
  the homepage yet.
- You sign in at `/admin` with your email + password, land on `/admin/dashboard`, and see all
  pending reviews with Approve / Reject buttons.
- Approving flips `status` to `approved`, which makes it public immediately.

## Project structure

```
app/
  page.js                 Home page (hero, live stats, featured reviews)
  reviews/page.js          Public list of all approved reviews
  submit-review/           Magic-link sign-in + review form
  about/page.js             About + services content
  contact/page.js           Contact page
  admin/page.js              Admin password login
  admin/dashboard/           Protected approve/reject dashboard
  auth/callback/route.js     Handles the magic-link redirect
lib/supabase/               Supabase client helpers (browser + server)
middleware.js                Protects /admin/dashboard
supabase/schema.sql          Database schema + security rules
```
