# Bay Evidence Bilingual Flyer & Resource Directory Workflow (EN + ES)

Every Bay Evidence public-service flyer, outreach triage card, county directory, and field guide—**past, current, and future**—ships simultaneously in **English (`EN`)** and **Spanish (`ES`)** and is categorized on the designated [`/resources`](../src/routes/resources.tsx) page (linked in the global footer of every page via [`SiteFooter`](../src/components/site-chrome.tsx)).

Build-time parity is enforced automatically by [`scripts/check-bilingual-flyers.mjs`](../scripts/check-bilingual-flyers.mjs) during `bun run site:validate` and `bun run build`. Dropping a single-language PDF into `public/downloads/` without its translated counterpart and category entry will fail the build.

---

## 1. Cohesive Category Taxonomy (`/resources` & `/flyers`)

Assign every new bilingual flyer pair to one of the five canonical categories in [`src/lib/bilingual-resource-hub.ts`](../src/lib/bilingual-resource-hub.ts):

| Category Key | Code | Scope |
| --- | --- | --- |
| `triage-211` | `CAT-01` | 2-1-1 & 3-1-1 switchboards, 10-digit VoIP lines, Coordinated Entry, emergency shelter, street outreach cards, survival manuals |
| `legal-rights` | `CAT-02` | Free civil legal-aid clinics, Superior Court Self-Help, immigration rapid response, civil rights, medical appeals, privacy & labor enforcement |
| `housing-tenants` | `CAT-03` | Municipal rent boards, rent stabilization & Just Cause ordinances, AB 1482, building code inspection, back-rent relief, eviction timelines |
| `benefits-identity` | `CAT-04` | Medi-Cal, CalFresh, CalWORKs, GA/CAAP, IHSS, utility/transit cross-discounts, vital records, `$0` DMV ID waivers (`DL 933`), consumer-file audits |
| `institutional` | `CAT-05` | Bay Evidence mission, accountability standards, and nine-county civic architecture |

---

## 2. Editorial & Translation Standards (English & California Civic Spanish)

1. **Direct, Factual Civic Register (Zero Disclaimers):**
   - State verified street addresses, 10-digit phone numbers, walk-in hours, main points of contact, and statutory code sections directly (`CCP § 1167`, `HSC § 1368`, `DMV Form DL 933`, `HSC § 103577`).
   - Do **not** include boilerplate legal disclaimers (*"not legal advice"*, *"for informational purposes only"*, *"no constituye asesoramiento legal"*, etc.) in English or Spanish.
2. **Official California Spanish Program Terminology:**
   - Keep official California program proper nouns recognizable alongside idiomatic Spanish explanations so callers are understood immediately by county intake workers:
     - **Coordinated Entry:** *Entrada Coordinada (Coordinated Entry)*
     - **Housing Resource Center:** *Centro de Recursos de Vivienda (HRC)*
     - **Unlawful Detainer (eviction lawsuit):** *Demanda de Desalojo (Unlawful Detainer — 10 días hábiles judiciales para responder)*
     - **Just Cause for Eviction:** *Ordenanza de Causa Justa contra Desalojos (Just Cause)*
     - **Notice of Action (NOA) & Aid Paid Pending:** *Aviso de Acción (Notice of Action) y Pago Continuo Durante la Apelación (Aid Paid Pending)*
     - **State Fair Hearing:** *Audiencia Estatal Imparcial (State Fair Hearing — 1-800-743-8525)*
     - **Urgent Independent Medical Review:** *Revisión Médica Independiente Urgente (IMR — fallo en 72 horas ante el DMHC)*
     - **No-Fee Homeless ID Waiver:** *Exención de Tarifa a $0 para Identificación del DMV (Formulario DL 933)*
3. **Canonical Civic Editorial Modernism Print Aesthetic:**
   - Warm newsprint paper (`#FAF8F4`), deep archival ink (`#11161D`), Bay Evidence civic brick accent (`#9E2A2B`), display serif (`Source Serif 4`), body sans (`Inter` / `Plus Jakarta Sans`), and tabular monospace (`JetBrains Mono`) for phone numbers, statutory clocks, and form codes.
   - Non-color county glyphs (`■ Alameda`, `▲ Contra Costa`, `● San Francisco`, `◆ All 3 Counties`) so black-and-white photocopies remain 100% legible.

---

## 3. Step-by-Step Procedure for Publishing a Future Flyer

1. **Author Both Editions Together:**
   - Copy [`scripts/flyer-press/new_bilingual_flyer_template.py`](../scripts/flyer-press/new_bilingual_flyer_template.py) (powered by [`scripts/flyer-press/build_helpers.py`](../scripts/flyer-press/build_helpers.py)).
   - Populate `EN_CONTENT` and `ES_CONTENT` side-by-side and render both PDFs directly into `public/downloads/<slug>-en.pdf` and `public/downloads/<slug>-es.pdf`.
   - Confirm zero layout overflow (`[vOvf=0px/hOvf=0px]`) in the script output and visually inspect the rendered pages.
2. **Register in Both Catalogs:**
   - Add the new `BilingualFlyerRecord` under its category in `BILINGUAL_FLYER_CATALOG` inside [`src/lib/bilingual-resource-hub.ts`](../src/lib/bilingual-resource-hub.ts) (which automatically populates `/resources` and `/flyers`).
   - Add the matching record (`pdf_url_en` + `pdf_url_es`) to `flyers_and_guides` in [`data/publications-manifest.json`](../data/publications-manifest.json).
   - If the flyer introduces a new physical walk-in intake site in Alameda, Contra Costa, or San Francisco County, geocode its street address against the US Census Geocoder and append a `MapResourcePin` in [`src/lib/three-county-map-data.ts`](../src/lib/three-county-map-data.ts).
3. **Run Full Verification:**
   ```bash
   bun run bilingual:check
   bun run assets:check
   bun run links:check
   bun run build
   ```
