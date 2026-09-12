-- =====================================================================
-- BAY EVIDENCE — SUPABASE MIGRATION DRY RUN (NOT APPLIED)
-- ---------------------------------------------------------------------
-- Generated as a *proposal only*. This file is intentionally NOT placed
-- in supabase/migrations/ and has not been executed against any project.
-- It maps the current in-app TypeScript data model (src/lib/**) onto a
-- Postgres/Supabase schema. No UI or runtime code depends on it.
--
-- Read alongside: supabase/dry-run/MAPPING.md
-- Verify parity with: node scripts/supabase-dry-run.mjs
--
-- Posture: all Bay Evidence corpus content is public, read-only for the
-- web tier. Writes are editorial and flow through service_role only.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Enumerated domains (mirror the TS union types 1:1)
-- ---------------------------------------------------------------------
create type public.evidence_tier as enum ('A','B','C','D','E');

create type public.source_medium as enum (
  'report','dataset','peer-reviewed','audit','news','brief',
  'documentary','podcast','video','radio','government-page','grand-jury'
);

create type public.institutional_position as enum (
  'government-audit','government-agency','university-research',
  'nonprofit-policy','business-policy','newsroom','advocacy','court-legal'
);

create type public.access_status as enum ('open','paywalled','registration','pdf');
create type public.link_status   as enum ('verified','unverified','archived');

create type public.jurisdiction as enum (
  'San Francisco','Alameda','Santa Clara','San Mateo','Contra Costa',
  'Marin','Sonoma','Napa','Solano','Regional (Bay Area)','California','United States'
);

create type public.topic as enum (
  'causes-pathways','regional-burden-shifting','encampments-sweeps',
  'money-contracts-accountability','permanent-supportive-housing','aging',
  'youth-family-gender-lgbtq','health-mortality','behavioral-health-substance-use',
  'race-equity','vehicle-homelessness','prevention-inflow','data-methodology',
  'shelter-system','public-funding'
);

create type public.expected_cadence as enum (
  'daily','weekly','monthly','quarterly','annual','biennial','event-driven','irregular'
);

create type public.freshness_state as enum (
  'CURRENT','DUE_SOON','OVERDUE','SUPERSEDED','HISTORICAL','UNKNOWN_CADENCE'
);

create type public.quality_state as enum (
  'VERIFIED','PARTIALLY_SUBSTANTIATED','CONTESTED','INCOMPLETE','RETRACTED','PENDING_REVIEW'
);

create type public.corpus_audit_status as enum (
  'live','platform-unverified','fetch-limited','moved-or-unconfirmed'
);

create type public.development_status as enum ('NEW','WATCH','IMPLEMENTATION');
create type public.news_article_type  as enum ('reporting','analysis','commentary','documentary');

create type public.help_category as enum (
  'immediate-danger','housing-crisis','at-risk','food-material','health',
  'behavioral-health','domestic-violence','youth','families','veterans','lgbtq',
  'older-adults','disabilities','legal','reentry','employment','navigation'
);

create type public.help_county as enum (
  'Alameda','Contra Costa','Marin','Napa','San Francisco','San Mateo',
  'Santa Clara','Solano','Sonoma','Regional','Statewide'
);

create type public.resource_status as enum (
  'VERIFIED','UNVERIFIED','NEEDS_UPDATE','INACTIVE','PENDING_VERIFICATION'
);

create type public.access_method as enum (
  'walk-in','referral','call-first','call-or-email','varies'
);

-- ---------------------------------------------------------------------
-- 2. sources  <- src/lib/sources.ts : Source (44 records today)
--    Editorial ID stays the primary key: it is stable, cited, and
--    referenced by featured investigations and collections.
-- ---------------------------------------------------------------------
create table public.sources (
  id                 text primary key,
  title              text not null,
  publisher          text not null,
  institution        text,
  position           public.institutional_position not null,
  year               integer not null check (year between 1900 and 2100),
  date               date,
  medium             public.source_medium not null,
  tier               public.evidence_tier not null,
  jurisdictions      public.jurisdiction[] not null default '{}',
  topics             public.topic[] not null default '{}',
  url                text not null,
  access             public.access_status not null,
  link_status        public.link_status not null,
  annotation         text not null,
  why_it_matters     text,
  best_used_for      text,
  -- Evidence / freshness governance (optional until the 2027-01-01 cutover)
  registry_id        text,
  published_at       date,
  retrieved_at       date,
  last_reviewed_at   date,
  reference_period   daterange,
  expected_cadence   public.expected_cadence,
  freshness          public.freshness_state,
  quality            public.quality_state,
  methodology_note   text,
  limitations        text,
  supersedes         text[] not null default '{}',
  superseded_by      text references public.sources(id) on delete set null,
  is_historical      boolean not null default false,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  check (cardinality(jurisdictions) > 0),
  check (cardinality(topics) > 0)
);

grant select on public.sources to anon, authenticated;
grant all    on public.sources to service_role;
alter table public.sources enable row level security;
create policy "Sources are publicly readable"
  on public.sources for select to anon, authenticated using (true);

create index sources_tier_idx      on public.sources (tier);
create index sources_year_idx      on public.sources (year desc);
create index sources_topics_idx    on public.sources using gin (topics);
create index sources_juris_idx     on public.sources using gin (jurisdictions);

-- ---------------------------------------------------------------------
-- 3. corpus_records <- data/corpus/bahec-source-ledger.md, parsed by
--    src/lib/corpus-ledger.ts (exactly 127 legacy IDs; enforced by
--    scripts/validate-corpus-ledger.mjs).
--    The markdown ledger remains canonical; this table is a projection.
-- ---------------------------------------------------------------------
create table public.corpus_records (
  legacy_id     integer primary key check (legacy_id between 1 and 100000),
  title         text not null,
  url           text not null,
  publisher     text not null,
  year          integer not null,
  jurisdiction  text not null,
  tier          public.evidence_tier not null,
  audit_status  public.corpus_audit_status not null,
  imported_at   timestamptz not null default now()
);

grant select on public.corpus_records to anon, authenticated;
grant all    on public.corpus_records to service_role;
alter table public.corpus_records enable row level security;
create policy "Corpus ledger is publicly readable"
  on public.corpus_records for select to anon, authenticated using (true);

create index corpus_records_tier_idx on public.corpus_records (tier);

-- ---------------------------------------------------------------------
-- 4. breaking_developments <- src/lib/breaking-developments.ts (31 rows)
--    rank is a stable editorial sequence; IDs are never reused.
-- ---------------------------------------------------------------------
create table public.breaking_developments (
  id              text primary key,
  rank            integer not null unique,
  status          public.development_status not null,
  title           text not null,
  summary         text not null,
  why_it_matters  text not null,
  watch           text not null,
  geography       text not null,
  source_class    text not null,
  source_url      text,
  published_at    timestamptz not null,
  updated_at      timestamptz not null
);

grant select on public.breaking_developments to anon, authenticated;
grant all    on public.breaking_developments to service_role;
alter table public.breaking_developments enable row level security;
create policy "Developments are publicly readable"
  on public.breaking_developments for select to anon, authenticated using (true);

create index breaking_developments_updated_idx on public.breaking_developments (updated_at desc);

-- ---------------------------------------------------------------------
-- 5. news_archive <- src/lib/news-archive.ts (27 rows)
-- ---------------------------------------------------------------------
create table public.news_archive (
  id             text primary key,
  published_at   date not null,
  title          text not null,
  publisher      text not null,
  geography      text not null,
  county         text not null,
  topic          text not null,
  article_type   public.news_article_type not null,
  source_url     text not null,
  intake_source  text not null default 'IFTTT · Google News RSS',
  editor_note    text,
  unique (source_url)
);

grant select on public.news_archive to anon, authenticated;
grant all    on public.news_archive to service_role;
alter table public.news_archive enable row level security;
create policy "News archive is publicly readable"
  on public.news_archive for select to anon, authenticated using (true);

create index news_archive_published_idx on public.news_archive (published_at desc);

-- ---------------------------------------------------------------------
-- 6. help_resources <- src/lib/help/resources.ts (25 rows)
--    Public-service directory. last_verified and verification_source are
--    NOT NULL by design: unverifiable listings must not be published.
-- ---------------------------------------------------------------------
create table public.help_resources (
  id                   text primary key,
  organization         text not null,
  program              text not null,
  categories           public.help_category[] not null default '{}',
  counties             public.help_county[] not null default '{}',
  service_area         text,
  populations          text[] not null default '{}',
  service_types        text[] not null default '{}',
  phone                text,
  text_line            text,
  email                text,
  website              text,
  address              text,
  hours                text,
  eligibility          text,
  referral_requirement text,
  language_access      text,
  disability_access    text,
  pets_and_families    text,
  access_method        public.access_method,
  last_verified        date not null,
  verification_source  text not null,
  status               public.resource_status not null,
  notes                text,
  check (cardinality(categories) > 0),
  check (cardinality(counties) > 0)
);

grant select on public.help_resources to anon, authenticated;
grant all    on public.help_resources to service_role;
alter table public.help_resources enable row level security;
create policy "Help directory is publicly readable"
  on public.help_resources for select to anon, authenticated using (true);

create index help_resources_categories_idx on public.help_resources using gin (categories);
create index help_resources_counties_idx   on public.help_resources using gin (counties);

-- ---------------------------------------------------------------------
-- 7. featured_investigations <- src/lib/data/featured-investigations.ts
--    Curated join table over sources; ordering is editorial.
-- ---------------------------------------------------------------------
create table public.featured_investigations (
  source_id   text primary key references public.sources(id) on delete cascade,
  collection  public.topic not null,
  why         text not null,
  tier        smallint check (tier between 1 and 3),
  tags        text[] not null default '{}',
  priority    integer
);

grant select on public.featured_investigations to anon, authenticated;
grant all    on public.featured_investigations to service_role;
alter table public.featured_investigations enable row level security;
create policy "Featured investigations are publicly readable"
  on public.featured_investigations for select to anon, authenticated using (true);

-- ---------------------------------------------------------------------
-- 8. Guardrail: the historical corpus must never fall below 127 records.
--    Mirrors scripts/validate-corpus-ledger.mjs at the database layer.
-- ---------------------------------------------------------------------
create or replace function public.assert_corpus_minimum()
returns void
language plpgsql
stable
security invoker
set search_path = public
as $$
declare
  n integer;
begin
  select count(distinct legacy_id) into n from public.corpus_records;
  if n < 127 then
    raise exception 'Corpus integrity failure: % distinct legacy IDs, expected >= 127', n;
  end if;
end;
$$;

-- =====================================================================
-- END DRY RUN — nothing above has been executed.
-- =====================================================================
