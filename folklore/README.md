# Cultural Folklore & Historical Health Signals

> **Exploratory Cultural & Historical Signal — Not Medical Advice.**
> This section documents CARE-compliant schemas, governance safeguards, and future curated clusters connecting multi-variant historical folklore and oral traditions to testable biomedical questions. Nothing in `/folklore/` diagnoses disease, establishes ancestry-based risk, measures prevalence, or recommends remedies.

## Navigation

- [Weight Calculator & Lab Context](../index.html)
- [US vs. Country Guideline Bridge](../bridge/index.html)
- [Global Health Atlas](../atlas/index.html)
- [Governance & Stewardship Policy](GOVERNANCE.md)
- [Tracking Issue #141](https://github.com/PortalHunter/Ethnicity-Based-Optimal-Weight/issues/141)

## Public Scope vs. Raw Intake

To keep this public repository respectful, lawful, and high-signal, `/folklore/` contains **only**:

1. **Governance & release gates** — [GOVERNANCE.md](GOVERNANCE.md).
2. **Six-entity research dossier schema** — [schema/folklore-research.schema.json](schema/folklore-research.schema.json), formalizing `story_family`, `attestation`, `relationship`, `feature`, `hypothesis`, and `review` so distinct variants, dates, translation chains, nonmedical alternatives, and negative controls are never collapsed.
3. **Public cluster bundle schema & dataset** — [../data/schemas/folklore-clusters.schema.json](../data/schemas/folklore-clusters.schema.json) and [../data/folklore-clusters.json](../data/folklore-clusters.json), strictly restricted to `APPROVED_SCOPED`, metadata-and-paraphrase-only clusters with at least two distinct dated attestations.

Unscreened bulk catalog dumps, copyrighted full texts, private informant details, and internal staging notes are excluded from public branches and enforced by CI (`scripts/check-folklore.mjs` and `scripts/check-public-boundary.mjs`).

## Six-Entity Variant-Aware Model

| Entity | Role | Key Safeguard |
|---|---|---|
| `story_family` | Research motif grouping | Explicitly non-genealogical; marks literary negative controls |
| `attestation` | Single dated source, edition, or archival locator | `full_text_included: false`, `living_informant_pii_included: false`, `indigenous_restricted: false` |
| `relationship` | Edge between two attestations | Defaults to `unknown`; distinguishes copies/translations from independent tellings |
| `feature` | Separated narrative elements | Isolates `reported_experience`, `narrative_explanation`, `practice_or_remedy`, and `reported_outcome` |
| `hypothesis` | Candidate scientific question | Requires `alternative_nonmedical_explanations`, `falsifiable_predictions`, and peer-reviewed citations |
| `review` | Human governance & hygiene sign-off | Records cultural gate clearance and `APPROVED_SCOPED` or `negative_control_confirmed` outcome |

## Related Public Standards & Resources

- [CARE Principles for Indigenous Data Governance](https://www.gida-global.org/careprinciples) — stewardship framework for collective benefit, authority to control, responsibility, and ethics.
- [D-PLACE](https://d-place.org/) — Database of Places, Language, Culture and Environment (external cross-reference for cultural/ecological dataset conventions).
- [National Folklore Collection (Dúchas)](https://www.duchas.ie/en/info/cbe) — archival provenance and collection-specific reuse terms example.
