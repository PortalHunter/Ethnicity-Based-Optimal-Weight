# Global Medical Authority Atlas — Open-Infrastructure Contract & QA Design

**Date:** 2026-12-26  
**Issue:** `#74` (related: `#64`, `#66`, `#27`, `#72`)  
**Scope:** Integration feasibility, licensing/attribution risk register, candidate PROV-O / SSSOM / SHACL graph contract, negative-fixture QA design, and Team E refresh/diff monitoring handoff.  
**Governance boundary:** This document is an architecture and QA design artifact. It does **not** authorize automatic ingestion, clinical release, formula changes, or unapproved edits to `data/country-guidelines.json`, `data/atlas-lineage.json`, or `data/folklore-clusters.json`. All clinical guidance remains gated by human `APPROVED_SCOPED` review and issue `#27`.

---

## 1. Current Live Baseline on `main`

As of commit `2377de0` (post PR `#174`, `#175`, `#176`):

| Artifact | Live Count / Coverage | Provenance & Gate |
| --- | --- | --- |
| `data/country-guidelines.json` | 203 items, 7/7 conditions, 84 jurisdictions | `APPROVED_SCOPED` only; validated by `scripts/check-country-guidelines.mjs` |
| `data/atlas-lineage.json` | 268 items, 9 condition keys, 251 ISO areas | `APPROVED_SCOPED` only; validated by `scripts/check-atlas-lineage.mjs` |
| `atlas/journals.json` | 255 verified regional OA journals across 13 discovery indexes | PR `#174` (DOAJ / OpenAlex provenance + HTTPS checks) |
| `atlas/data.js` & `atlas/globe-data.js` | 248 UN M49 areas, 85/302 `B:*` orgs ROR-matched, 18 enriched via Europe PMC, 85 cross-border `research` collaboration edges (`2 → 87`) | PR `#175` (live PubMed/DOI HTTPS checks; 95/95 probed) |
| `data/folklore-clusters.json` | 389 CARE-compliant cultural/historical clusters | `scripts/check-folklore.mjs` |

**Count reconciliation (`main` `57ab97f`, checked 2026-12-30):** the rows above are the `#74` baseline at `2377de0`. Live `main` is now 275 Guideline Bridge comparisons across 137 jurisdictions (1986–2026), 328 lineage entries across 251 ISO areas, 685 institutions, 616 globe nodes / 850 edges, a 1,736-cell coverage grid, and 389 folklore clusters (67 negative controls). Journal and ROR figures in the historical rows were not re-counted in this note.

Zero calculator formulas (`preview-assets/core.js`, `optimal_body_weight_calculator-9.html`), clinical thresholds, or release gates are modified under `#74`.

---

## 2. Integration Opportunity Matrix

Classification taxonomy from `#74`:
- `LINK_ONLY`: Link out to official pages/identifiers; do not mirror bulk datasets.
- `QUERY_ON_DEMAND`: Query bounded APIs during human-supervised enrichment/audit runs; persist only verified, attributed snapshots.
- `SNAPSHOT_CANDIDATE`: Openly licensed metadata suitable for pinned, versioned static snapshots after licensing/QA review.
- `DO_NOT_INGEST`: Excluded from bulk ingestion (patient-level risk, licensing mismatch, or out-of-scope claims).

| Infrastructure | Official URL | Live Status in Repo | Classification | Open-Source / Data License | API / Operational Limits | Key Integrity Constraint |
| --- | --- | --- | --- | --- | --- | --- |
| **ROR** (Research Organization Registry) | https://ror.org/ | **LIVE** (PR `#175`: 85/302 `B:*` identity-only orgs matched via `api.ror.org`) | `SNAPSHOT_CANDIDATE` / `QUERY_ON_DEMAND` | Data: **CC0 1.0**; Code: open-source (MIT/Apache per repo) | Public REST API (rate-limited polite usage; downloadable data dump available) | ROR persistent ID confirms *research org identity*, **not** legal ministry mandate or regulatory authority. Same-name joins require country/domain checks. |
| **OpenAlex** | https://openalex.org/ | **LIVE (bounded)** (PR `#174`: journal metadata; PR `#175` noted shared-IP `429` daily cap) | `SNAPSHOT_CANDIDATE` / `QUERY_ON_DEMAND` | Data: **CC0 1.0**; Code: Apache 2.0 / MIT | Unauthenticated shared-IP daily credit cap (`429`); polite pool (`mailto`) or API key recommended for batch runs | Index entry ≠ peer-reviewed clinical authority. Topic tags and institution links can misattribute multi-campus or homonymous orgs. |
| **Europe PMC** | https://europepmc.org/ | **LIVE** (PR `#175`: 18 orgs enriched via `resultType=core`, 85 research edges) | `QUERY_ON_DEMAND` | Metadata searchable freely; **article full-text rights vary per paper** (CC BY, CC BY-NC, publisher ©) | Generous REST API; paginate cautiously and honor rate limits | Metadata availability ≠ full-text redistribution rights. Always link to PubMed/PMC/DOI rather than copying copyrighted prose. |
| **DOAJ** (Directory of Open Access Journals) | https://doaj.org/ | **LIVE** (PR `#174`: part of 255 journals in `atlas/journals.json`) | `SNAPSHOT_CANDIDATE` | Metadata/CSV: **CC0** (verify current API terms per snapshot); Code: Apache 2.0 | Public API & downloadable journal CSV; bounded polling | OA journal listing confirms publishing/licensing status, **not** scientific quality or absence of individual article retractions. |
| **Crossref** | https://www.crossref.org/ | **Candidate** (DOI links exist across records; no automated update/retraction poller yet) | `QUERY_ON_DEMAND` | Bibliographic metadata: largely unrestricted/facts (verify **abstracts** separately — publisher ©); Code: open-source | Polite pool (`mailto`) / rate-limited REST API; Retraction Watch integration in Crossref metadata | Correction/retraction/update flags (`updated-by`) require primary-venue confirmation before status change. |
| **Wikidata / Wikibase** | https://www.wikidata.org/ | **Candidate** (not auto-imported) | `LINK_ONLY` / `QUERY_ON_DEMAND` | Data: **CC0 1.0**; Software: GPL / open-source | SPARQL endpoint timeouts & query throttling; user-agent policy required | Crowd-sourced multilingual aliases and temporal statements are **discovery leads**, never independent legal verification. |
| **OpenCitations** | https://opencitations.net/ | **Candidate** (not yet integrated) | `QUERY_ON_DEMAND` | Index data: **CC0**; Code: ISC / open-source | Public REST API (token optional for higher rate); variable regional/non-English coverage | Being cited ≠ scientific endorsement. Use only to surface related, replicating, or contradicting studies. |
| **OpenAIRE Graph** | https://graph.openaire.eu/ | **Candidate** (not yet integrated) | `LINK_ONLY` / `QUERY_ON_DEMAND` | Graph metadata: largely CC BY / CC0 depending on upstream record (verify record-level license) | Rate-limited API; large dumps unsuitable for static Pages repo | Funding/project links ≠ authorship, governmental authority, or clinical endorsement. |
| **Mondo Disease Ontology** | https://mondo.monarchinitiative.org/ | **Candidate** (not yet integrated) | `SNAPSHOT_CANDIDATE` | Ontology: **CC BY 4.0** (requires attribution & release version tracking) | GitHub/OBO releases; pin exact version tag | Condition normalization must **not** collapse risk markers, diagnoses, family history, and subtypes into equivalent clinical states. |
| **WHO Global Index Medicus** | https://www.globalindexmedicus.net/ | **LIVE (index catalog)** (`C:index:GIM` + regional IMEMR/IMSEAR/AIM/WPRIM/LILACS in `atlas/journals.json`) | `LINK_ONLY` / `QUERY_ON_DEMAND` | Verify per-record publisher copyright; index links ≠ open reuse rights | Regional portals vary in API/export stability and uptime | Crucial for non-English/regional literature discovery; always preserve original publisher link and language metadata. |
| **Open Targets Platform** | https://platform.opentargets.org/ | **Reference only** | `LINK_ONLY` | Platform code: Apache 2.0; integrated third-party datasets carry heterogeneous licenses | GraphQL/data dumps; not suited for static site runtime | Association scores (genetics–disease–target) ≠ clinical applicability or ancestry-specific safety guidance. |
| **Global.health** | https://global.health/ | **Reference only** | `DO_NOT_INGEST` | Open-source pipelines; check dataset-specific terms | N/A | **Zero patient-level or identifiable health records** may ever be ingested into Ancestry Health. |
| **Natural Earth** | https://www.naturalearthdata.com/ | **LIVE** (coastline rings & land dots in `atlas/globe-data.js`) | `SNAPSHOT_CANDIDATE` | **Public Domain** | Static files; pin version & document boundary policy | Map geometry never settles sovereignty, WHO membership, or territorial health jurisdiction. |
| **OpenStreetMap (OSM)** | https://www.openstreetmap.org/ | **Not used** | `DO_NOT_INGEST` (current phase) | **ODbL 1.0** (attribution + **Share-Alike** on derived databases) | Tile servers forbid bulk scraping | ODbL share-alike obligations require legal review before mixing with non-ODbL static JSON bundles. Prefer Natural Earth public domain geometry. |
| **MapLibre GL JS / Cytoscape.js** | https://maplibre.org/ · https://js.cytoscape.org/ | **Not used** (current `/atlas/` uses zero-CDN custom SVG/Canvas) | `LINK_ONLY` (future UI option for `#72`) | MapLibre: BSD-3; Cytoscape.js: MIT | Local vendoring required to preserve zero-CDN CSP | Keep accessible, searchable HTML table alternative regardless of visualization library. |

---

## 3. Source, Licensing & Attribution Risk Register

| Risk ID | Source / License Class | Risk Description | Mitigation / Control | Status |
| --- | --- | --- | --- | --- |
| `LIC-01` | **Open-source code vs. data license** (ROR, OpenAlex, Wikidata, Crossref, Mondo) | Conflating permissive code licenses (MIT/Apache) with underlying dataset or third-party record licenses. | Record separate `code_license` and `data_license` fields per snapshot; never assume API accessibility grants redistribution rights. | Active control |
| `LIC-02` | **Publisher copyright on abstracts & full text** (Europe PMC, Crossref, GIM) | Copying copyrighted abstracts, tables, or clinical prose into public JSON or Markdown. | Link-only attribution to HTTPS DOI/PubMed/publisher URLs; store concise factual summaries written independently with provenance metadata. | Active control |
| `LIC-03` | **CC BY 4.0 attribution obligations** (Mondo, CC BY articles/metadata) | Using ontology terms or CC BY metadata without attribution, license link, or release version. | Pin ontology/snapshot release version and emit an attribution block in `docs/research/` and `/atlas/` footer when integrated. | Required before Mondo adoption |
| `LIC-04` | **ODbL 1.0 Share-Alike** (OpenStreetMap) | Combining ODbL-derived geometries/POIs into a unified database triggers share-alike obligations. | Do **not** ingest OSM into `public-repo/data/` or `atlas/data.js`. Use Natural Earth (Public Domain) for base coastline/land geometry. | Mitigated (`DO_NOT_INGEST`) |
| `LIC-05` | **API rate limits & availability** (OpenAlex `429`, Wikidata SPARQL timeouts) | Unauthenticated shared-IP exhaustion (observed directly during PR `#175` enrichment) causes partial/non-reproducible runs. | Cache raw API responses in an offline staging dir with snapshot timestamps; prefer polite pool headers and bounded retries; never fail closed silently by fabricating missing records. | Observed & documented |
| `LIC-06` | **Retraction / errata drift** (Crossref, Europe PMC, journals) | Cited guidance or research articles can be retracted, corrected, or superseded after initial capture. | Implement periodic Crossref `updated-by` / Europe PMC status checks (Team E workflow below) with human review before changing live status. | Queued (Team E) |
| `LIC-07` | **Privacy & patient-level data** (Global.health, cohort portals) | Accidental ingestion of identifiable or microdata records. | Strict `DO_NOT_INGEST` rule for individual/patient-level health records; only aggregate, cited public guidance and metadata allowed. | Active control |
| `LIC-08` | **CARE Principles & cultural data** (`data/folklore-clusters.json`) | Misappropriating Indigenous or community-governed health knowledge or omitting consent/provenance context. | Keep cultural/historical signals segregated from clinical calculators; preserve community attribution and `scripts/check-folklore.mjs` checks. | Active control |

---

## 4. Candidate PROV-O / SSSOM / SHACL Graph Contract

This contract defines the target interoperability model for **candidate** assertions sourced from external open infrastructure. Standards enforce **traceability and structure**, never scientific truth or legal authority.

### 4.1 Five Independent Status Dimensions (No Single "Verified" Flag)

Every externally linked record or assertion must track five orthogonal dimensions:
1. `entity_identity_status`: e.g., `matched_exact`, `matched_close`, `ambiguous`, `no_match`, `rejected`
2. `jurisdictional_scope_status`: e.g., `official_mandate_verified`, `research_body_only`, `advocacy_group`, `territory_devolved`, `disputed_or_unknown`
3. `source_authenticity_status`: e.g., `active_primary`, `archived_historical`, `retracted`, `corrected_superseded`, `inaccessible_paywalled`, `link_broken`
4. `scientific_appraisal_status`: e.g., `appraised_bounded`, `primary_source_check_pending`, `conflicting_evidence`, `not_appraised`
5. `release_approval_status`: strictly `APPROVED_SCOPED` in public production bundles (`data/*.json`), otherwise held in off-repo staging pending issue-backed review (`#27`).

### 4.2 Mapping Semantics (SSSOM-Compatible)

All entity joins must carry a qualified mapping predicate—never a bare `sameAs`:
- `skos:exactMatch` (exact identity confirmed by persistent ID + country + official domain)
- `skos:closeMatch` (likely match; requires human disambiguation)
- `skos:broadMatch` / `skos:narrowMatch` (e.g., parent ministry vs. disease-specific agency; sovereign vs. dependent territory)
- `skos:relatedMatch` (affiliation/collaboration without identity equivalence)
- `ambiguous` / `rejected` (preserved explicitly with `competing_candidate_ids` and `mapping_justification` to prevent re-suggesting known false positives)

### 4.3 Provenance & Temporal Statements (PROV-O-Compatible)

Each assertion includes:
- `assertion_id` (immutable internal ID) & `source_native_id` (e.g., ROR ID, DOI, PMID, OpenAlex ID, Wikidata QID)
- `prov:hadPrimarySource` (`source_url`, HTTPS required unless explicitly flagged `verification_exception_flag: true` with rationale)
- `prov:wasGeneratedBy` (`agent_or_tool`, `transform_version`, `snapshot_date`, `checked_at`)
- `valid_from` / `valid_to` (ISO-8601 date or year when known) and `aliases[]` (required when an institution has been renamed or reorganized)
- `m49_area` (explicit UN M49 code; separate from `publication_country` and `study_population_location`)
- `license_ref` (explicit SPDX or URL license string for the *metadata*, separate from full-text rights)
- `conflicts_with[]` (preserves contradictory source assertions side by side rather than overwriting earlier records)

### 4.4 Structural Validation (SHACL-Compatible Constraints) & Negative Fixtures

Machine-readable negative fixtures live in [`docs/research/fixtures/open_infra_negative_fixtures.json`](fixtures/open_infra_negative_fixtures.json) and are verified deterministically by `tests/open-infra-contract.test.mjs`. Five mandatory rejection classes are enforced:

| Fixture ID | Rejection Class | Rule Code | What Fails |
| --- | --- | --- | --- |
| `NEG-001` | False same-name organization join | `FALSE_SAME_NAME_JOIN` | `skos:exactMatch` asserted between two orgs with identical names in different `m49_area`s or different official domains without disambiguation. |
| `NEG-002` | Retracted study presented as active clinical guidance | `RETRACTED_AS_ACTIVE_GUIDANCE` | `source_authenticity_status: "retracted"` paired with `release_approval_status: "APPROVED_SCOPED"` or `active_clinical_guidance: true`. |
| `NEG-003` | Renamed ministry without alias/temporal provenance | `RENAMED_MINISTRY_MISSING_PROVENANCE` | `is_renamed_institution: true` missing `aliases` (previous official name) or missing `valid_from` / `valid_to` temporal provenance. |
| `NEG-004` | Parent-territory confusion | `PARENT_TERRITORY_CONFUSION` | Sovereign parent entity (`parent_m49_area`) asserted with `skos:exactMatch` or collapsed onto a dependent territory (`m49_area != parent_m49_area`). |
| `NEG-005` | Non-DOI / non-HTTPS source missing explicit verification flag | `UNVERIFIED_NON_DOI_NON_HTTPS` | Source lacks a valid DOI and does not use `https://` while `explicit_verification_flag !== true` (or lacks a non-empty `verification_basis`). |

Additional schema invariants enforced by the same contract:
- Candidate assertions from external APIs cannot self-promote to `APPROVED_SCOPED`.
- `conflicts_with` entries are append-only; new upstream data never erases prior snapshots.

---

## 5. Team E Refresh, Diff Monitoring & Handoff Design

### 5.1 Recommended Priority Order
1. **Priority 1 (Already Live, Formalize Refresh):** **ROR** (`CC0`) + **Europe PMC** (`resultType=core`) — lowest licensing friction, highest identity/edge precision, already proven in PR `#175`.
2. **Priority 2 (Next Candidate):** **Crossref** polite-pool `updated-by` / retraction check — lightweight DOI-level safety signal to detect errata and retractions across existing `country-guidelines.json` and `atlas-lineage.json` DOIs.
3. **Priority 3 (Deferred / Bounded):** **OpenAlex** (with API key or institutional polite pool to avoid shared-IP `429` limits) and **Mondo** (only once CC BY 4.0 attribution footer + version pinning are wired).
4. **Explicitly Deferred / Excluded:** **OpenStreetMap** (`ODbL` share-alike conflict) and **Global.health** (`DO_NOT_INGEST` patient-level boundary).

### 5.2 Refresh & Human-Reviewable Diff Workflow
1. **Pinned Fetch (Offline Staging):** Fetch bounded API payloads into an off-repo staging directory tagged with `snapshot_date` and `transform_version`.
2. **Deterministic Validator Gate:** Run the SHACL-equivalent validator (negative-fixture contract + `check-country-guidelines.mjs` + `check-atlas-lineage.mjs` + `check-public-boundary.mjs`).
3. **Append-Only Diff Report:** Produce a human-reviewable JSON/Markdown diff classifying changes as `new_candidate`, `identity_alias_update`, `retraction_or_correction_alert`, `link_broken`, or `conflicting_source`. Never silently overwrite prior assertions.
4. **Issue-Backed Review & Rollback:** Route clinical or guideline status changes through `#27` (human `APPROVED_SCOPED` sign-off). All public promotions happen on feature branches via PR, preserving one-commit git revert rollback.
5. **Attribution & Compliance Checklist (Before Every Merge):**
   - [ ] `data_license` and `code_license` verified separately.
   - [ ] Zero copyrighted abstracts/full text copied.
   - [ ] HTTPS links probed or explicitly flagged with verification basis.
   - [ ] Zero `public-repo` boundary violations (`check-public-boundary.mjs`).
   - [ ] Zero changes to calculator formulas or clinical thresholds unless separately approved under `#27`.

### 5.3 Definition-of-Done Check Against `#74`
- Integration opportunity matrix: **Complete** (Section 2).
- Source/licensing & attribution risk register: **Complete** (Section 3).
- PROV-O / SSSOM / SHACL candidate graph contract + negative fixtures + automated tests: **Complete** (Section 4, `fixtures/open_infra_negative_fixtures.json`, `tests/open-infra-contract.test.mjs`).
- Live bounded matching & provenance-first enrichment pilot: **Live on `main`** via PR `#174` (255 journals) and PR `#175` (85/302 ROR matches, 18 Europe PMC enrichments, 85 cross-border research arcs).
- Team E refresh/diff monitoring handoff design: **Complete** (Section 5).
- Zero automatic clinical release & zero calculator changes: **Verified** (fail-closed gates untouched).
