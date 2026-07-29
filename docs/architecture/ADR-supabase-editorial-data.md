# ADR: Supabase and editorial data

Status: Accepted — do not add Supabase

Date: 2026-07-29

Baseline commit: `4911d500c13bed92d160f1304b125973a99c333f`

## Decision

The Git repository remains the canonical source for the public corpus,
development feed, portal directory, report metadata, link-check evidence, and
records-request templates. No Supabase project was positively identified in
repository configuration, environment references, or package dependencies.
No connected project will be altered and no Supabase client will be added.

## Why

Current public workflows are static, reviewed, version-controlled, and protected
by a 127-record integrity gate. A database would add another canonical store
without solving a demonstrated public need. The repository can support the
portal directory, publication staging, asset metadata, and link-check history.

Private editorial intake and request correspondence could eventually justify a
database, but the current public contribution function does not establish a
verified Bay Evidence Supabase project or a complete authorization model.

## Data that must never become public by default

- Submitter contact information or private correspondence.
- Medical, immigration, disability, precise-location, or other sensitive data.
- Unreviewed allegations and records-request productions containing personal data.
- Credentials, service-role keys, private storage paths, and internal reviewer notes.

## Future decision threshold

Reconsider only after the owner identifies the correct project and approves a
specific private workflow that cannot remain static. Any implementation must
commit migrations and generated types, enable RLS on every exposed table, use
ownership predicates with both `USING` and `WITH CHECK`, avoid browser-visible
secret or service-role keys, use `security_invoker` views where supported, run
database advisors, and export a rollback snapshot before migration.

## Rollback and export

There is no migration to roll back. All current data remains exportable directly
from version-controlled JSON, Markdown, and generated manifests.

## Current platform review

The Supabase changelog was reviewed on 2026-07-29. Current breaking changes do
not affect this repository because no Supabase runtime, management-log call,
Realtime schema modification, or pinned extension exists here.
