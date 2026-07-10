# Bay Evidence Security Policy

Bay Evidence is public-interest evidence infrastructure. Its primary security concerns include traditional application security risks and a second class of risks that are especially important for civic research systems: evidence corruption, provenance loss, unauthorized editorial promotion, deployment compromise, and privacy harm.

## Reporting a security issue

Do not open a public GitHub issue for a vulnerability that could expose sensitive information, compromise repository or deployment authority, permit unauthorized writes, or facilitate abuse.

Report suspected vulnerabilities privately to the project maintainer through the private security-reporting channel configured for the repository. If private vulnerability reporting is not enabled, contact the repository owner directly before disclosing technical details publicly.

A useful report should include:

- affected route, function, workflow, or dependency;
- reproduction steps;
- expected and observed behavior;
- impact assessment;
- whether data integrity, confidentiality, availability, or privacy is affected;
- evidence that the issue applies to this repository rather than a generic platform pattern.

## Security priorities

### 1. Evidence integrity

The canonical historical corpus, methodology definitions, corrections, evidence tiers, source identifiers, and source URLs must not be silently altered.

Controls include:

- stable historical IDs;
- corpus completeness validation;
- duplicate and gap detection;
- pull-request quality gates;
- Git history and attributable commits;
- review-required promotion from discovery queues into authoritative records;
- explicit correction and revision records.

### 2. Editorial pipeline integrity

Automated discovery, community submissions, and external feeds are untrusted inputs.

They must remain separate from the authoritative corpus until reviewed. `PENDING_REVIEW`, community context, discovery leads, and verified evidence are different states and must not be collapsed.

### 3. Deployment authority

Production deployment must originate from an approved repository state. Do not treat a visual-builder preview or generated branch as authoritative merely because it is publicly reachable.

### 4. Privacy and vulnerable populations

Bay Evidence must not become an infrastructure for locating or tracking vulnerable individuals.

Do not publish:

- private sleeping locations;
- unnecessary precise encampment coordinates;
- personally identifying information that is not essential to a documented public-interest accountability purpose;
- confidential shelter locations;
- medical information;
- survivor location data;
- information about minors that creates foreseeable safety risk.

### 5. Secrets

Never commit:

- API keys;
- service-role credentials;
- database passwords;
- deployment tokens;
- webhook secrets;
- private certificates;
- personal access tokens.

Use repository, organization, deployment-platform, or Codespaces secret storage appropriate to the environment.

## Supported security baseline

At minimum, changes affecting runtime behavior should be checked for:

- input validation;
- output encoding;
- safe external-link behavior;
- least-privilege workflow permissions;
- dependency risk;
- upstream timeout and malformed-response handling;
- public error-message leakage;
- rate and resource exhaustion;
- privacy implications of location data;
- authorization on write paths.

## Current architecture note

Do not assume the application uses Supabase or another database merely because it is developed or deployed through a platform that commonly integrates with one. Security findings must be grounded in the actual repository and deployment configuration.

At the time this policy was introduced, the core evidence corpus and current intake views were repository-backed. Any future database-backed community-input or moderation system must ship with explicit authorization rules and tests before public write access is enabled.

## Coordinated disclosure

The project intends to acknowledge good-faith reports, investigate them, and document material remediations. Public disclosure timing should account for user safety and remediation status.
