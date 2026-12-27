# Legacy evidence review — batch 02 (ANC-003 through ANC-018)

**Reviewed:** 2026-11-04. **Status:** research-only, **16** additional previously unaudited ANC claims (`ANC-003` through `ANC-018`), following Batch 01 (5 claims: `ANC-001`, `ANC-002`, `NUT-001`, `PGX-002`, `PGX-003`). **Scope:** conservative repository-level appraisal of original claim assertions, recorded source anchors, study designs, uncertainty, confounding limits, and public-use guardrails from [`01_Ancestry_Evidence_Matrix.md`](01_Ancestry_Evidence_Matrix.md). **No external full-text publisher fetch or comprehensive errata/retraction database sweep was performed in this pass**; claims requiring direct primary-source confirmation are explicitly marked as needing it.

This is a companion appraisal; it does **not** alter the historical `NOT_AUDITED_IN_THIS_PASS` values in the Team-4-era [unified index](../UNIFIED_CLAIM_INDEX_2026-11-04.csv) or any SHA-locked research matrix. **Do not interpret any disposition here as clinical signoff, approval to add a new equation, or individualized medical advice.**

## Audit method and decision vocabulary

Each claim is checked against the exact assertion recorded in `01_Ancestry_Evidence_Matrix.md`, its cited identifier (DOI, PMID, or URL), population definition, outcome, design, reported uncertainty, limitations, and public-use suitability:

- `QUALIFIED_GUIDELINE_SCOPE` — assertion reflects a jurisdictional guideline or policy commentary recorded in the matrix, but remains bounded by jurisdiction, adult/nonpregnant scope, or explicit evidence gaps; direct primary-document verification of current wording remains required before modifying clinical logic.
- `QUALIFIED_OBSERVATIONAL` — observational cohort, EHR, or cross-sectional claim whose matrix limitations (confounding, SES, geography, non-equivalence of BMI risk and ideal weight) prohibit causal wording or individual weight thresholds; requires primary-source check before public promotion.
- `EXPLORATORY_ONLY` — hypothesis-generating, ROC-optimized, or stratified genetic association evidence that must **not** alter clinical screening thresholds or user calculations.
- `PENDING_PRIMARY_CHECK` — claim carries a substantive source anchor in the matrix, but exact numeric effect estimates, CIs, or primary-text wording were not independently verified against external publisher pages in this pass.

| Claim ID | Review disposition | Matrix anchor | Public-use gate |
|---|---|---|---|
| **ANC-003** | `QUALIFIED_GUIDELINE_SCOPE` | `10.2337/doci26-0003` | Jurisdictional US screening criteria only; not personal optimal weight. |
| **ANC-004** | `QUALIFIED_GUIDELINE_SCOPE` | `10.2337/doci26-0003` | Supports explicit user-selected identity default; forbids percentage-blend guideline claims. |
| **ANC-005** | `QUALIFIED_OBSERVATIONAL` | `PMID:22679397` | Extreme category contrast only; no Nordic-vs-Mediterranean cutoffs. |
| **ANC-006** | `QUALIFIED_OBSERVATIONAL` | `10.1093/eurheartj/ehab309` | Geographic CVD risk context only; never port SCORE2 into weight math. |
| **ANC-007** | `QUALIFIED_OBSERVATIONAL` | `10.1016/S2213-8587(13)70103-7` | Demonstrates calibration limits across European countries; research context only. |
| **ANC-008** | `EXPLORATORY_ONLY` | `10.1038/nature07331` | Population-genetic structure only; zero clinical risk or BMI cutoff authorization. |
| **ANC-009** | `QUALIFIED_OBSERVATIONAL` | `PMID:33989535` | Single-outcome UK EHR equivalence; must not silently replace ADA/NICE cutoffs. |
| **ANC-010** | `QUALIFIED_OBSERVATIONAL` | `10.2337/dc13-2939` | US urban prevalence heterogeneity; confounded by age/SES/residence duration. |
| **ANC-011** | `QUALIFIED_OBSERVATIONAL` | `10.1155/2015/186276` | Full-text PMC4393894 verified; prevalence and multivariable ORs (residency/site/income) only, non-causal. |
| **ANC-012** | `EXPLORATORY_ONLY` | `10.2337/dc19-1855` | Cross-sectional ROC waist cut-point candidate; NOT a guideline threshold. |
| **ANC-013** | `QUALIFIED_OBSERVATIONAL` | `PMID:31404923` | J-shaped mortality nadir is not a healthy BMI target; central adiposity context only. |
| **ANC-014** | `QUALIFIED_OBSERVATIONAL` | `10.1016/S2468-2667(25)00305-6` | Full-text PMC12873227 verified; cross-sectional research association only, does not support BMI percentage blending. |
| **ANC-015** | `QUALIFIED_OBSERVATIONAL` | `PMID:19526211` | Small historical case-control illustrating SES confounding; never scale per 1% ancestry. |
| **ANC-016** | `EXPLORATORY_ONLY` | `10.1016/j.xhgg.2025.100451` | Stratified pooled association becomes null; no BMI adjustment or diet advice. |
| **ANC-017** | `QUALIFIED_OBSERVATIONAL` | `10.1371/journal.pone.0138968` | Illustrates BMI-only under-recognition in Peru; does not validate lower BMI cutoffs. |
| **ANC-018** | `QUALIFIED_OBSERVATIONAL` | `10.1016/j.amjmed.2007.08.038` | Descriptive urban prevalence across 7 cities; not national or genetic cutoff data. |

## Claim-specific appraisal

### ANC-003 — US obesity assessment (ADA 2026)

- **Original assertion:** Nonpregnant adults are classified with BMI plus waist-to-height ratio (WHtR) or waist circumference (WC): non-Asian screening BMI ≥25, obesity ≥30 (or BMI ≥25 + WHtR ≥0.5 / WC ≥88 cm women, ≥102 cm men); Asian screening BMI ≥23, obesity ≥27.5 (or BMI ≥23 + WHtR ≥0.5 / WC ≥80 cm women, ≥90 cm men).
- **Source anchor in matrix:** ADA Obesity Standards of Care 2026, recommendations 3.2–3.3, DOI `10.2337/doci26-0003`.
- **Design & limitations:** Clinical guideline; screening/diagnostic categories are not personalized ideal weights. Muscle mass, older age, and clinical context remain necessary.
- **Verification note:** Not re-fetched externally in this pass; cross-check recommendation numbering and exact wording against published ADA 2026 text during future guideline refresh.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`.

### ANC-004 — Mixed background policy (ADA 2026)

- **Original assertion:** ADA 2026 explicitly notes an evidence gap for mixed race, ethnicity, or ancestral background and advises clinicians to use the background with which the individual identifies; no percentage-based interpolation formula is validated.
- **Source anchor in matrix:** ADA Obesity Standards of Care 2026, DOI `10.2337/doci26-0003`.
- **Design & limitations:** Guideline commentary; identity-based selection itself requires outcome validation. Forbids presenting automated largest-share inference or percentage blending as guideline-based.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Directly supports labeling percentage blending as experimental in the calculator UI.

### ANC-005 — European T2D prediction (EPIC-InterAct)

- **Original assertion:** In EPIC-InterAct (340,234 adults, 8 European countries, 12,403 incident T2D), combined high BMI ≥35 and high WC (>102 men/>88 women) vs BMI 18.5–22.4 and low WC yielded HR 22.0 (95% CI 14.3–33.8) in men and 31.8 (25.2–40.2) in women.
- **Source anchor in matrix:** `https://pubmed.ncbi.nlm.nih.gov/22679397/` (`PMID:22679397`).
- **Design & limitations:** Prospective case-cohort (3.99 million person-years). Contrasts extreme categories; does not establish sub-European (e.g., Nordic vs. Mediterranean) BMI cutoffs or personal optimal weight.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`.

### ANC-006 — European CVD geographic context (SCORE2)

- **Original assertion:** SCORE2 derivation (n=677,684) and external validation (n=1,133,181) across Europe show wide geographic variation in 10-year fatal/nonfatal CVD risk (e.g., 5.9% low-risk vs. 14.0% very-high-risk region under identical risk factors; C indices 0.67–0.81).
- **Source anchor in matrix:** DOI `10.1093/eurheartj/ehab309`.
- **Design & limitations:** Region-calibrated CVD risk model excluding prior CVD/diabetes and scoped to ages 40–69. Reflects geography/population incidence rather than inherited regional metabolic thresholds.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`.

### ANC-007 — European prediction transportability

- **Original assertion:** External validation of 12 non-laboratory T2D risk scores in EPIC-InterAct (n=27,779) found C statistics 0.76–0.81 overall, with substantial overprediction for DPoRT (34%, 95% CI 29–39) and Cambridge (40%, 28–52) and heterogeneity p<0.0001.
- **Source anchor in matrix:** DOI `10.1016/S2213-8587(13)70103-7`.
- **Design & limitations:** Multi-country validation; performance varied by country, age, sex, and adiposity. Warns against importing risk scores across countries without recalibration.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`.

### ANC-008 — European genetic population structure

- **Original assertion:** Common SNP analysis (~3,000 European participants, >500,000 markers) showed geographic genetic structure despite low mean differentiation; no obesity or diabetes effect size was estimated.
- **Source anchor in matrix:** DOI `10.1038/nature07331`.
- **Design & limitations:** Population-genetic characterization (2008). Does not justify ancestry-specific clinical BMI cutoffs or metabolic predictions within Europe.
- **Disposition:** `EXPLORATORY_ONLY`.

### ANC-009 — Ethnic comparators for T2D risk (England EHR)

- **Original assertion:** In an England EHR cohort (n=1,472,819; median 6.5y follow-up; 97,823 T2D diagnoses), BMI levels equivalent to White BMI 30 for incident T2D were South Asian 23.9 (23.6–24.0), Black 28.1 (28.0–28.4), Chinese 26.9 (26.7–27.2), and Arab 26.6 (26.5–27.0).
- **Source anchor in matrix:** `https://pubmed.ncbi.nlm.nih.gov/33989535/` (`PMID:33989535`).
- **Design & limitations:** Single-outcome UK EHR observational cohort; broad ethnicity groups; modest Arab sample (n=2,764). Must not silently replace ADA or NICE policy thresholds.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`.

### ANC-010 — Latino diabetes heterogeneity (HCHS/SOL)

- **Original assertion:** In HCHS/SOL (16,385 analyzed US Hispanic/Latino adults aged 18–74), weighted diabetes prevalence was 16.9% overall (16.11–17.69), varying across Mexican (18.3%), Dominican (18.1%), Puerto Rican (18.1%), Central American (17.7%), Cuban (13.4%), and South American (10.2%) backgrounds.
- **Source anchor in matrix:** DOI `10.2337/dc13-2939`.
- **Design & limitations:** Baseline cross-sectional survey across four US urban centers. Confounded by age, access to care, duration in US, SES, and lifestyle; not genetic ancestry or full-nation estimates.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`.

### ANC-011 — Latino environment and adiposity

- **Original assertion:** In HCHS/SOL (n=16,415), obesity prevalence was 42.4% in women and 36.5% in men, varying by recruitment site and background.
- **Source anchor in matrix:** DOI `10.1155/2015/186276` (`PMID:25893114`, `PMC4393894`, Isasi et al., *Journal of Obesity*, 2015).
- **Primary-source verification (2026-12-26):** Open-access full text (`PMC4393894`, NCBI E-utilities XML) verified `n=16,415` US Hispanic/Latino adults aged 18–74 across four urban centers. Overall age-adjusted obesity prevalence (BMI ≥30 kg/m²) was **42.4% (95% CI 40.7–44.0) in women** and **36.5% (95% CI 34.7–38.3) in men**; extreme obesity (BMI ≥40 kg/m²) was **7.4%** (women) and **3.7%** (men). Site-level obesity ranged from **44.7% (42.1–47.2)** in the Bronx and **42.1% (39.9–44.4)** in Chicago to **38.6% (35.4–41.7)** in San Diego and **36.7% (34.9–38.6)** in Miami (extreme obesity: **7.1% [5.6–8.6]** Bronx vs **4.2% [3.4–5.0]** Miami), highest among Puerto Rican and lowest among South American backgrounds. Table 1 reports **multivariable adjusted odds ratios (ORs)** from a generalized logit model (not prevalence ratios): relative to `<20` years in the US, residency `≥20` years had moderate-obesity OR **1.30 (1.10–1.54)** and extreme-obesity OR **2.12 (1.59–2.83)**; mainland US-born had moderate OR **1.30 (1.00–1.69)** and extreme OR **2.77 (1.88–4.08)**; household income `≤$20,000` (vs `>$40,000`) had extreme-obesity OR **1.62 (1.17–2.26)** and `$20,001–$40,000` had **1.65 (1.16–2.34)**. SASH language (moderate OR **1.06 [0.94–1.18]**, extreme **1.16 [1.00–1.35]**) and social relations (moderate **0.91 [0.80–1.05]**, extreme **0.95 [0.78–1.17]**) were not associated with obesity. Site-by-background heterogeneity persisted (e.g., South American Bronx vs Miami moderate OR **2.15 [1.06–4.37]**; Mexican San Diego vs Bronx moderate OR **0.47 [0.26–0.83]** vs extreme **5.48 [1.23–24.50]**).
- **Design & limitations:** Cross-sectional urban cohort; secular weight trends cannot be separated from duration of residency, acculturation proxies are imperfect, and findings cannot justify causal claims or ancestry-specific BMI cutoffs.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`.

### ANC-012 — Latino waist validation (ROC cut-points)

- **Original assertion:** Cross-sectional ROC optimization for prevalent CHD in HCHS/SOL (n=16,289) derived candidate WC criteria of ~102 cm in men (sensitivity 50.6%, specificity 64.0%) and ~97 cm in women (65.4%/51.3%); women at 88 cm showed 87.7%/24.2%.
- **Source anchor in matrix:** DOI `10.2337/dc19-1855`.
- **Design & limitations:** Cross-sectional prevalent CHD (not prospective incidence); Youden optimization can overfit. Matrix notes internal discrepancy (`>` in narrative vs. tabulated values). Not a guideline threshold.
- **Disposition:** `EXPLORATORY_ONLY`.

### ANC-013 — Mexican general vs central adiposity

- **Original assertion:** In the Mexico City Prospective Study (analytic n=115,400 aged 35–<75 free of baseline disease; first 5y excluded), each +5 kg/m² above BMI 25 was associated with mortality HR 1.30 (95% CI 1.24–1.36); observed mortality minimum occurred at BMI 25–<27.5.
- **Source anchor in matrix:** `https://pubmed.ncbi.nlm.nih.gov/31404923/` (`PMID:31404923`).
- **Design & limitations:** Observational cohort with potential residual reverse causality, competing causes, and population-specific baseline mortality. J-shaped minimum must not be treated as a healthy BMI target.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`.

### ANC-014 — Genomic ancestry and diabetes in Mexico

- **Original assertion:** In the Mexico City Prospective Study (n=134,548 genetically profiled adults; mean Indigenous American genomic ancestry 66.2%), each +20 percentage-point Indigenous American genomic ancestry carried adjusted OR 1.33 (95% CI 1.31–1.36) for T2D and 1.18 (1.16–1.20) for prediabetes.
- **Source anchor in matrix:** DOI `10.1016/S2468-2667(25)00305-6` (`PMID:41611361`, `PMC12873227`, *The Lancet Public Health*, 2026).
- **Primary-source verification (2026-12-26):** Open-access full text (`PMC12873227`, Europe PMC XML) verified `n=134,548` genetically profiled adults recruited 1998–2004 (mean age 52 years [SD 12.6]; 90,688 [67.4%] women, 43,860 [32.6%] men; mean Indigenous American genomic ancestry [AMR] **66.2% [SD 17.9]**; 25,252 [18.8%] T2D; 30,011 [22.3%] prediabetes). Across AMR tenths (mean **34.8% [SD 7.9]** to **94.7% [SD 2.7]**), prediabetes prevalence rose from **19.2% (2,573/13,376)** to **26.3% (3,529/13,421)** and T2D from **13.5% (1,805/13,376)** to **23.4% (3,142/13,421)**. Per **+20 percentage-point AMR**, age/sex-adjusted ORs were **1.45 (95% CI 1.43–1.48)** for T2D and **1.28 (1.26–1.30)** for prediabetes; fully adjusted ORs (SES, lifestyle, BMI, and waist-to-hip ratio) were **1.33 (95% CI 1.31–1.36)** for T2D and **1.18 (95% CI 1.16–1.20)** for prediabetes. Sex-stratified age-adjusted ORs were larger in women than men (T2D **1.51 [1.48–1.55]** vs **1.34 [1.31–1.38]**; prediabetes **1.35 [1.32–1.38]** vs **1.16 [1.13–1.19]**). Model-extrapolated fully adjusted ORs vs 0% AMR were **2.59 (2.44–2.75)** for T2D and **1.75 (1.65–1.85)** for prediabetes at mean AMR (66.2%), and **4.23 (3.85–4.64)** / **2.33 (2.14–2.54)** at 100% AMR; magnitudes attenuated further after adding a T2D polygenic risk score.
- **Design & limitations:** Cross-sectional genetic/clinical analysis; residual social and population stratification, HbA1c-based case definition, and recruitment-era confounding remain possible. **Crucially, this study does NOT validate linear ancestry-percentage blending of BMI thresholds (`cutoffMode === 'blend'`) or individual weight targets.**
- **Disposition:** `QUALIFIED_OBSERVATIONAL`.

### ANC-015 — Ancestry and socioeconomic confounding

- **Original assertion:** In small case-control samples from Mexico (163 cases/72 controls) and Medellín, Colombia (499/197) using 67 ancestry markers, adjusting for SES substantially attenuated apparent European genetic ancestry ORs for T2D (Colombia 0.26→0.64, CI crossing 1; Mexico 0.06→0.17).
- **Source anchor in matrix:** `https://pubmed.ncbi.nlm.nih.gov/19526211/` (`PMID:19526211`).
- **Design & limitations:** Small historical case-control with sparse markers and wide CIs; illustrates SES confounding rather than providing a scaling rule per 1% ancestry.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`.

### ANC-016 — Within-Latino ancestry BMI associations

- **Original assertion:** In HCHS/SOL genetic data (n=7,075, six heritage groups), pooled Amerindigenous ancestry–BMI slope was weak (β≈−0.001, p=0.044) and became null after group stratification.
- **Source anchor in matrix:** DOI `10.1016/j.xhgg.2025.100451`.
- **Design & limitations:** Observational genetic/environment interaction modeling (2025) with PGS transferability limits and weak pooled signal. No BMI adjustment or personal dietary advice supported.
- **Disposition:** `EXPLORATORY_ONLY`.

### ANC-017 — Peruvian metabolically unhealthy normal BMI

- **Original assertion:** In the CRONICAS baseline cohort (n=3,088 adults ≥35 across Lima, Tumbes, and urban/rural Puno), 43.1% of adults with standard normal BMI (18.5–24.9) had ≥2 metabolic abnormalities and 19.0% had ≥3 risk factors (vs. 54.9% overweight and 77.7% obese).
- **Source anchor in matrix:** DOI `10.1371/journal.pone.0138968`.
- **Design & limitations:** Cross-sectional baseline using a composite definition distinct from conventional metabolic syndrome; altitude and SES confounding. Supports warning that BMI alone misses metabolic risk, not creating lower BMI cutoffs.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`.

### ANC-018 — Latin American urban variability (CARMELA)

- **Original assertion:** Across 7 Latin American cities (CARMELA, n=11,550 adults aged 25–64), prevalence ranged 18–27% for obesity (pooled 23%), 4–9% for diabetes, and 14–27% for metabolic syndrome.
- **Source anchor in matrix:** DOI `10.1016/j.amjmed.2007.08.038`.
- **Design & limitations:** Cross-sectional urban probability sample (2008); not nationally representative, no genomic ancestry, and dated relative to current epidemiology.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`.

## Unresolved gates and next queue

- **73 other original ANC/NUT/PGX claims** remain outside Batch 01 (5 claims) and Batch 02 (16 claims). Preserve all 94 original index rows and SHA-locked research files unchanged.
- All **seven LAB gaps** (`LAB-007`, `LAB-019`, `LAB-022`, `LAB-027`, `LAB-029`, `LAB-030`, `LAB-037`) remain `SOURCE_GAP`; **`LAB-040` stays `WITHHELD`**.
- **Primary-source follow-up (2026-12-26):** `ANC-011` (`PMC4393894`) and `ANC-014` (`PMC12873227`) were verified against open-access full text and updated from `PENDING_PRIMARY_CHECK` to `QUALIFIED_OBSERVATIONAL`. Remaining Batch 02 items still require direct primary-text and retraction/errata checks before any future clinical copy promotion.
- No public diet, lab, BMI, or drug logic was changed. This record is for research audit traceability only.
