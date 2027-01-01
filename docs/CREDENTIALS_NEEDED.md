# Features That Need Real Credentials, Licenses, Datasets, or Scholar Approval

This is the honest list. Everything below is built and wired correctly in
code, but cannot become "fully live and real" without something only the
site owner can provide — no amount of further coding closes these gaps,
and this project deliberately does not fake any of them in the meantime.

## 1. A live Supabase project

Nothing in Upgrade 3 (source verification review-writing) or Upgrade 4
(accounts/dashboard/sync) can go live until you:

- create a Supabase project and run `supabase/migrations/`,
- set `SUPABASE_URL` / `SUPABASE_ANON_KEY`,
- confirm email delivery works for your project (Supabase's default email
  provider has sending limits — see their docs about configuring a custom
  SMTP provider for production volume).

Until then, the site runs correctly in guest mode — this is by design, not
a missing feature, but it does mean no real signup/login/sync/cloud review
writing has been (or could be) tested end-to-end in this environment.

## 2. Google OAuth credentials

Requires a Google Cloud project, an OAuth consent screen (which itself may
require Google's app-verification process if you want the "unverified app"
warning removed for real users), and a Client ID/Secret registered in
Supabase. See `docs/AUTH_AND_OAUTH.md`.

## 3. Real, named scholar reviewers

The entire point of the "Scholar Reviewed" status is that it reflects an
actual qualified person's actual review. This project has:

- built the schema, RLS, and UI so that a `scholar_reviewer` account can
  record a review with their real name and comments (migration `0005`,
  `docs/ADMIN_REVIEWER_GUIDE.md`), and
- guaranteed the frontend never invents a reviewer, a review date, or a
  "Scholar Reviewed" badge on its own.

It has **not**, and cannot, actually recruit or vet scholars, decide who
is qualified to review Islamic content, or perform any review itself. That
is a real-world, human process outside the scope of code.

## 4. Verifying every existing Quran/Hadith/Dua/History/Prophet/Knowledge
   item against a primary source

The Source Verification System is built and functional, but a
`content_sources` row does not exist yet for most content — every badge
will correctly show `source_pending` until someone (an `editor`+ account)
actually goes through the existing content and records verification
results. This project did not fabricate verification for any of the
existing library, per the brief's explicit rule against inventing review
status.

## 5. Audio licensing / reciter coverage

The 5 reciters offered (`assets/js/quran-hadith-upgrade.js`'s `RECITERS`
list) all use the same already-in-use `cdn.islamic.network` audio CDN the
original site depended on for its one reciter — no new licensing
relationship was created or implied by adding more editions from the same
already-integrated provider. If you want additional reciters beyond what
that CDN offers, or your own hosted audio, that requires your own
licensing/hosting arrangement.

## 6. Hadith grading data

The existing hadith-api dataset (fawazahmed0, already used by the
original site) does not include reliable authenticity-grading metadata
for every hadith. Per the brief's explicit rule, no grading was inferred
or fabricated — the hadith filter bar's "grade" filter only surfaces
grading where the underlying dataset actually provides it; anything else
is left unlabeled rather than guessed.

## 7. An admin/reviewer dashboard UI

Role grants, `content_sources` edits, `content_reports` triage, and
`content_reviews` writes are all fully functional and RLS-protected today,
but only through direct SQL (see `docs/ADMIN_REVIEWER_GUIDE.md`). A proper
in-app screen for this is real additional product work — it needs your
input on who the reviewers actually are and how they want to work, which
this project has no way to know in advance.

## 8. Production email deliverability / custom domain

Password-reset and confirmation emails work through Supabase's default
mailer for testing, but for real user volume you'll want to configure a
custom SMTP provider in Supabase (Authentication → Settings → SMTP
Settings) and your own sending domain, to avoid landing in spam.

## 9. Netlify account / DNS

`netlify.toml` is ready to deploy, but actually creating the Netlify site,
connecting your Git repo, setting environment variables, and pointing a
custom domain's DNS at it are account-specific steps only you can do — see
`docs/NETLIFY_DEPLOYMENT.md`.

---

**Nothing above was claimed as "done and live" anywhere else in this
project's code, comments, or documentation.** Every place that depends on
one of these (auth, dashboard, cloud sync, scholar review writing, OAuth)
degrades honestly to guest-mode/"not configured" messaging instead.
