# Clinician Review Dossier — Issues #2, #3, and #12

**Date:** 2026-12-26  
**Scope:** Read-only clinical-governance synthesis covering calculator release-blocker heuristics (`#2`), source verification and prospective validation status (`#3`), and laboratory biomarker context including `LAB-040` (`#12`).  
**Status:** Ready for licensed clinician review — **no** calculator thresholds, equations, lab rules, or frozen evidence files were modified to produce this dossier.  
**Governance Note:** Every item marked `SOURCE_GAP`, `PENDING_PRIMARY_CHECK`, `EXPLORATORY_ONLY`, or `WITHHELD` remains fail-closed pending independent human clinician sign-off.

---

## Executive Summary Table

| Issue | Title / Focus | Current Evidence State | Action Requested from Clinician |
|---|---|---|---|
| **#2** | Experimental ancestry-BMI thresholds, frame-size rules, mixed-ancestry blending, and diabetes BMI `21.9` cap | Read-only mathematical audit of `preview-assets/core.js` completed below; 4 related legacy assertions flagged (`ANC-024`, `ANC-025`, `ANC-026` as `SOURCE_GAP`; `ANC-027` as `EXPLORATORY_ONLY`). | Select **Keep**, **Narrow**, **Relabel**, or **Retire** for each heuristic. |
| **#3** | Clinical source verification & prospective validation | `94/94` legacy `ANC`/`NUT`/`PGX` claims independently audited (Batches 01–05; all `7` former `PENDING_PRIMARY_CHECK` items appraised against primary texts/APIs on 2026-12-26, leaving **`0`** `PENDING_PRIMARY_CHECK` and `4` `SOURCE_GAP`) and **`275`** `APPROVED_SCOPED` Guideline Bridge comparisons published across **`137`** jurisdictions and `7/7` conditions. | Review `4` remaining `SOURCE_GAP` items plus primary-appraisal caveats (`NUT-030`, `PGX-008`, `PGX-035`) and confirm prospective validation prerequisites before any medical feature claim. |
| **#12** | Laboratory biomarker context & `LAB-040` | `42`-claim LAB audit preserved (`26` `SUPPORTED_SCOPE`, `8` `QUALIFIED`, `7` `SOURCE_GAP`, `1` `WITHHELD`). Primary-guideline appraisals completed for all `7` gaps in [LAB_SOURCE_GAP_PRIMARY_APPRAISAL_2026-12-26.md](LAB_SOURCE_GAP_PRIMARY_APPRAISAL_2026-12-26.md); **none upgraded**. | Confirm `SOURCE_GAP` retention pending sign-off on narrowed educational statements and confirm **`LAB-040` remains permanently `WITHHELD`**. |

---

## Section 1 — Issue #2: Calculator Release-Blocker Mathematical Audit (`preview-assets/core.js`)

This audit is strictly **read-only** against the frozen `preview-assets/core.js` (696 lines). It separates published epidemiological/guideline population evidence from tool-specific heuristics that have **not** been prospectively validated as individual weight targets.

### 1.1 Ancestry-Specific BMI Thresholds

| Element | Exact Code Anchor (`preview-assets/core.js`) | Implemented Rule | Population Evidence vs. Individual Target |
|---|---|---|---|
| Standard group (`GROUPS.standard`) | Lines 96–98 | `healthyLow: 18.5`, `overweight: 25`, `obese: 30` (WHO international cut-offs). | Established international population classification; not an individual ideal-weight prescription. |
| Lower group (`GROUPS.lower`) | Lines 99–100 | `healthyLow: 18.5`, `overweight: 23`, `obese: 27.5` (WHO 2004 / NICE NG246). | Population screening/public-health action points. WHO 2004 explicitly retained 18.5/25/30 as the international classification (`ANC-001`, `CORROBORATED_NARROW`). NICE NG246 applies 23/27.5 in UK clinical practice (`ANC-002`, `CORROBORATED_NARROW`). |
| Ancestry mapping (`ANCESTRIES`) | Lines 106–119 | Assigns `lower` + `adaAsian: true` to `east_asian`, `south_asian`, `se_asian`, `mixed_asian`; assigns `lower` (without `adaAsian`) to `african` and `middle_eastern`; assigns `standard` to `european`, `hispanic`, `pacific`, `native_american`, `australian_indigenous`, `other`. | **Jurisdictional divergence:** ADA 2026 sets lower BMI thresholds for Asian backgrounds only — not Black African or Middle Eastern adults (`niceAdaDiffer` flag, line 665). |
| Regional subgroup inheritance (`POP_REGIONS`) | Lines 124–138 | Each sub-regional profile strictly inherits its broad parent's `group` and `adaAsian` flag; no sub-regional BMI cutoff is introduced. | Avoids inventing unvalidated subgroup thresholds. European sub-regional claims remain `SOURCE_GAP` (`ANC-026`). |
| Rounding & classification (`classifyBMI`, `healthyBand`) | Lines 414–419, 440–445 | Rounds BMI to 1 decimal (`round(b, 1)`), classifies using `< healthyLow` / `< overweight` / `< obese`; `healthyBand` sets `highBmi = round(g.overweight - 0.1, 1)` (`24.9` or `22.9`). | Pure arithmetic ensuring displayed BMI matches the displayed category label. |

### 1.2 Frame-Size Rules and Ideal-Body-Weight (IBW) Formula Overlap

| Element | Exact Code Anchor (`preview-assets/core.js`) | Implemented Rule | Evidence & Limitations |
|---|---|---|---|
| Wrist ratio (`R_CUTS`, `frameFromWrist`, `wristCutoffs`) | Lines 448–459 | `r = round(heightCm / wristCm, 2)`. Male: Small `> 10.4`, Medium `9.6–10.4`, Large `< 9.6`. Female: Small `> 11.0`, Medium `10.1–11.0`, Large `< 10.1`. | Derived from Grant (1980) secondary summary (`REFS` key `grant`). Not validated as a modern multi-ancestry predictor of healthy weight. |
| Elbow breadth (`ELBOW_TABLE`, `frameFromElbow`) | Lines 462–475 | Adds 1 inch to height (MetLife 1983 heel-height convention); compares rounded elbow breadth (inches) to sex/height-bracket intervals. Heights below the table clamp to row `0` with `outsideTable: true`. | Historical insurance-table convention (1983). Not a calibrated clinical body-composition metric. |
| Four IBW formulas (`ibwFormulas`) | Lines 478–485 | Applied only for height `>= 60 in` (`152.4 cm`). Male: Hamwi `(106 + 6x) * LB_TO_KG`, Devine `50 + 2.3x`, Robinson `51.65 + 1.85x`, Miller `56.2 + 1.41x`. Female: Hamwi `(100 + 5x) * LB_TO_KG`, Devine `45.5 + 2.3x`, Robinson `48.67 + 1.65x`, Miller `53.1 + 1.36x`, where `x = hIn - 60`. | Historical pharmacokinetic/actuarial formulas (Peterson et al. 2016 notes limitations across heights and populations). |
| Hamwi frame adjustment (`HAMWI_FRAME`) | Line 486 | Multiplies Hamwi output by `0.9` (Small), `1.0` (Medium), or `1.1` (Large). | Secondary nutrition-textbook convention; not derived from prospective cardiometabolic outcomes (`ANC-027`, `EXPLORATORY_ONLY`). |
| Overlap clamping (`suggestedRange`) | Lines 490–508 | Takes `[min, max]` across Devine, Robinson, Miller, and frame-adjusted Hamwi values, then clamps both endpoints into the ancestry `healthyBand`. If all formulas lie above/below the band, returns `method: 'edge'` (`formulas_above` / `formulas_below`). | **Explicitly non-standard heuristic.** Inline code comment (line 489) notes: *"This combination is THIS TOOL'S method, not a clinical standard."* |

### 1.3 Mixed-Ancestry Handling (`identify` vs. `blend`)

| Element | Exact Code Anchor (`preview-assets/core.js`) | Implemented Rule | Clinical / Governance Finding |
|---|---|---|---|
| Input validation & default mode (`validate`) | Lines 351–380 | Requires mixed-ancestry percentages summing to `100%` (within `±1%`). Line 370 defaults `cutoffMode` to `'identify'` unless `raw.cutoffMode === 'blend'` is explicitly passed. If `'identify'` has no `raw.identifyWith`, selects the largest percentage share (ties: first entered). | Matches the ADA 2026 self-identification convention as the validation default. *(Minor documentation discrepancy noted for reviewers: the inline comment in `calculate()` at line 633 still refers to "percentage blend (default)" even though `validate()` at line 370 defaults to `'identify'`.)* |
| Linear blending (`groupForAncestries`) | Lines 425–438 | Normalizes total percentage; computes `share = lower / total`. When `0 < share < 1`, linearly interpolates: `overweight = round(25 + (23 - 25) * share, 1)` and `obese = round(30 + (27.5 - 30) * share, 1)`. | **Unsourced tool heuristic.** No WHO, NICE, or ADA guideline defines linear ancestry-percentage interpolation of BMI thresholds (`ANC-024`, `SOURCE_GAP`). |

### 1.4 Experimental Diabetes Buffer Ceiling (BMI `21.9`)

| Element | Exact Code Anchor (`preview-assets/core.js`) | Implemented Rule | Clinical / Governance Finding |
|---|---|---|---|
| Constant (`BUFFER_START_LOWER_BMI`) | Line 519 | `22.0` kg/m². | Anchored to WHO 2004 observed-risk lower bound (`22–25`) and a Thai cohort (Papier et al. 2017) — **population observation, not a validated individual ceiling**. |
| Zone calculation (`bufferZone`) | Lines 522–531 | Uses `asianShare` (`adaAsianShare`) only (excludes Black African / Middle Eastern). Computes `start = round(25 + (22.0 - 25) * share, 1)`, `top = round(grp.group.overweight - 0.1, 1)`, and `capBmi = round(start - 0.1, 1)`. For `100%` ADA-Asian ancestry, `start = 22.0`, `top = 22.9`, **`capBmi = 21.9`**. | **Unvalidated heuristic (`ANC-025`, `SOURCE_GAP`).** Lowering an individual target ceiling to BMI `21.9` when `diabetes` is selected lacks prospective RCT or guideline authorization. |
| Range capping (`bufferedRange`, `calculate`) | Lines 535–539, 652–653 | When `conditions` includes `'diabetes'` and `suggested.highKg > zone.capKg`, clamps `highKg` (and `lowKg` if above cap) to `zone.capKg` (`method: 'capped'` or `'at_cap'`). Floor is never lowered below `healthyLow` (`18.5`). | Always displayed as informational `bufferZone` for Asian ancestry shares; actively caps the suggested weight range only when `'diabetes'` is checked. |

### 1.5 Complementary Central-Adiposity Context (Non-Modifying)

- **NICE NG246 Waist-to-Height Ratio (`waistToHeight`, lines 542–547):** Categorizes `< 0.4` (no category), `0.4–0.49` (healthy), `0.5–0.59` (increased risk), `≥ 0.6` (high risk). Informational only; does not alter weight ranges.
- **ADA 2026 Waist Diagnosis (`ADA_WAIST`, `adaAsianShare`, `adaWaistClass`, `adaWaist`, lines 554–584):** Applies `asian` (`BMI 23–27.4`, WC `≥ 80 cm F / 90 cm M`) and `non_asian` (`BMI 25–29.9`, WC `≥ 88 cm F / 102 cm M`), or `WHtR ≥ 0.5`, and shows **both** classifications when mixed ancestry spans both groups and results differ. Does not alter weight ranges.

### 1.6 Clinician Sign-Off Decision Options for Issue #2

| Heuristic | Audit Flag | Keep | Narrow | Relabel | Retire | Clinician Notes / Decision |
|---|---|---|---|---|---|---|
| **H1. Lower BMI cut-offs (`23 / 27.5`) for Asian groups** | `ANC-001`, `ANC-002` (`CORROBORATED_NARROW`) | `[ ]` | `[ ]` | `[ ]` | `[ ]` | Keep as guideline screening action points (WHO 2004 / NICE NG246 / ADA 2026) vs. personal weight target? |
| **H2. Lower BMI cut-offs (`23 / 27.5`) for Black African / Middle Eastern** | `niceAdaDiffer` (line 665) | `[ ]` | `[ ]` | `[ ]` | `[ ]` | Keep NICE NG246 wording with explicit US ADA 2026 divergence, or switch default to WHO `25 / 30`? |
| **H3. Frame-size rules + Hamwi `±10%` overlap clamping** | `ANC-027` (`EXPLORATORY_ONLY`) | `[ ]` | `[ ]` | `[ ]` | `[ ]` | Isolate as exploratory anthropometric context or retire from primary target range? |
| **H4. Mixed-ancestry linear percentage blending (`cutoffMode === 'blend'`)** | `ANC-024` (`SOURCE_GAP`) | `[ ]` | `[ ]` | `[ ]` | `[ ]` | Retire blending and enforce `'identify'` only, or keep strictly labeled as non-guideline exploratory math? *(Also fix comment at line 633 if `core.js` is unfrozen later.)* |
| **H5. Experimental diabetes buffer ceiling (`capBmi = 21.9`)** | `ANC-025` (`SOURCE_GAP`) | `[ ]` | `[ ]` | `[ ]` | `[ ]` | Remove active cap from suggested weight range (retaining population risk note only) vs. narrow/relabel? |

---

## Section 2 — Issue #3: Clinical Source Verification & Prospective Validation

### 2.1 Independent Legacy Evidence Audit (`94/94` ANC / NUT / PGX Claims)

All **94** legacy claims from the original Team 1–3 evidence matrices (`ANC`: 28, `NUT`: 30, `PGX`: 36) have been independently reviewed across five companion audit batches (`Batches 01–05`). The historical `UNIFIED_CLAIM_INDEX_2026-11-04.csv` remains frozen and unchanged.

| Batch File | Claims Audited | `CORROBORATED_NARROW` | `QUALIFIED_GUIDELINE_SCOPE` | `QUALIFIED_OBSERVATIONAL` | `QUALIFIED` | `EXPLORATORY_ONLY` | `PENDING_PRIMARY_CHECK` | `SOURCE_GAP` |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| [Batch 01 (2026-11-04)](ANC_NUT_PGX_INDEPENDENT_AUDIT_BATCH_01_2026-11-04.md) | 5 | 4 | 0 | 0 | 1 | 0 | 0 | 0 |
| [Batch 02 (2026-11-04)](ANC_NUT_PGX_INDEPENDENT_AUDIT_BATCH_02_2026-11-04.md) | 16 | 0 | 2 | 11 | 0 | 3 | 0 | 0 |
| [Batch 03 (2026-12-26)](ANC_NUT_PGX_INDEPENDENT_AUDIT_BATCH_03_2026-12-26.md) | 24 | 6 | 9 | 4 | 0 | 2 | 0 | 3 |
| [Batch 04 (2026-12-26)](ANC_NUT_PGX_INDEPENDENT_AUDIT_BATCH_04_2026-12-26.md) | 26 | 6 | 16 | 0 | 0 | 4 | 0 | 0 |
| [Batch 05 (2026-12-26)](ANC_NUT_PGX_INDEPENDENT_AUDIT_BATCH_05_2026-12-26.md) | 23 | 5 | 9 | 6 | 0 | 2 | 0 | 1 |
| **Total (`ANC` 28 + `NUT` 30 + `PGX` 36)** | **94** | **21** | **36** | **21** | **1** | **11** | **0** | **4** |

### 2.2 Guideline Bridge Dataset (`data/country-guidelines.json`)

| Metric | Verified Value |
|---|---|
| Approval Policy / Status | `APPROVED_SCOPED_ONLY` / `APPROVED_SCOPED` (`275/275` entries) |
| Total Guideline Comparisons | **275** |
| Unique Jurisdictions (`country_iso`) | **137** |
| Guideline Year Range | **1986–2026** *(1986 NE lactase phenotype cohort; remaining 274 entries 1999–2026)* |
| Condition Coverage (**7/7**) | `hypertension` (49), `diabetes` (43), `celiac` (40), `dyslipidemia` (38), `lactose` (37), `gout` (35), `hemochromatosis` (33) |
| Lineage Breakdown | `native_cohort`: **177**, `adapted_regional`: **80**, `borrowed_who_us_eu`: **18** |

All Bridge entries are scoped strictly to **educational cross-jurisdictional comparison** against US baseline guidelines; none authorize individual diagnosis, medication dosing, or ancestry-based threshold overrides.

### 2.3 Remaining `SOURCE_GAP` Items (4)

| Claim ID | Batch | Matrix Anchor | Required Public-Use Gate |
|---|---|---|---|
| **ANC-024** | Batch 03 | Calculator HTML + `DOI:10.2337/doci26-0003` | Block from clinical-facing outputs; linear ancestry-percentage BMI blending is unsourced and unvalidated. |
| **ANC-025** | Batch 03 | Calculator HTML + `DOI:10.1016/S0140-6736(03)15268-3` | Remove automatic weight-ceiling cap from clinical guidance; retain at most a non-prescriptive population risk note. |
| **ANC-026** | Batch 03 | `NICE NG246` | Exclude European sub-regional BMI or waist thresholds from clinical display; no externally validated rule exists. |
| **PGX-029** | Batch 05 | `clinpgx.org; cpicpgx.org` | Hold as non-actionable emerging evidence; require specific primary annotation and review anchors before clinical display. |

### 2.4 Primary-Source Appraisal Update (7 Former `PENDING_PRIMARY_CHECK` Items — Resolved 2026-12-26)

All **7** items previously held at `PENDING_PRIMARY_CHECK` were appraised against open-access PMC/Europe PMC full text, PubMed structured abstracts, Crossref metadata, and live CPIC/ClinPGx APIs on 2026-12-26. **Remaining `PENDING_PRIMARY_CHECK` count: `0`.** *(Batch attribution for `NUT-013` is corrected to **Batch 03**.)*

| Claim ID | Batch | Primary Anchor Verified | Updated Disposition | Residual Caveats for Clinician Review |
|---|---|---|---|---|
| **ANC-011** | Batch 02 | `DOI:10.1155/2015/186276` / `PMID:25893114` / `PMC4393894` | `QUALIFIED_OBSERVATIONAL` | Verified 42.4% W / 36.5% M obesity, site variation, and Table 1 adjusted ORs (`≥20y` US residency extreme obesity OR 2.12 [1.59–2.83]); cross-sectional, non-causal. |
| **ANC-014** | Batch 02 | `DOI:10.1016/S2468-2667(25)00305-6` / `PMID:41611361` / `PMC12873227` | `QUALIFIED_OBSERVATIONAL` | Verified `n=134,548`, 66.2% mean AMR, adjusted OR 1.33 (1.31–1.36) T2D & 1.18 (1.16–1.20) prediabetes per +20% AMR; **does NOT validate linear BMI percentage blending**. |
| **NUT-013** | **Batch 03** | `PMID:35641199` / `PMC9437985` / `DOI:10.1093/ajcn/nqac154` | `CORROBORATED_NARROW` | Verified 42 randomized (40 initiated, 33 completers), 12-week crossover, HbA1c non-difference, TG −16% vs −5% (`P=0.02`), LDL-C +10% vs −5% (`P=0.01`); surrogate markers only. |
| **NUT-030** | Batch 04 | `PMID:41397264` / `DOI:10.7326/ANNALS-25-02229` | `CORROBORATED_NARROW` | Abstract-verified 17 RCTs (`n=66,337`), mortality RR 0.96 (0.88–1.06), nonfatal MI RR 0.86 (0.70–1.06), PUFA swap MI RR 0.75 (0.58–0.99); *Annals* full text paywalled. |
| **PGX-008** | Batch 04 | `PMID:41618934` / `PMC12997511` / `DOI:10.1002/cpt.70209` + CPIC API | `QUALIFIED_GUIDELINE_SCOPE` | Verified guideline, `2026-05-11` correction (`PA166251442` / `PGX-036`), and CPIC API `*2`/`*3`/`*6`; PharmVar API HTTP 401 — `*3.001`/`*3.002` suballele crosswalk requires specialist sign-off. |
| **PGX-011** | Batch 04 | `PMID:30801677` / `PMC6612570` / `DOI:10.1002/cpt.1409` + CPIC API | `QUALIFIED_GUIDELINE_SCOPE` | Full text verifies mean **10-fold higher** atomoxetine AUC in `CYP2D6` PMs vs non-PMs, conditional guidance, and non-deterministic adverse-event caveats. |
| **PGX-035** | Batch 05 | `ClinPGx:PA166264281` + CPIC API (`SLCO1B1`) | `CORROBORATED_NARROW` | Verified `2025-09-25` history log, all 5 alleles currently `No function`, and `*9`/`*31` shifts (`Decreased` → `No function`); prior-label history for `*39`/`*41`/`*45` unexposed in API. |

*(Additionally, `11` items remain `EXPLORATORY_ONLY`: `ANC-008`, `ANC-012`, `ANC-016`, `ANC-027`, `ANC-028`, `NUT-020`, `NUT-021`, `NUT-023`, `NUT-027`, `PGX-017`, `PGX-027`.)*

### 2.5 Prospective Validation Prerequisites (Before Any Medical Feature)

1. **Independent primary-source closure** of all `4` remaining `SOURCE_GAP` items above and any residual paywall/authenticated-database follow-ups (`NUT-030`, `PGX-008`, `PGX-035`).
2. **Protocol & calibration study** demonstrating that any proposed ancestry-aware or frame-adjusted target improves clinically relevant outcomes (e.g., cardiometabolic risk stratification or weight-loss safety) over standard guideline baselines without increasing harm or misclassification.
3. **External clinical-safety governance** covering false-negative/false-positive equity across underrepresented subgroups, pregnancy/lactation, older adults (`≥ 65`), chronic kidney/liver disease, and eating-disorder screening safeguards.
4. **Regulatory & intended-use review** confirming whether any proposed feature crosses from educational/informational software into clinical decision support or Software as a Medical Device (SaMD).

---

## Section 3 — Issue #12: Laboratory Biomarker Context & `LAB-040`

The original 42-claim Team 4 laboratory audit ([04_LAB_CLAIM_AUDIT_2026-11-04.md](04_LAB_CLAIM_AUDIT_2026-11-04.md)) remains the controlling disposition register:

- **`SUPPORTED_SCOPE`:** 26
- **`QUALIFIED`:** 8
- **`SOURCE_GAP`:** 7
- **`WITHHELD`:** 1 (`LAB-040`)

A targeted follow-up review ([LAB_SOURCE_GAP_FOLLOWUP_2026-11-04.md](LAB_SOURCE_GAP_FOLLOWUP_2026-11-04.md)) identified candidate primary guidelines, and a **companion primary-guideline appraisal** ([LAB_SOURCE_GAP_PRIMARY_APPRAISAL_2026-12-26.md](LAB_SOURCE_GAP_PRIMARY_APPRAISAL_2026-12-26.md)) verified exact primary recommendations, bibliographic identifiers, scope mismatches, and draft narrowed non-diagnostic educational statements for all `7` `SOURCE_GAP` entries. **Finding or appraising a guideline does not modify the frozen register**: all `7` items retain `SOURCE_GAP` status pending licensed clinician sign-off.

### 3.1 Summary of the 7 `SOURCE_GAP` Laboratory Items

| Claim ID | Biomarker(s) | Original Audit Gap | Primary Reference(s) Appraised (2026-12-26) | Cohort / Assay Limitations | Current Disposition |
|---|---|---|---|---|---|
| **LAB-007** | Fasting insulin / HOMA-IR | ADA §2 and §5 did not establish universal lack of clinical utility. | 2023 AACC/ADA lab recs (`PMID:37471273` / `37473453`); Endocrine Society 2019 (`PMID:31365087`) | Insulin assays lack universal standardization; HOMA-IR is mainly a research proxy, not a universal patient threshold or diet-matching score. | `SOURCE_GAP` retained |
| **LAB-019** | Calcium, magnesium, phosphorus | KDIGO CKD and vitamin-D guidance did not substantiate a general-population algorithm. | KDIGO 2017 CKD-MBD update (`PMID:30675420` / `PMC6340919`, Recs 3.1.1–3.1.2, 4.1.1) | **CKD G3a–G5D** monitoring scope only; does not establish general-population interpretation, magnesium algorithms, or dosing. | `SOURCE_GAP` retained |
| **LAB-022** | Bilirubin, ALP, albumin | AASLD NAFLD source did not cover general liver-chemistry pattern evaluation. | ACG 2017 (`PMID:27995906`); BSG 2018 (`PMID:29122851` / `PMC5754852`) | Albumin and ALP are affected by extrahepatic factors; single flagged values cannot diagnose etiology or justify diet prescriptions. | `SOURCE_GAP` retained |
| **LAB-027** | Folate & iron indices | NICE B12 and KDIGO CKD-anemia sources did not verify isolated folate/macrocytosis interpretation. | BSH 2014 (`PMID:24942828`, superseded for B12 by NICE NG239 2024); BSG 2021 IDA (`PMID:34497146` / `PMC8515119`) | Overlapping scope and partial supersession; ferritin is affected by inflammation; standalone folate-guideline appraisal pending. | `SOURCE_GAP` retained |
| **LAB-029** | TSH / free T4 | ADA 2026 nutrition guideline is not a thyroid-testing guideline. | AACE/ATA 2012 (`PMID:22954017`); ATA 2014 (`PMID:25266247`) | Interpretation differs in pregnancy, illness, and central hypothyroidism; no single-number thyroid-to-weight or diet adjustment. | `SOURCE_GAP` retained |
| **LAB-030** | Uric acid / gout | KDIGO CKD guideline did not directly support single-urate gout exclusion. | 2020 ACR gout guideline (`PMID:32391934` / `PMC10563586`) | Addresses diagnosed gout vs. asymptomatic hyperuricemia (`>6.8 mg/dL`) pharmacotherapy; single urate result does not diagnose gout. | `SOURCE_GAP` retained |
| **LAB-037** | HbA1c + triglycerides | Separate ADA A1c and ACC triglyceride sources did not validate a two-marker insulin-resistance score. | 2009 harmonized MetS statement (`PMID:19805654`); ADA 2026 §2 (`PMID:41358893`) | Metabolic syndrome uses 3 of 5 criteria (waist, TG, HDL, BP, fasting glucose); HbA1c + triglycerides alone is unvalidated. | `SOURCE_GAP` retained |

### 3.2 Explicit Confirmation: `LAB-040` Remains `WITHHELD`

> **`LAB-040` — Lab-adjusted ideal-weight equation: `WITHHELD` (unchanged).**  
> Neither the original 42-claim audit nor the 7-gap follow-up identifies any validated equation that recalculates a person's ideal body weight or BMI target solely from laboratory biomarkers (thyroid, insulin, calcium, folate, urate, or lipids). **No application output may modify ideal-weight ranges based on any laboratory value.**

---

## Clinician Sign-Off Block (To Be Completed by Licensed Reviewer)

- **Reviewer Name / Credentials:** `____________________________________`
- **Review Date:** `____________________`
- **Jurisdiction / Scope:** `____________________________________`
- **Issue `#2` Decision:** `[ ] Keep as labeled` `[ ] Narrow / remove active caps` `[ ] Relabel` `[ ] Retire heuristics`
- **Issue `#3` Decision:** `[ ] Acknowledge 94/94 legacy audit (0 PENDING_PRIMARY_CHECK, 4 SOURCE_GAP) & 275 Bridge scope across 137 jurisdictions` `[ ] Request additional primary checks (list IDs)`
- **Issue `#12` Decision:** `[ ] Confirm 7 LAB SOURCE_GAP retained & LAB-040 WITHHELD`
- **Additional Conditions / Follow-Up Notes:** `____________________________________`
