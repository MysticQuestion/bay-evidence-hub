-- PROPOSAL ONLY — not applied. Do not execute without Eric-Michael OK.
-- Purpose: optional Bay Evidence updates list that does NOT gate downloads
-- and does NOT store filename/topic/precise location.
--
-- Why not reuse public.cti_download_leads:
--   * Privacy page (reviewed 2026-09-23) says CTI guide signups are paused
--     and mailing delivery is not connected.
--   * Table columns include source + downloaded_at (download-lead semantics).
--   * CTI UI currently gates the PDF behind email (anti-pattern for shelter guides).
--   * Storing source/topic would associate a health/housing interest with email.
--
-- Required before any public newsletter form ships:
--   1. Apply this migration (or equivalent) with RLS.
--   2. Update /privacy to describe the Bay Evidence updates list.
--   3. Confirm no automatic enrollment from downloads.
--   4. No production inserts during testing.

create table if not exists public.bay_evidence_newsletter_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  consent boolean not null check (consent = true),
  consent_version text not null,
  created_at timestamptz not null default now(),
  landing_path text not null default '/resources/shelter-recovery',
  -- intentionally NO source/topic/filename/utm topic association/precise location
  constraint bay_evidence_newsletter_signups_email_key unique (email)
);

alter table public.bay_evidence_newsletter_signups enable row level security;

-- Anon can insert only; no select/update/delete for anon.
create policy "Newsletter signup insert"
  on public.bay_evidence_newsletter_signups
  for insert
  to anon, authenticated
  with check (
    consent = true
    and char_length(email) between 3 and 320
    and char_length(consent_version) between 3 and 64
  );

-- Service role / editor reads only via dashboard or service key (no public select policy).
