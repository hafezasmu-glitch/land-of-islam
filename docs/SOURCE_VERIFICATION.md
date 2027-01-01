# Source Verification & Scholar Review — Workflow

## The 7 statuses

| Status | Meaning shown to users | Who can set it |
|---|---|---|
| `source_pending` | Not yet checked against a primary source. Default for anything without a `content_sources` row. | (default) |
| `source_verified` | Reference/citation confirmed against a recognized primary source (e.g. Al Quran Cloud, the hadith-api collection). | editor+ |
| `translation_checked` | The displayed translation has been cross-checked against the cited edition. | editor+ |
| `scholar_review_pending` | Queued for a qualified reviewer; not yet actioned. | editor+ |
| `scholar_reviewed` | A named, real scholar/reviewer has reviewed and approved this content. | **only** created via a `content_reviews` row by a `scholar_reviewer`/`admin` account (see below) |
| `needs_correction` | A reviewer or editor found an issue; content should be treated as unreliable until fixed. | editor+ / reviewer |
| `archived` | Retired/superseded content, kept for reference but not shown as current. | editor+ |

**`scholar_reviewed` is never auto-assigned.** The frontend
(`assets/js/source-verification.js`) only *reads* review state; nothing in
this codebase writes `scholar_reviewed` on its own initiative, on a timer,
or as a default. The only path to that status is a real
`scholar_reviewer`/`admin` account inserting a row into `content_reviews`
(enforced by the RLS policy `content_reviews_reviewer_insert` in
`supabase/migrations/0005_content_verification.sql`, which checks
`loi_is_reviewer_or_admin()`).

## What the badge shows

Every badge (`LOIVerify.badgeFor`) opens a popover with:

- the status label + a short meaning (i18n'd, from the table above),
- the **exact reference** already displayed with the content (surah:ayah,
  hadith collection/number, dua source) — never a fabricated one,
  detected from the surrounding DOM the same way it's already rendered
  elsewhere on the page, not looked up separately,
- the last verification date, if a `content_sources` row exists,
- reviewer info **only if a real review row exists** — no placeholder
  name, no "Scholar Team" fallback text,
- a "Report an Error" button.

When no `content_sources` row exists yet for a piece of content, the badge
shows `source_pending` — this is the honest default, not an error state.

## Report an Error

`assets/js/report-modal.js` lets any visitor (signed in or guest) submit:
error type (`arabic | translation | reference | typo | audio | link |
other`), a description, and an optional contact email. Reports:

- are inserted into `content_reports` (public insert policy, but a
  reporter can only ever read back their *own* submitted reports — see
  migration `0005`),
- are queued in `localStorage['loi_reports_queue']` first and flushed when
  Supabase is configured/reachable, so a report typed while offline is not
  lost,
- are never auto-resolved; only an `editor+` account can change `status`
  away from `open`.

## Editor / reviewer day-to-day workflow

See `docs/ADMIN_REVIEWER_GUIDE.md` for the concrete SQL / dashboard steps
an editor or scholar reviewer uses to triage reports, update
`content_sources.status`, and record a real review in `content_reviews`.

## What's intentionally NOT built yet

There is no in-app admin screen for any of this (create/update
`content_sources`, triage `content_reports`, write `content_reviews`) —
those operations are documented as direct SQL for now. Building a proper
reviewer dashboard UI is real, additional product work that depends on who
your actual reviewers are and how they want to work; see
`docs/CREDENTIALS_NEEDED.md`.
