# Cultural Folklore & Historical Health Signals

> **Exploratory Cultural & Historical Signal — Not Medical Advice.**
> This section documents CARE-compliant schemas, governance safeguards, and 12 curated multi-variant clusters connecting historical folklore and oral traditions to testable biomedical questions. Nothing in `/folklore/` diagnoses disease, establishes ancestry-based risk, measures prevalence, or recommends remedies.

## Navigation

- [Open the Cultural Folklore Showcase (live page)](index.html)
- [Weight Calculator & Lab Context](../index.html)
- [US vs. Country Guideline Bridge](../bridge/index.html)
- [Global Health Atlas](../atlas/index.html)
- [Governance & Stewardship Policy](GOVERNANCE.md)
- [Tracking Issue #141](https://github.com/PortalHunter/Ethnicity-Based-Optimal-Weight/issues/141)

## Public Scope vs. Raw Intake

To keep this public repository respectful, lawful, and high-signal, `/folklore/` contains **only**:

1. **Interactive showcase UI** — [index.html](index.html), `folklore.css`, and `folklore.js` (strict CSP, zero external runtime fetches, side-by-side motif variant comparator, and non-clinical banner).
2. **Governance & release gates** — [GOVERNANCE.md](GOVERNANCE.md).
3. **Six-entity research dossier schema** — [schema/folklore-research.schema.json](schema/folklore-research.schema.json), formalizing `story_family`, `attestation`, `relationship`, `feature`, `hypothesis`, and `review` so distinct variants, dates, translation chains, nonmedical alternatives, and negative controls are never collapsed.
4. **Public cluster bundle schema & dataset** — [../data/schemas/folklore-clusters.schema.json](../data/schemas/folklore-clusters.schema.json) and [../data/folklore-clusters.json](../data/folklore-clusters.json), strictly restricted to `APPROVED_SCOPED`, metadata-and-paraphrase-only clusters with at least two distinct dated attestations.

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

## Curated Multi-Variant Clusters (`data/folklore-clusters.json`)

The `APPROVED_SCOPED` public bundle currently contains **12 globally diverse clusters** (38 dated attestations across 38 unique verified HTTPS citations), strictly separating reported experiences, narrative explanations, historical practices/remedies, candidate biomedical questions, and nonmedical alternatives.

| ID | Cluster | Regions | Dated Attestations | Candidate Question / Control Role |
|---|---|---|---|---|
| `SEED-FOLKLORE-001` | `bangungot-lai-tai-pokkuri-nocturnal-death` | Philippines, NE Thailand, Japan | 3 | SUNDS / Brugada nocturnal arrhythmia hypotheses (distinct from nonfatal sleep paralysis) |
| `SEED-FOLKLORE-002` | `alpdrucken-batibat-pisadeira-sleep-pressure` | Germany, Philippines, Brazil, Italy | 4 | REM sleep-paralysis muscle atonia vs. night-spirit legend copying (nonfatal) |
| `SEED-FOLKLORE-003` | `pythagorean-mediterranean-fava-bean-g6pd` | S. Italy, Greece, Mediterranean | 3 | Oxidative hemolysis / *G6PD* favism vs. symbolic Pythagorean taboos |
| `SEED-FOLKLORE-004` | `pastoralist-milk-traditions-lactase-persistence` | East Africa, N./C. Europe, Eurasia | 3 | Convergent *MCM6*/*LCT* adaptation vs. fermentation and dairying history |
| `SEED-FOLKLORE-005` | `polished-rice-kakke-beriberi-thiamine` | Japan, Java, Maritime E./SE Asia | 3 | Rice-bran thiamine (vitamin B1) depletion vs. miasma/contagion models |
| `SEED-FOLKLORE-006` | `winter-evergreen-anneda-scurvy-ascorbate` | St. Lawrence Valley, N. Atlantic, N. Europe | 3 | Ascorbate reversal of scurvy vs. botanical ambiguity (conifer toxicity warning) |
| `SEED-FOLKLORE-007` | `mesoamerican-nixtamal-maize-vs-pellagra` | Mesoamerica, Italy/Spain, US South | 2 | Alkaline nixtamalization niacin release vs. dietary diversity and monocrop poverty |
| `SEED-FOLKLORE-008` | `southern-african-iron-brewing-ferroportin` | Zimbabwe, South Africa, Sub-Saharan Africa | 3 | Iron-drum leaching + *SLC40A1* `Q248H` vs. colonial vessel shift (distinct from *HFE*) |
| `SEED-FOLKLORE-009` | `podagra-king-disease-lore-vs-urate-genetics` | Mediterranean/UK, Māori, Polynesia | 3 | Inherited urate transporters vs. stigmatizing "Disease of Kings" satire and lead confounding |
| `SEED-FOLKLORE-010` | `andean-soroche-mountain-lore-hypoxia-epas1` | Andes (Peru/Bolivia), Tibet | 3 | Hypobaric hypoxia & convergent *EPAS1* selection vs. "ore-vapor" metaphors |
| `SEED-FOLKLORE-011` | `irish-falling-sickness-holy-well-lexicon` | Ireland, Western Europe | 4 | Historical "falling sickness" pooling epilepsy, syncope, and functional episodes (Dúchas) |
| `SEED-FOLKLORE-012` | `literary-magical-cure-and-animal-fable-controls` | Philippines, Borneo, Norway, Flanders | 4 | **Negative-control cluster:** *Ibong Adarna*, *Gamong*, and ATU 2 bear-tail fables (no biomedical inference) |

## Related Public Standards & Resources

- [CARE Principles for Indigenous Data Governance](https://www.gida-global.org/careprinciples) — stewardship framework for collective benefit, authority to control, responsibility, and ethics.
- [D-PLACE](https://d-place.org/) — Database of Places, Language, Culture and Environment (external cross-reference for cultural/ecological dataset conventions).
- [National Folklore Collection (Dúchas)](https://www.duchas.ie/en/info/cbe) — archival provenance and collection-specific reuse terms example.
