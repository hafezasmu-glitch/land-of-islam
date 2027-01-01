/* ============================================================
   LAND OF ISLAM — runtime environment template
   assets/js/env.template.js

   This file is copied to assets/js/env.js at deploy time by
   netlify.toml's build command, with the placeholders below
   substituted from Netlify's Environment Variables (Site settings
   → Environment variables). Nothing secret is ever committed —
   only the public Supabase URL and the public "anon"/publishable
   key, which are safe to ship to the browser BY DESIGN (Supabase
   access control is enforced by Row Level Security policies, not
   by hiding this key — see supabase/*.sql).

   NEVER put the service-role key here or in any file that ships
   to the browser. The service-role key only ever belongs in a
   secure server-side function (see docs/SUPABASE_SETUP.md).

   Locally / without Netlify, just copy this file to env.js and
   fill in the two values by hand, or leave them blank to run the
   whole site in guest mode (fully functional, no cloud sync).
   ============================================================ */
window.LOI_ENV = {
  SUPABASE_URL: "__SUPABASE_URL__",
  SUPABASE_ANON_KEY: "__SUPABASE_ANON_KEY__",
  GOOGLE_OAUTH_ENABLED: "__GOOGLE_OAUTH_ENABLED__"
};
