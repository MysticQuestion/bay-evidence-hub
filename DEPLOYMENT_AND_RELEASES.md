# Bay Evidence Deployment and Releases

## Source of truth

The canonical source of truth is the GitHub repository.

Production should deploy from an approved repository state, not from an unreviewed visual-builder preview, detached generated branch, local-only file, or unpublished patch.

## Release principles

1. Build from a known commit SHA.
2. Run the quality gate before release.
3. Preserve corpus integrity checks.
4. Do not deploy unreviewed changes to evidence states or methodology.
5. Record the production commit.
6. Keep deployment credentials outside the repository.
7. Treat failed or partial deployment as an operational incident, not as evidence that the source repository is wrong.

## Required release checks

At minimum:

```text
npm install --legacy-peer-deps --no-audit --no-fund
npm run corpus:validate
npm run build
npx tsc --noEmit
```

Run lint and any added tests or accessibility checks when configured.

## Visual-builder synchronization

Lovable can be used for interface development and preview, but the repository remains authoritative.

Before public release:

- confirm the builder is synchronized to the intended commit;
- confirm route generation and build completed;
- compare the public deployment to the approved repository state;
- do not assume a published project URL contains the newest code merely because the project is marked published.

## Rollback

A rollback should identify:

- affected deployment;
- bad commit or configuration change;
- last known good commit;
- whether evidence data changed;
- whether a correction or public notice is required.

Do not delete the Git history of a faulty evidence change. Revert it and preserve the audit trail.

## Environment configuration

Secrets belong in the appropriate environment secret store. Development and production credentials should be separate where the external service supports separation.

Document required variable names without documenting secret values.

## Release record

Recommended release metadata:

- release date;
- commit SHA;
- deployment URL;
- deployment platform;
- quality-gate result;
- corpus manifest result;
- migration status, when applicable;
- rollback target;
- release owner.
