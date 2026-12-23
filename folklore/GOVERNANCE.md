# Cultural Folklore & Historical Health Signals — Governance & Stewardship Policy

> **Exploratory Cultural & Historical Signal — Not Medical Advice.**
> This policy governs all public schemas, documentation, and curated cluster summaries in `/folklore/` and `data/folklore-clusters.json`. Folklore records are historical and ethnographic leads only. They never diagnose conditions, establish ancestry-based genetic risk, measure disease prevalence, recommend traditional remedies, or modify calculator math.

## 1. CARE Principles & Copyright Stewardship

All public folklore records follow the [CARE Principles for Indigenous Data Governance](https://www.gida-global.org/careprinciples) (**Collective Benefit, Authority to Control, Responsibility, Ethics**) alongside copyright and archival terms:

- **Metadata and brief paraphrase only (`metadata_and_brief_paraphrase_only`):** This public repository never mirrors copyrighted full texts, modern translations, oral audio recordings, manuscript scans, or bulk unscreened catalog dumps.
- **Institutional terms supersede repository licenses:** Archive-specific conditions (for example, the [National Folklore Collection / Dúchas](https://www.duchas.ie/en/info/cbe)) govern reuse independently of repository licensing. When rights are unclear, items remain `link_only` metadata off the public showcase.
- **Indigenous authority and sensitivity:** Stories flagged as Indigenous-restricted or culturally sensitive (`indigenous_restricted: true`) are hard-blocked from public release.
- **No living-informant PII:** Public entries must never disclose names, locations, or identifying details of living narrators, interviewees, or clinical subjects without explicit consent (`living_informant_pii_included: false`). Historical printed attributions are treated with proportionality.
- **Takedown and quarantine:** If a community authority, archive, or rights holder requests removal or restriction, the record is removed from public bundles and quarantined pending review.

## 2. Variant-Preserving Provenance Rules

- **Never collapse distinct versions:** Every story family records individual attestations rather than merging them into a single composite narrative.
- **Separate dates explicitly:** Always distinguish `date_documented` (when recorded or printed) from `date_narrative_setting` (when the story purports to take place), and never infer either from a webpage copyright date.
- **Default relationships to `unknown`:** Edges between attestations (`independent_telling`, `same_work_edition`, `translation`, `copy`, `adaptation`, `cross_cultural_analogue`, `contradictory_account`, `disputed`) require explicit evidence notes; `unknown` is the default.
- **Guard against duplicate counting:** Multiple reprints, secondary reviews, or chapters quoting one historical source do not constitute independent witnesses. Count metadata records, unique works, editions, and independent narrators separately.
- **Preserve language and translation lineage:** Note `original_language`, `translation_language`, and `translation_provenance` whenever documented.

## 3. Non-Clinical Separation & Hypothesis Hygiene

Every curated cluster must explicitly separate five distinct analytical layers:

1. **`reported_experience`:** Concise, source-grounded description of what people reported experiencing.
2. **`narrative_explanation`:** Moral, spiritual, symbolic, cosmological, or social explanation inside the narrative itself.
3. **`practice_or_remedy`:** Historical behavior, ritual, or remedy *as described only*. Traditional remedies can be ineffective or harmful and are **never** recommended or operationalized.
4. **`biomedical_hypothesis`:** A proposed, falsifiable scientific question anchored to peer-reviewed literature—never a retrospective diagnosis of a historical figure or fictional character.
5. **`alternative_nonmedical_explanations`:** Explicit nonmedical alternatives (literary diffusion, translation choice, shared genre motifs, social norms, reporting bias, or coincidence).

### Illustrative Boundary Example (Sleep Pressure vs. Sudden Nocturnal Death)

Descriptions of waking immobility, chest pressure, or a sensed presence resemble phenomena studied in cross-cultural sleep-paralysis literature ([PMC5013036](https://pmc.ncbi.nlm.nih.gov/articles/PMC5013036/)). Sudden unexplained nocturnal death requires **distinct** clinical and autopsy evidence (for example, research examining arrhythmia hypotheses such as Brugada syndrome in a subset of cases in [PMC3404490](https://pmc.ncbi.nlm.nih.gov/articles/PMC3404490/)). Nonfatal sleep-paralysis traditions must never be equated with fatal nocturnal arrhythmia.

### Anti-Rarity Bias & Negative Controls

- **Rarity is not a clinical signal score:** Unusual motifs may reflect missing archives, translation gaps, stigma, or single-author invention rather than rare disease.
- **Include literary negative controls:** Every comparison framework retains nonmedical fables, animal tales, and magical plots (`is_negative_control: true` / `evidence_grade: "D_negative_control_or_nonmedical"`) to check against over-interpreting fiction as medicine.

## 4. Human-Only Release Gate (`APPROVED_SCOPED`)

Automated extraction or matching tools never approve folklore records for publication. Before any cluster appears in `data/folklore-clusters.json`, a named human reviewer must record:

1. Source identity, provenance, and variant-dependency review.
2. Cultural rights, copyright, and CARE stewardship clearance (`indigenous_restricted: false`, `copyright_status: "metadata_and_brief_paraphrase_only"`).
3. Strict separation of narrative layers, negative-control awareness, and explicit non-clinical disclaimers.
4. `approval_status: "APPROVED_SCOPED"` validated by automated CI checks (`scripts/check-folklore.mjs` and `scripts/check-public-boundary.mjs`).

For clinical thresholds and evidence-based guidance, visit the [Guideline Bridge](../bridge/index.html) or the [Weight Calculator](../index.html) rather than this cultural research showcase.
