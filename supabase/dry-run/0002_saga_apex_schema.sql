-- =====================================================================
-- SAGA APEX — BAY EVIDENCE INTELLIGENCE SCHEMA (DRY RUN; NOT APPLIED)
-- ---------------------------------------------------------------------
-- Proposal only. This file is intentionally kept in supabase/dry-run/.
-- It assumes 0001_bay_evidence_schema.sql has been reviewed first.
--
-- Architecture:
--   public schema -> human-approved, publishable institutional record
--   apex schema   -> raw intake, machine annotations, leads, processing
--
-- Guardrail:
--   AI-generated content never becomes a public factual assertion merely
--   because the model assigned it high confidence. Public rows require an
--   explicit publication state controlled by the editorial workflow.
--
-- Supabase 2026 note:
--   Extension versions are deliberately NOT pinned. Supabase deprecated
--   explicit extension version pinning effective 2026-08-05.
-- =====================================================================

create extension if not exists vector with schema extensions;

create schema if not exists apex;
revoke all on schema apex from public;
revoke all on schema apex from anon, authenticated;
grant usage on schema apex to service_role;

-- ---------------------------------------------------------------------
-- 1. Domains
-- ---------------------------------------------------------------------
create type public.apex_publication_state as enum (
  'draft',
  'verified',
  'published',
  'superseded',
  'withdrawn'
);

create type public.apex_claim_state as enum (
  'documented',
  'corroborated',
  'attributed',
  'disputed',
  'unresolved',
  'contradicted'
);

create type public.apex_entity_type as enum (
  'person',
  'government_agency',
  'government_body',
  'nonprofit',
  'company',
  'llc',
  'program',
  'property',
  'court',
  'campaign',
  'union',
  'foundation',
  'other'
);

create type public.apex_relationship_type as enum (
  'employed_by',
  'contracted_with',
  'funded_by',
  'owns',
  'manages',
  'supervises',
  'donated_to',
  'litigated_against',
  'investigated_by',
  'located_at',
  'member_of',
  'operates',
  'administers',
  'subcontracts_with',
  'other'
);

create type apex.editorial_state as enum (
  'unreviewed',
  'accepted',
  'rejected',
  'needs_reporting',
  'verified',
  'published',
  'superseded'
);

create type apex.source_class as enum (
  'primary_government',
  'primary_court',
  'primary_corporate',
  'primary_nonprofit',
  'primary_financial',
  'audit_oversight',
  'academic_research',
  'investigative_journalism',
  'local_journalism',
  'advocacy',
  'press_release',
  'testimony',
  'community_submission',
  'social_media',
  'unknown'
);

create type apex.processing_task as enum (
  'classify',
  'summarize',
  'extract_entities',
  'resolve_entity',
  'extract_money',
  'extract_timeline',
  'detect_change',
  'detect_contradiction',
  'match_investigation',
  'embed',
  'synthesize'
);

create type apex.processing_status as enum (
  'queued',
  'running',
  'succeeded',
  'failed',
  'skipped'
);

create type apex.signal_type as enum (
  'change',
  'contradiction',
  'money',
  'entity_resolution',
  'investigation_match',
  'records_update',
  'source_gap',
  'other'
);

-- ---------------------------------------------------------------------
-- 2. PRIVATE SOURCE REGISTRY
--    Approved ingestion points and their polling policy.
-- ---------------------------------------------------------------------
create table apex.source_feeds (
  id                 uuid primary key default gen_random_uuid(),
  name               text not null,
  source_organization text not null,
  source_class       apex.source_class not null,
  base_url           text,
  intake_method      text not null check (intake_method in (
    'rss','api','html','document','dataset','email','manual','other'
  )),
  cadence            interval,
  enabled            boolean not null default true,
  config             jsonb not null default '{}'::jsonb,
  last_polled_at     timestamptz,
  last_success_at    timestamptz,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  unique (name, source_organization)
);

-- ---------------------------------------------------------------------
-- 3. PRIVATE INTAKE
--    Immutable-ish source snapshots. A changed checksum produces a new row
--    and may point at the prior version; source changes are evidence.
-- ---------------------------------------------------------------------
create table apex.intake_items (
  id                  uuid primary key default gen_random_uuid(),
  source_feed_id      uuid references apex.source_feeds(id) on delete set null,
  prior_item_id       uuid references apex.intake_items(id) on delete set null,
  external_id         text,
  canonical_url       text,
  source_organization text not null,
  source_class        apex.source_class not null,
  title               text,
  author              text,
  jurisdiction        text,
  county              text,
  city                text,
  published_at        timestamptz,
  retrieved_at        timestamptz not null default now(),
  content_checksum    text not null,
  raw_text            text,
  raw_metadata        jsonb not null default '{}'::jsonb,
  rights_note         text,
  sensitivity         text not null default 'public'
    check (sensitivity in ('public','editorial','sensitive','restricted')),
  ingest_state        text not null default 'discovered'
    check (ingest_state in ('discovered','normalized','processed','held','promoted','rejected')),
  created_at          timestamptz not null default now(),
  unique (source_feed_id, content_checksum)
);

create index apex_intake_retrieved_idx on apex.intake_items (retrieved_at desc);
create index apex_intake_source_idx on apex.intake_items (source_organization);
create index apex_intake_geo_idx on apex.intake_items (county, city);
create index apex_intake_metadata_gin_idx on apex.intake_items using gin (raw_metadata);
create index apex_intake_url_idx on apex.intake_items (canonical_url) where canonical_url is not null;

-- ---------------------------------------------------------------------
-- 4. PRIVATE PROCESSING TRACE + COST LEDGER
--    Every model call or deterministic processing pass should be auditable.
-- ---------------------------------------------------------------------
create table apex.processing_runs (
  id                 uuid primary key default gen_random_uuid(),
  intake_item_id     uuid references apex.intake_items(id) on delete cascade,
  task               apex.processing_task not null,
  status             apex.processing_status not null default 'queued',
  provider           text,
  model              text,
  prompt_version     text,
  code_version       text,
  started_at         timestamptz,
  finished_at        timestamptz,
  input_tokens       integer check (input_tokens is null or input_tokens >= 0),
  output_tokens      integer check (output_tokens is null or output_tokens >= 0),
  estimated_cost_usd numeric(12,6) check (estimated_cost_usd is null or estimated_cost_usd >= 0),
  output             jsonb,
  error              text,
  created_at         timestamptz not null default now()
);

create index apex_processing_item_idx on apex.processing_runs (intake_item_id, created_at desc);
create index apex_processing_task_idx on apex.processing_runs (task, status, created_at desc);

-- ---------------------------------------------------------------------
-- 5. PRIVATE MACHINE ANNOTATIONS
-- ---------------------------------------------------------------------
create table apex.ai_annotations (
  id                 uuid primary key default gen_random_uuid(),
  intake_item_id     uuid not null references apex.intake_items(id) on delete cascade,
  processing_run_id  uuid references apex.processing_runs(id) on delete set null,
  task               apex.processing_task not null,
  payload            jsonb not null,
  confidence         numeric(5,4) not null check (confidence between 0 and 1),
  editorial_state    apex.editorial_state not null default 'unreviewed',
  human_reviewer_id  uuid,
  human_note         text,
  reviewed_at        timestamptz,
  created_at         timestamptz not null default now()
);

create index apex_annotations_review_idx on apex.ai_annotations (editorial_state, created_at desc);
create index apex_annotations_item_idx on apex.ai_annotations (intake_item_id, task);
create index apex_annotations_payload_gin_idx on apex.ai_annotations using gin (payload);

-- ---------------------------------------------------------------------
-- 6. PRIVATE SEMANTIC MEMORY
--    text-embedding-3-small currently emits 1536 dimensions by default.
--    Store the model name on every row so incompatible vectors cannot be
--    mixed silently. halfvec reduces storage while retaining HNSW support.
-- ---------------------------------------------------------------------
create table apex.intake_chunks (
  id                 bigint generated always as identity primary key,
  intake_item_id     uuid not null references apex.intake_items(id) on delete cascade,
  chunk_index        integer not null check (chunk_index >= 0),
  content            text not null,
  token_count        integer check (token_count is null or token_count >= 0),
  embedding_model    text,
  embedding          extensions.halfvec(1536),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  unique (intake_item_id, chunk_index)
);

create index apex_chunks_item_idx on apex.intake_chunks (intake_item_id, chunk_index);
create index apex_chunks_embedding_hnsw_idx
  on apex.intake_chunks
  using hnsw (embedding extensions.halfvec_cosine_ops)
  where embedding is not null;

-- Private semantic retrieval. SECURITY INVOKER by design.
create or replace function apex.match_intake_chunks(
  query_embedding extensions.halfvec(1536),
  match_count integer default 20,
  filter_item_ids uuid[] default null
)
returns table (
  chunk_id bigint,
  intake_item_id uuid,
  content text,
  similarity double precision
)
language sql
stable
security invoker
set search_path = ''
as $$
  select
    c.id,
    c.intake_item_id,
    c.content,
    1 - (c.embedding <=> query_embedding) as similarity
  from apex.intake_chunks c
  where c.embedding is not null
    and (filter_item_ids is null or c.intake_item_id = any(filter_item_ids))
  order by c.embedding <=> query_embedding
  limit least(greatest(match_count, 1), 200);
$$;

revoke all on function apex.match_intake_chunks(extensions.halfvec, integer, uuid[]) from public;
grant execute on function apex.match_intake_chunks(extensions.halfvec, integer, uuid[]) to service_role;

-- ---------------------------------------------------------------------
-- 7. PUBLIC CANONICAL ENTITIES
-- ---------------------------------------------------------------------
create table public.entities (
  id                 uuid primary key default gen_random_uuid(),
  entity_type        public.apex_entity_type not null,
  canonical_name     text not null,
  slug               text not null unique,
  aliases            text[] not null default '{}',
  jurisdiction       text,
  description        text,
  first_seen_at      date,
  last_seen_at       date,
  metadata           jsonb not null default '{}'::jsonb,
  publication_state  public.apex_publication_state not null default 'draft',
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create index entities_name_idx on public.entities (canonical_name);
create index entities_alias_gin_idx on public.entities using gin (aliases);
create index entities_metadata_gin_idx on public.entities using gin (metadata);

grant select on public.entities to anon, authenticated;
grant all on public.entities to service_role;
alter table public.entities enable row level security;
create policy "Published entities are publicly readable"
  on public.entities for select to anon, authenticated
  using (publication_state = 'published');

-- ---------------------------------------------------------------------
-- 8. PRIVATE ENTITY CANDIDATES
--    Name matching alone must never merge entities automatically.
-- ---------------------------------------------------------------------
create table apex.entity_candidates (
  id                    uuid primary key default gen_random_uuid(),
  intake_item_id        uuid not null references apex.intake_items(id) on delete cascade,
  mention               text not null,
  entity_type           public.apex_entity_type not null,
  canonical_name_hint   text,
  confidence            numeric(5,4) not null check (confidence between 0 and 1),
  editorial_state       apex.editorial_state not null default 'unreviewed',
  resolved_entity_id    uuid references public.entities(id) on delete set null,
  source_start_offset   integer,
  source_end_offset     integer,
  source_page           integer,
  ambiguity_note        text,
  created_at            timestamptz not null default now()
);

create index apex_entity_candidates_review_idx
  on apex.entity_candidates (editorial_state, confidence desc);
create index apex_entity_candidates_item_idx
  on apex.entity_candidates (intake_item_id);

-- ---------------------------------------------------------------------
-- 9. PUBLIC VERIFIED RELATIONSHIPS
--    A relationship is a sourced fact pattern, not a misconduct finding.
-- ---------------------------------------------------------------------
create table public.entity_relationships (
  id                 uuid primary key default gen_random_uuid(),
  subject_entity_id  uuid not null references public.entities(id) on delete cascade,
  relationship_type  public.apex_relationship_type not null,
  object_entity_id   uuid not null references public.entities(id) on delete cascade,
  start_date         date,
  end_date           date,
  evidence_refs      text[] not null default '{}',
  provenance_note    text not null,
  ambiguity_note     text,
  publication_state  public.apex_publication_state not null default 'draft',
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  check (subject_entity_id <> object_entity_id)
);

create index relationships_subject_idx on public.entity_relationships (subject_entity_id);
create index relationships_object_idx on public.entity_relationships (object_entity_id);
create index relationships_type_idx on public.entity_relationships (relationship_type);

grant select on public.entity_relationships to anon, authenticated;
grant all on public.entity_relationships to service_role;
alter table public.entity_relationships enable row level security;
create policy "Published relationships are publicly readable"
  on public.entity_relationships for select to anon, authenticated
  using (publication_state = 'published');

create table apex.relationship_candidates (
  id                    uuid primary key default gen_random_uuid(),
  intake_item_id        uuid not null references apex.intake_items(id) on delete cascade,
  subject_entity_id     uuid references public.entities(id) on delete set null,
  subject_label         text not null,
  relationship_type     public.apex_relationship_type not null,
  object_entity_id      uuid references public.entities(id) on delete set null,
  object_label          text not null,
  confidence            numeric(5,4) not null check (confidence between 0 and 1),
  editorial_state       apex.editorial_state not null default 'unreviewed',
  start_date             date,
  end_date               date,
  ambiguity_note         text,
  created_at             timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 10. PUBLIC INVESTIGATION CASE FILES
-- ---------------------------------------------------------------------
create table public.investigations (
  id                 uuid primary key default gen_random_uuid(),
  slug               text not null unique,
  title              text not null,
  question           text not null,
  summary            text,
  investigation_status text not null default 'open'
    check (investigation_status in ('open','reporting','editorial_review','published','dormant','closed')),
  coverage_topics    text[] not null default '{}',
  jurisdictions      text[] not null default '{}',
  opened_at          date not null default current_date,
  published_at       timestamptz,
  last_material_update_at timestamptz,
  publication_state  public.apex_publication_state not null default 'draft',
  metadata           jsonb not null default '{}'::jsonb,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create index investigations_status_idx on public.investigations (investigation_status, updated_at desc);
create index investigations_topics_gin_idx on public.investigations using gin (coverage_topics);

grant select on public.investigations to anon, authenticated;
grant all on public.investigations to service_role;
alter table public.investigations enable row level security;
create policy "Published investigations are publicly readable"
  on public.investigations for select to anon, authenticated
  using (publication_state = 'published');

-- ---------------------------------------------------------------------
-- 11. PUBLIC CLAIM LEDGER
-- ---------------------------------------------------------------------
create table public.claims (
  id                    uuid primary key default gen_random_uuid(),
  investigation_id      uuid references public.investigations(id) on delete set null,
  subject_entity_id     uuid references public.entities(id) on delete set null,
  claim_text            text not null,
  claim_state           public.apex_claim_state not null,
  explanation           text,
  supporting_evidence_refs text[] not null default '{}',
  contradicting_evidence_refs text[] not null default '{}',
  comparability_note    text,
  publication_state     public.apex_publication_state not null default 'draft',
  last_reviewed_at      timestamptz,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);

create index claims_investigation_idx on public.claims (investigation_id);
create index claims_state_idx on public.claims (claim_state);

grant select on public.claims to anon, authenticated;
grant all on public.claims to service_role;
alter table public.claims enable row level security;
create policy "Published claims are publicly readable"
  on public.claims for select to anon, authenticated
  using (publication_state = 'published');

create table apex.claim_candidates (
  id                    uuid primary key default gen_random_uuid(),
  intake_item_id        uuid not null references apex.intake_items(id) on delete cascade,
  investigation_id      uuid references public.investigations(id) on delete set null,
  subject_entity_id     uuid references public.entities(id) on delete set null,
  claim_text            text not null,
  recommended_state     public.apex_claim_state not null,
  confidence            numeric(5,4) not null check (confidence between 0 and 1),
  supporting_item_ids   uuid[] not null default '{}',
  contradicting_item_ids uuid[] not null default '{}',
  comparability_note    text,
  editorial_state       apex.editorial_state not null default 'unreviewed',
  created_at            timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 12. PUBLIC INVESTIGATION EVIDENCE + IMPACT LEDGER
-- ---------------------------------------------------------------------
create table public.investigation_evidence (
  id                    uuid primary key default gen_random_uuid(),
  investigation_id      uuid not null references public.investigations(id) on delete cascade,
  evidence_ref          text not null,
  evidence_role         text not null
    check (evidence_role in ('supporting','contradicting','context','response','methodology')),
  note                  text,
  publication_state     public.apex_publication_state not null default 'draft',
  created_at            timestamptz not null default now()
);

create index investigation_evidence_case_idx on public.investigation_evidence (investigation_id);

grant select on public.investigation_evidence to anon, authenticated;
grant all on public.investigation_evidence to service_role;
alter table public.investigation_evidence enable row level security;
create policy "Published investigation evidence is publicly readable"
  on public.investigation_evidence for select to anon, authenticated
  using (publication_state = 'published');

create table public.investigation_impact (
  id                    uuid primary key default gen_random_uuid(),
  investigation_id      uuid not null references public.investigations(id) on delete cascade,
  event_date            date not null,
  title                 text not null,
  description           text not null,
  source_url            text,
  impact_type           text not null
    check (impact_type in ('response','hearing','audit','records_release','policy','contract','litigation','correction','other')),
  publication_state     public.apex_publication_state not null default 'draft',
  created_at            timestamptz not null default now()
);

create index investigation_impact_case_idx on public.investigation_impact (investigation_id, event_date desc);

grant select on public.investigation_impact to anon, authenticated;
grant all on public.investigation_impact to service_role;
alter table public.investigation_impact enable row level security;
create policy "Published investigation impacts are publicly readable"
  on public.investigation_impact for select to anon, authenticated
  using (publication_state = 'published');

-- ---------------------------------------------------------------------
-- 13. PUBLIC UNIFIED ARCHIVE CATALOG
--     One canonical record can surface through Newsroom while current and
--     later through Archive, entity dossiers, timelines, and investigations.
-- ---------------------------------------------------------------------
create table public.archive_items (
  id                    uuid primary key default gen_random_uuid(),
  intake_item_id        uuid,
  title                 text not null,
  canonical_url         text,
  source_organization   text not null,
  source_class          text not null,
  source_checksum       text not null,
  published_at          timestamptz,
  retrieved_at          timestamptz not null,
  zone                  text not null
    check (zone in ('coverage','transparency','newsroom','archive','investigations')),
  coverage_topics       text[] not null default '{}',
  county                text,
  city                  text,
  jurisdiction          text,
  document_type         text,
  summary               text,
  evidence_tier         text,
  entity_ids            uuid[] not null default '{}',
  investigation_ids     uuid[] not null default '{}',
  publication_state     public.apex_publication_state not null default 'draft',
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now(),
  unique (source_checksum, source_organization)
);

create index archive_items_published_idx on public.archive_items (published_at desc);
create index archive_items_geo_idx on public.archive_items (county, city);
create index archive_items_topics_gin_idx on public.archive_items using gin (coverage_topics);
create index archive_items_entities_gin_idx on public.archive_items using gin (entity_ids);
create index archive_items_investigations_gin_idx on public.archive_items using gin (investigation_ids);

grant select on public.archive_items to anon, authenticated;
grant all on public.archive_items to service_role;
alter table public.archive_items enable row level security;
create policy "Published archive items are publicly readable"
  on public.archive_items for select to anon, authenticated
  using (publication_state = 'published');

-- ---------------------------------------------------------------------
-- 14. PRIVATE MONEY OBSERVATIONS
--     Reconciliation facts only. Do not infer theft, fraud, laundering,
--     embezzlement, or corruption from an unmatched amount or relationship.
-- ---------------------------------------------------------------------
create table apex.money_observations (
  id                    uuid primary key default gen_random_uuid(),
  intake_item_id        uuid not null references apex.intake_items(id) on delete cascade,
  amount                numeric(20,2) not null,
  currency              text not null default 'USD',
  money_type            text not null check (money_type in (
    'appropriation','grant','contract','amendment','invoice','payment',
    'settlement','compensation','revenue','property_transaction',
    'campaign_contribution','other'
  )),
  payer_entity_id       uuid references public.entities(id) on delete set null,
  payee_entity_id       uuid references public.entities(id) on delete set null,
  effective_date        date,
  confidence            numeric(5,4) not null check (confidence between 0 and 1),
  editorial_state       apex.editorial_state not null default 'unreviewed',
  context               text,
  created_at            timestamptz not null default now()
);

create index apex_money_item_idx on apex.money_observations (intake_item_id);
create index apex_money_entities_idx on apex.money_observations (payer_entity_id, payee_entity_id);
create index apex_money_amount_idx on apex.money_observations (amount desc);

-- ---------------------------------------------------------------------
-- 15. PRIVATE TIMELINE EVENTS
-- ---------------------------------------------------------------------
create table apex.timeline_events (
  id                    uuid primary key default gen_random_uuid(),
  intake_item_id        uuid not null references apex.intake_items(id) on delete cascade,
  event_date            date,
  date_precision        text not null default 'exact'
    check (date_precision in ('exact','month','year','inferred','unknown')),
  headline              text not null,
  description           text,
  entity_ids            uuid[] not null default '{}',
  investigation_ids     uuid[] not null default '{}',
  confidence            numeric(5,4) not null check (confidence between 0 and 1),
  editorial_state       apex.editorial_state not null default 'unreviewed',
  created_at            timestamptz not null default now()
);

create index apex_timeline_date_idx on apex.timeline_events (event_date desc);
create index apex_timeline_entities_gin_idx on apex.timeline_events using gin (entity_ids);

-- ---------------------------------------------------------------------
-- 16. PRIVATE EDITORIAL SIGNAL QUEUE
--     Signals are leads. impact/novelty/urgency rank review priority only.
-- ---------------------------------------------------------------------
create table apex.signals (
  id                    uuid primary key default gen_random_uuid(),
  signal_type           apex.signal_type not null,
  headline              text not null,
  summary               text not null,
  intake_item_ids       uuid[] not null default '{}',
  entity_ids            uuid[] not null default '{}',
  investigation_ids     uuid[] not null default '{}',
  confidence            numeric(5,4) not null check (confidence between 0 and 1),
  impact_score          numeric(5,4) not null default 0 check (impact_score between 0 and 1),
  novelty_score         numeric(5,4) not null default 0 check (novelty_score between 0 and 1),
  urgency_score         numeric(5,4) not null default 0 check (urgency_score between 0 and 1),
  editorial_state       apex.editorial_state not null default 'unreviewed',
  created_at            timestamptz not null default now(),
  reviewed_at           timestamptz,
  human_note            text
);

create index apex_signals_queue_idx
  on apex.signals (editorial_state, urgency_score desc, impact_score desc, created_at desc);
create index apex_signals_entities_gin_idx on apex.signals using gin (entity_ids);
create index apex_signals_investigations_gin_idx on apex.signals using gin (investigation_ids);

-- ---------------------------------------------------------------------
-- 17. PRIVATE ACCESS DEFAULTS
-- ---------------------------------------------------------------------
revoke all on all tables in schema apex from public, anon, authenticated;
revoke all on all sequences in schema apex from public, anon, authenticated;
grant select, insert, update, delete on all tables in schema apex to service_role;
grant usage, select on all sequences in schema apex to service_role;

alter default privileges in schema apex
  revoke all on tables from public, anon, authenticated;
alter default privileges in schema apex
  revoke all on sequences from public, anon, authenticated;

-- =====================================================================
-- REVIEW CHECKLIST BEFORE THIS BECOMES A REAL MIGRATION
-- ---------------------------------------------------------------------
-- [ ] Provision a dedicated Bay Evidence Supabase project.
-- [ ] Run this after 0001 in a development branch/project first.
-- [ ] Verify vector/halfvec operator class names against installed pgvector.
-- [ ] Decide whether sensitive tips belong in this database at all.
-- [ ] Generate TypeScript types and compare with src/lib/apex/contracts.ts.
-- [ ] Import only a small corpus sample; test entity and archive workflows.
-- [ ] Run Supabase security and performance advisors.
-- [ ] Confirm anon/authenticated cannot access apex schema or draft rows.
-- [ ] Verify semantic search uses the same embedding model/dimensions.
-- [ ] Add queue/Edge Function automation only after base schema is stable.
-- [ ] Promote this file into supabase/migrations only after review.
-- =====================================================================
