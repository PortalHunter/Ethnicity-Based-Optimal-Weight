# Legacy evidence review — batch 03 (ANC-019 through ANC-028, NUT-002 through NUT-015)

**Reviewed:** 2026-12-26. **Status:** research-only companion appraisal covering **24** previously unaudited legacy claims (`ANC-019`–`ANC-028` (10) and `NUT-002`–`NUT-015` (14)), following Batches 01 (5 claims: `ANC-001`, `ANC-002`, `NUT-001`, `PGX-002`, `PGX-003`) and 02 (16 claims: `ANC-003`–`ANC-018`). **Scope:** conservative repository-level appraisal of original claim assertions, recorded source anchors, study designs, uncertainty, confounding limits, and public-use guardrails from [`01_Ancestry_Evidence_Matrix.md`](01_Ancestry_Evidence_Matrix.md) and [`02_Nutrition_Evidence_Matrix.md`](02_Nutrition_Evidence_Matrix.md).

This is a companion appraisal; it does **not** alter the historical `NOT_AUDITED_IN_THIS_PASS` values in the Team-4-era [unified index](../UNIFIED_CLAIM_INDEX_2026-11-04.csv) or any SHA-locked research matrix. **Do not interpret any disposition here as clinical signoff, approval to add a new equation, or individualized medical advice.** No public diet, lab, BMI, or drug logic was changed.

## Audit method and decision vocabulary

Each claim is checked against the exact assertion recorded in its original evidence matrix, its cited identifier (DOI, PMID, PMCID, or URL), population definition, outcome, design, reported uncertainty, limitations, and public-use suitability. Lightweight external metadata checks (PubMed E-utilities, Crossref, ClinPGx/CPIC, and targeted web search) were used where reachable; full-text primary-document verification remains noted per claim where paywalled or pending:

- `CORROBORATED_NARROW` — narrow factual or guideline-level assertion corroborated by accessible metadata and source framing, bounded strictly to the stated population, allele, condition, or guideline scope.
- `QUALIFIED_GUIDELINE_SCOPE` — assertion reflects a clinical guideline, drug label, or policy statement recorded in the matrix, bounded by jurisdiction, age, pregnancy, or organ-function scope; direct verification of current primary wording remains required before altering clinical logic.
- `QUALIFIED_OBSERVATIONAL` — observational cohort, EHR, or cross-sectional claim whose limitations (confounding, SES, geography, or non-equivalence with ideal weight) prohibit causal wording or individualized thresholds.
- `EXPLORATORY_ONLY` — hypothesis-generating, variant-association, ROC-optimized, or preliminary evidence that must **not** alter clinical screening thresholds or user calculations.
- `PENDING_PRIMARY_CHECK` — claim carries a substantive source anchor in the matrix, but exact numeric effect estimates, CIs, or primary-text wording require direct full-text verification before public promotion.
- `SOURCE_GAP` — cited anchor lacks sufficient specificity, is superseded/incomplete, or does not directly substantiate the full claim assertion in the matrix.

| Claim ID | Review disposition | Matrix anchor | Public-use gate |
|---|---|---|---|
| **ANC-019** | `QUALIFIED_OBSERVATIONAL` | `PMID:25662056` | Descriptive regional prevalence context only; never infer genetic ancestry fractions or optimal BMI cutoffs. |
| **ANC-020** | `QUALIFIED_OBSERVATIONAL` | `DOI:10.1093/ije/dyu027` | Cohort demographic context only; do not equate Brazilian social race/color categories with genomic ancestry or weight thresholds. |
| **ANC-021** | `QUALIFIED_GUIDELINE_SCOPE` | `PMC7027970 / PMID:32020062` | Restrict to standardized waist-protocol capture and instructions; never pool or interchange WHO and NIH cut-points without protocol matching. |
| **ANC-022** | `QUALIFIED_GUIDELINE_SCOPE` | `DOI:10.1016/S2213-8587(24)00316-4` | Use only for non-diagnostic terminology framing distinguishing BMI screening from confirmed clinical obesity. |
| **ANC-023** | `QUALIFIED_GUIDELINE_SCOPE` | `DOI:10.2337/dc26-S002 / PMID:41358893` | Gate to diabetes-screening context when risk factors co-occur; do not present as a Latino-specific ideal BMI target. |
| **ANC-024** | `SOURCE_GAP` | `Calculator HTML + DOI:10.2337/doci26-0003` | Block from clinical-facing outputs; linear ancestry-percentage BMI blending is unsourced and unvalidated. |
| **ANC-025** | `SOURCE_GAP` | `Calculator HTML + DOI:10.1016/S0140-6736(03)15268-3` | Remove automatic weight-ceiling cap from clinical guidance; retain at most a non-prescriptive population risk note. |
| **ANC-026** | `SOURCE_GAP` | `NICE NG246` | Exclude European sub-regional BMI or waist thresholds from clinical display; no externally validated cutoffs are established. |
| **ANC-027** | `EXPLORATORY_ONLY` | `Calculator HTML + PMC4841935` | Isolate in an exploratory anthropometric note only; do not present frame-adjusted formulas as an individualized metabolic optimum. |
| **ANC-028** | `EXPLORATORY_ONLY` | `PMID:40480197` | Keep as background research-ontology context only; do not use subcontinental ancestry labels for clinical cutoffs. |
| **NUT-002** | `QUALIFIED_OBSERVATIONAL` | `DOI:10.1038/s41467-025-63546-4` | Research and optional calibrated screening context only; never claim T2D polygenic scores predict dietary response. |
| **NUT-003** | `QUALIFIED_GUIDELINE_SCOPE` | `DOI:10.1161/CIR.0000000000001423` | Gate to FH screening, cascade referral, and dietary adjunct education; diet alone cannot normalize monogenic FH and negative panels do not exclude it. |
| **NUT-004** | `QUALIFIED_OBSERVATIONAL` | `DOI:10.1056/NEJMoa073286 / PMID:18199861` | Education and screening context only; never trigger dietary iron restriction from HFE genotype without TSAT/ferritin confirmation. |
| **NUT-005** | `CORROBORATED_NARROW` | `DOI:10.14309/ajg.0000000000002075 / PMID:36602836` | Gate strict gluten-free dietary guidance strictly to clinically confirmed celiac disease, never HLA genotype alone. |
| **NUT-006** | `QUALIFIED_GUIDELINE_SCOPE` | `NIDDK Lactose Intolerance Diagnosis` | Patient education and symptomatic dietary alternatives only; base intolerance assessment on symptoms and clinical testing rather than alleles alone. |
| **NUT-007** | `QUALIFIED_GUIDELINE_SCOPE` | `PMC12579922 / PMID:40640995` | Phenotype-gated genetics referral and subtype triage only; do not use for diet-by-genotype matching or conflate MODY with T2D. |
| **NUT-008** | `CORROBORATED_NARROW` | `DOI:10.1016/j.gim.2024.101289 / PMID:39630157` | Require specialist metabolic RD management and block generic high-protein recommendations in confirmed PAH deficiency (Phe >360 µmol/L). |
| **NUT-009** | `CORROBORATED_NARROW` | `GeneReviews NBK1424` | Safety-critical dietary gate only; block unsupervised ketogenic or prolonged-fasting advice in clinically diagnosed MCAD deficiency. |
| **NUT-010** | `CORROBORATED_NARROW` | `GeneReviews NBK333439` | Safety-critical exclusion of fructose, sucrose, and sorbitol in confirmed or strongly suspected HFI; avoid provocative challenges. |
| **NUT-011** | `QUALIFIED_GUIDELINE_SCOPE` | `PMID:36063482` | Restrict strictly to specialist-managed confirmed LCHAD/TFP deficiency; prohibit high-fat or fasting guidance. |
| **NUT-012** | `QUALIFIED_GUIDELINE_SCOPE` | `DOI:10.2337/dc26-S005` | Frame as optional, medically supervised adult T2D/prediabetes nutrition counseling with CKD/pregnancy cautions. |
| **NUT-013** | `CORROBORATED_NARROW` | `PMID:35641199 / PMC9437985 / DOI:10.1093/ajcn/nqac154` | Full-text verified; short-term 12-week surrogate lipids/HbA1c only, not hard CVD endpoints; requires lipid monitoring. |
| **NUT-014** | `CORROBORATED_NARROW` | `PMID:11136953` | Present as controlled feeding-trial BP evidence without extrapolating exact mm Hg reductions to routine counseling or race-specific rules. |
| **NUT-015** | `QUALIFIED_GUIDELINE_SCOPE` | `DOI:10.1161/CIR.0000000000001423` | Use for general LDL/apoB-lowering dietary guidance with lipid monitoring; never substitute for clinical FH care. |

## Claim-specific appraisal

### ANC-019 — Southern Cone cardiometabolic burden

- **Original assertion:** Cross-sectional baseline measurements from the CESCAS I study (n=7,524, ages 35–74 across four urban and rural sites in Argentina, Chile, and Uruguay, 2010–2011) report descriptive cardiometabolic burden of 35.7% obesity, 52.9% central obesity, 12.4% diabetes, and 37.4% metabolic syndrome (no CIs provided in the abstract).
- **Source anchor in matrix:** `https://pubmed.ncbi.nlm.nih.gov/25662056/` (legacy matrix grade B, `observational`).
- **Design & limitations:** Population-based cross-sectional baseline survey using standardized anthropometric and metabolic measurements. It is not a national-origin ethnicity comparison, provides no prospective outcomes, and cannot establish European, Indigenous, or African ancestry proportions or optimal BMI/waist thresholds.
- **Verification note:** PubMed E-utilities `esummary` resolved PMID `25662056` to *"Multiple cardiometabolic risk factors in the Southern Cone of Latin America: a population-based study in Argentina, Chile, and Uruguay"* (*International journal of cardiology*, 2015 Mar 15). Primary full-text inspection of subgroup definitions and confidence intervals remains pending.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`. Retain strictly as underrepresented Southern Cone descriptive surveillance context; do not derive diet directives or ancestry-specific weight cutoffs from this study.

### ANC-020 — Brazilian ancestry and social categories

- **Original assertion:** The ELSA-Brasil cohort profile (n=15,105 employed and retired civil servants recruited across six Brazilian cities) describes baseline self-identified race/color composition as 52.2% White, 16.1% Black, and 28.2% Brown (*pardo*), with no BMI efficacy or threshold test reported.
- **Source anchor in matrix:** `https://doi.org/10.1093/ije/dyu027` (legacy matrix grade B, `observational`).
- **Design & limitations:** Longitudinal cohort baseline profile (2014). Brazilian self-identified race/color categories are social constructs rather than genomic ancestry fractions, a civil-servant sample is not nationally representative, and these labels do not map cleanly onto other Latin American populations.
- **Verification note:** Crossref API resolved DOI `10.1093/ije/dyu027` to *"Cohort Profile: Longitudinal Study of Adult Health (ELSA-Brasil)"* (*International Journal of Epidemiology*, 2014 Feb 27). Primary full-text review of baseline covariates and longitudinal outcome access remains pending.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`. Use only to frame Brazilian social-category taxonomy and non-equivalence to genomic ancestry; requires longitudinal BMI, waist, diabetes, and genotype data before any threshold modeling.

### ANC-021 — Waist protocol reliability

- **Original assertion:** An international visceral obesity consensus grounded in a 120-study review indicates that associations between waist circumference and morbidity/mortality are broadly similar across WHO midpoint and NIH iliac crest protocols, though absolute measured differences are larger in women and may alter category assignment (no numeric pooled difference given in matrix).
- **Source anchor in matrix:** `https://pmc.ncbi.nlm.nih.gov/articles/PMC7027970/` (legacy matrix grade B, `guideline-supported`).
- **Design & limitations:** Expert consensus statement synthesizing a systematic-review literature base (2020). Because protocol differences can shift individuals across categorical thresholds—especially women—cut-points from one anatomical landmark cannot be interchanged with measurements taken at another.
- **Verification note:** PubMed E-utilities mapped `PMC7027970` to PMID `32020062` and `esummary` resolved it to *"Waist circumference as a vital sign in clinical practice: a Consensus Statement from the IAS and ICCR Working Group on Visceral Obesity"* (*Nature reviews. Endocrinology*, 2020 Mar). Primary full-text check of pooled sex-stratified differences remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Valid within data-dictionary and measurement-protocol governance requiring explicit anatomical site recording and prohibiting cross-protocol threshold swapping.

### ANC-022 — Clinical obesity vs screening

- **Original assertion:** The 2025 Lancet Diabetes & Endocrinology Commission states that BMI alone can misclassify adiposity and that diagnosing clinical obesity requires confirming excess adiposity alongside evidence of organ or tissue dysfunction (no universal effect size).
- **Source anchor in matrix:** `https://doi.org/10.1016/S2213-8587(24)00316-4` (legacy matrix grade A, `guideline-supported`).
- **Design & limitations:** Authoritative international expert commission consensus rather than an outcome trial. Its diagnostic construct differs from ADA 2026 screening criteria, and an anthropometric web calculator cannot assess end-organ dysfunction or assign a clinical obesity diagnosis.
- **Verification note:** Crossref API resolved DOI `10.1016/S2213-8587(24)00316-4` to *"Definition and diagnostic criteria of clinical obesity"* (*The Lancet Diabetes & Endocrinology*, 2025 Mar). Primary full-text comparison against ADA 2026 staging criteria remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Restrict public use to non-diagnostic framing and terminology alignment clarifying that BMI tools perform screening context only, not clinical diagnosis.

### ANC-023 — Diabetes screening context USA

- **Original assertion:** ADA 2026 Standards of Care (Chapter 2) advise considering diabetes testing in adults with BMI ≥25 kg/m² (or ≥23 kg/m² in Asian ancestry) plus one or more additional risk factors, including high-risk race/ethnicity such as Latino or Native American status (no numeric effect size because recommendation).
- **Source anchor in matrix:** `https://diabetesjournals.org/care/article/49/Supplement_1/S27/163926/2-Diagnosis-and-Classification-of-Diabetes` (legacy matrix grade A, `guideline-supported`).
- **Design & limitations:** Authoritative US clinical practice guideline recommendation for testing eligibility. Risk-factor-based screening eligibility does not establish a Latino-specific BMI cutoff or define an individual ideal body weight.
- **Verification note:** Direct HTTP GET to the publisher URL returned HTTP 403 Forbidden; however, Crossref (`10.2337/dc26-S002`) and web search confirmed *"2. Diagnosis and Classification of Diabetes: Standards of Care in Diabetes—2026"* (*Diabetes Care*, Vol. 49 Suppl 1, Jan 2026; PMID `41358893`). Primary full-text audit of table footnotes remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Use strictly to contextualize clinician-guided diabetes screening prompts, never as a numeric weight target or diet prescription.

### ANC-024 — Calculator method: ancestry fractional interpolation

- **Original assertion:** The legacy calculator source code (lines ~3038–3068) linearly interpolates overweight and obesity BMI thresholds between 25/30 and 23/27.5 according to user-entered ancestry percentages (e.g., 50% produces thresholds of 24.0 and 28.8), without any supporting validation cohort or trial.
- **Source anchor in matrix:** `https://github.com/PortalHunter/Ethnicity-Based-Optimal-Weight/blob/main/optimal_body_weight_calculator-9.html` and `https://doi.org/10.2337/doci26-0003` (legacy matrix grade D, `insufficient`).
- **Design & limitations:** Code audit of an unsourced mathematical heuristic contrasted with ADA 2026 Obesity Standards. Overlapping social/ethnic labels and self-reported ancestry percentages are not validated screening-rule effect sizes, lack calibration or transportability testing, and are not recommended by ADA guidelines.
- **Verification note:** The GitHub source URL returned HTTP 200, and Crossref resolved DOI `10.2337/doci26-0003` to *"Screening, Diagnosis, Evaluation, and Staging of Obesity in Adults: Standards of Care in Overweight and Obesity—2026"* (*Diabetes Obesity and Cardiometabolic CARE*, 2026 Jun 4). No primary validation study exists for the blending formula.
- **Disposition:** `SOURCE_GAP`. Exclude from any clinical-facing calculator or downstream genetic/pharmacogenomic multiplier; retain at most for nonclinical historical/exploratory critique.

### ANC-025 — Calculator method: ancestry-conditioned diabetes cap

- **Original assertion:** The legacy calculator code (lines ~3194–3245 and 3424–3428) applies a BMI 22.0 buffer for Asian-derived ancestry (scaled by ancestry percentage) and imposes an automatic personal upper weight ceiling 0.1 BMI units below (capped at BMI 21.9 for 100% Asian ancestry before family-history adjustment), without a validated effect estimate or clinical trial.
- **Source anchor in matrix:** `https://github.com/PortalHunter/Ethnicity-Based-Optimal-Weight/blob/main/optimal_body_weight_calculator-9.html` and `https://doi.org/10.1016/S0140-6736(03)15268-3` (legacy matrix grade D, `insufficient`).
- **Design & limitations:** Code audit identifying an unsupported conversion of population risk-continuum concepts into an individualized weight ceiling. The cited WHO 2004 expert consultation describes public-health action points across risk continua, not individual clinical treatment targets, and automatic capping risks suggesting inappropriately low weights.
- **Verification note:** The GitHub URL returned HTTP 200, and Crossref resolved DOI `10.1016/S0140-6736(03)15268-3` to *"Appropriate body-mass index for Asian populations and its implications for policy and intervention strategies"* (*The Lancet*, 2004 Jan). Primary full-text verification confirms WHO 2004 does not validate individual 21.9 BMI caps remains pending.
- **Disposition:** `SOURCE_GAP`. Remove this automatic weight-ceiling rule from clinical-facing outputs; at most retain non-prescriptive educational risk context.

### ANC-026 — European subdivision thresholds

- **Original assertion:** A targeted guideline and European literature review found no verified guideline or externally validated outcome-equivalent numeric BMI or waist cutoffs distinguishing Nordic/Scandinavian, Mediterranean, and Central/Eastern European subgroups (effect estimate not available).
- **Source anchor in matrix:** `https://www.nice.org.uk/guidance/ng246/chapter/Identifying-and-assessing-overweight-obesity-and-central-adiposity` (legacy matrix grade D, `insufficient`).
- **Design & limitations:** Negative evidence-gap audit rather than a formal systematic meta-analysis. While absence of an established threshold does not prove identical physiology across European populations, no externally validated sub-regional numeric cutoffs exist for clinical deployment.
- **Verification note:** The NICE NG246 chapter URL returned HTTP 200 and web search confirmed NICE guideline NG246 (*Overweight and obesity management*, Jan 2025, updated Jan 2026), which specifies lower BMI thresholds only for South Asian, Chinese, other Asian, Middle Eastern, Black African, or African–Caribbean backgrounds—not European subdivisions.
- **Disposition:** `SOURCE_GAP`. Do not display sub-regional European weight bands or metabolic cutoffs; keep regional labels strictly in research-only metadata if used at all.

### ANC-027 — Frame-adjusted ideal weight heuristic

- **Original assertion:** The legacy calculator (lines ~3154–3192) combines Hamwi, Devine, Robinson, and Miller ideal-body-weight formulas with wrist/elbow frame cutoffs (±10% adjustment) and intersects them with BMI bands to propose an optimal weight, without validated ancestry-specific calibration or outcome evidence.
- **Source anchor in matrix:** `https://github.com/PortalHunter/Ethnicity-Based-Optimal-Weight/blob/main/optimal_body_weight_calculator-9.html` and `https://pmc.ncbi.nlm.nih.gov/articles/PMC4841935/` (legacy matrix grade D, `insufficient`).
- **Design & limitations:** Source-code audit paired with a review of classic ideal-weight equations. Legacy formulas were created for purposes including drug dosing and insurance tables rather than metabolic optimums, and combining them with frame cutoffs and ancestry BMI bands introduces unvalidated false precision.
- **Verification note:** GitHub URL returned HTTP 200, and PubMed E-utilities mapped `PMC4841935` to PMID `27030535`: *"Universal equation for estimating ideal body weight and body weight at any BMI"* (*The American journal of clinical nutrition*, 2016 May). Primary check of whether any frame-size calibration is supported remains pending.
- **Disposition:** `EXPLORATORY_ONLY`. Separate from clinical optimal-weight recommendations, diet targets, or medication dosing; label strictly as an unvalidated historical anthropometric heuristic if shown.

### ANC-028 — Subcontinental genomic ancestry data representation

- **Original assertion:** Observational population genetics analyses in the All of Us Research Program report extensive three-way admixture among self-reported Hispanic/Latino participants and differing BMI association directions between West-Central and East African subcontinental genetic ancestries (effect estimates not reported in abstract).
- **Source anchor in matrix:** `https://pubmed.ncbi.nlm.nih.gov/40480197/` (legacy matrix grade C, `exploratory`).
- **Design & limitations:** Population genetics and observational phenotype association study (2025). Subcontinental inference depends heavily on reference panels, cohort selection, geography, and socioeconomic confounding, and yields no clinical cutoffs or individual predictions.
- **Verification note:** PubMed E-utilities `esummary` resolved PMID `40480197` to *"Subcontinental genetic variation in the All of Us Research Program: Implications for biomedical research"* (*American journal of human genetics*, 2025 Jun 5). Primary full-text inspection of effect estimates and covariates remains pending.
- **Disposition:** `EXPLORATORY_ONLY`. Restrict to internal ancestry-ontology research context; prohibit algorithmic clinical display without external validation and data governance.

### NUT-002 — T2D polygenic risk

- **Original assertion:** A multi-ancestry 2025 evaluation of a type 2 diabetes polygenic risk score across 244,637 cases and 637,891 controls reports OR 1.75 (95% CI 1.71–1.78) per SD and AUC 0.641 (95% CI 0.636–0.645) for risk discrimination, rather than dietary response.
- **Source anchor in matrix:** `DOI:10.1038/s41467-025-63546-4` `https://www.nature.com/articles/s41467-025-63546-4` (legacy matrix grade B, `observational`).
- **Design & limitations:** Multi-cohort observational association and validation study. Statistical risk discrimination does not establish clinical utility, net benefit over standard HbA1c/family-history/clinical models, or genotype-by-diet interaction, and PRS portability varies across ancestries.
- **Verification note:** Crossref API resolved DOI `10.1038/s41467-025-63546-4` to *"Polygenic risk score for type 2 diabetes shows context-dependent effects across populations"* (*Nature Communications*, 2025 Oct 1). Primary full-text verification of the quoted OR, AUC, and sample sizes remains pending.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`. Limit to research context or externally calibrated screening background; never present T2D PRS as evidence for personalized dietary response.

### NUT-003 — familial hypercholesterolemia

- **Original assertion:** The 2026 clinical practice guideline covers adults with familial hypercholesterolemia (FH), possible FH, or severe LDL elevation linked to pathogenic LDLR, APOB, or PCSK9 variants, noting monogenic FH prevalence of approximately 1:250 with variable genetic/clinical penetrance and emphasizing lifetime ASCVD risk, referral, and cascade screening.
- **Source anchor in matrix:** `DOI:10.1161/CIR.0000000000001423` `https://www.jacc.org/doi/10.1016/j.jacc.2025.11.016` (legacy matrix grade A, `guideline-supported`).
- **Design & limitations:** Authoritative 2026 multisociety clinical practice guideline. A negative genetic panel does not exclude clinical FH, and dietary LDL lowering serves as an adjunct only because diet typically cannot normalize monogenic FH without pharmacotherapy.
- **Verification note:** Crossref API resolved both `10.1161/CIR.0000000000001423` (*Circulation*, 2026 Apr 28) and `10.1016/j.jacc.2025.11.016` (*JACC*, 2026 May) to *"2026 ACC/AHA/AACVPR/ABC/ACPM/ADA/AGS/APhA/ASPC/NLA/PCNA Guideline on the Management of Dyslipidemia"*. Primary full-text verification of FH-specific sections remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Supported strictly within screening, cascade-testing referral, patient education, and dietary adjunct scope alongside medical lipid management.

### NUT-004 — hemochromatosis genetics

- **Original assertion:** A Northern European population cohort of adults aged 40–69 followed for ~12 years reports documented iron-overload-related disease in 28.4% (95% CI 18.8–40.2) of male HFE p.C282Y homozygotes and 1.2% (95% CI 0.03–6.5) of female homozygotes, showing genotype alone does not equate to clinical iron overload.
- **Source anchor in matrix:** `DOI:10.1056/NEJMoa073286` `PMID:18199861` `https://pubmed.ncbi.nlm.nih.gov/18199861/` (legacy matrix grade B, `observational`).
- **Design & limitations:** Prospective observational cohort study. Penetrance estimates depend on sex, age, cohort selection, and case definitions in Northern European adults and do not generalize to single-allele carriers or unconfirmed biochemical iron status.
- **Verification note:** Both PubMed E-utilities (`esummary` for PMID `18199861`) and Crossref (DOI `10.1056/NEJMoa073286`) resolved to *"Iron-Overload–Related Disease in HFE Hereditary Hemochromatosis"* (*New England Journal of Medicine*, 2008 Jan 17). Primary full-text verification of the quoted prevalence figures and CIs remains pending.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`. Use for educational and screening awareness only; never recommend dietary iron restriction solely from genotype without confirmed TSAT/ferritin elevation.

### NUT-005 — celiac dietary management

- **Original assertion:** The 2023 ACG clinical guideline recommends a lifelong strict gluten-free diet for adults with clinically diagnosed celiac disease to improve symptoms, intestinal injury, and nutritional status (no quantitative pooled effect size reported in matrix).
- **Source anchor in matrix:** `DOI:10.14309/ajg.0000000000002075` `PMID:36602836` `https://pubmed.ncbi.nlm.nih.gov/36602836/` (legacy matrix grade A, `guideline-supported`).
- **Design & limitations:** Authoritative specialty clinical guideline. Strict gluten avoidance must never be triggered by positive HLA-DQ2/DQ8 ancestry/risk alleles alone, and diagnostic serology/biopsy requires evaluation while on a gluten-containing diet.
- **Verification note:** Both PubMed E-utilities (PMID `36602836`) and Crossref (DOI `10.14309/ajg.0000000000002075`) resolved to *"American College of Gastroenterology Guidelines Update: Diagnosis and Management of Celiac Disease"* (*American Journal of Gastroenterology*, 2023 Jan 1). Primary full-text verification of specific recommendation grading remains pending.
- **Disposition:** `CORROBORATED_NARROW`. Narrowly corroborated when strictly gated to clinically confirmed celiac disease with registered-dietitian support and nutrient-deficiency monitoring.

### NUT-006 — lactose tolerance

- **Original assertion:** NIDDK clinical diagnostic guidance and genotype-mechanism context state that lactose intolerance is evaluated using clinical history, elimination, and hydrogen breath testing alongside symptoms rather than a single universal genotype-to-effect estimate across LCT/MCM6 variants.
- **Source anchor in matrix:** `https://www.niddk.nih.gov/health-information/digestive-diseases/lactose-intolerance/diagnosis` (legacy matrix grade B, `guideline-supported`).
- **Design & limitations:** Patient-facing federal clinical diagnostic guidance. LCT/MCM6 variant coverage varies substantially across ancestries, and gastrointestinal symptoms depend on ingested lactose dose and overlapping conditions such as IBS or celiac disease.
- **Verification note:** HTTP GET to the NIDDK URL returned HTTP 200 (*"Diagnosis of Lactose Intolerance - NIDDK"*), and web search confirmed NIDDK guidance centering medical history, elimination trials, and hydrogen breath testing with symptom correlation. Primary citation review of allele-coverage studies remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Restrict to educational guidance and symptomatic dietary alternatives with calcium adequacy attention; do not infer clinical intolerance from genotype alone.

### NUT-007 — monogenic diabetes

- **Original assertion:** A professional consensus statement addresses adults with young-onset atypical diabetes or suggestive family patterns harboring clinically pathogenic GCK, HNF1A, HNF4A, or HNF1B variants to achieve accurate diabetes subtyping and treatment triage (no generalizable diet-by-genotype effect estimate).
- **Source anchor in matrix:** `https://pmc.ncbi.nlm.nih.gov/articles/PMC12579922/` (legacy matrix grade B, `guideline-supported`).
- **Design & limitations:** Expert consensus statement. Genetic referral depends on clinical phenotype rather than unselected screening, MODY must not be conflated with type 2 diabetes, and pregnancy requires distinct subtype-specific management.
- **Verification note:** PubMed E-utilities mapped `PMC12579922` to PMID `40640995` and `esummary` resolved it to *"Australian and New Zealand joint society consensus statement on genetic testing for monogenic diabetes in adults"* (*The Medical journal of Australia*, 2025 Nov 3). Primary full-text review of gene-specific referral thresholds remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Restrict to phenotype-gated screening/genetics referral and pharmacotherapy triage; never deploy for generic diet-genotype matching.

### NUT-008 — PAH deficiency / PKU

- **Original assertion:** The ACMG clinical guideline advises lifelong phenylalanine management in patients with confirmed PAH deficiency whose untreated blood Phe exceeds 360 µmol/L to protect neurocognitive and metabolic outcomes (no pooled effect size reported in matrix).
- **Source anchor in matrix:** `DOI:10.1016/j.gim.2024.101289` `PMID:39630157` `https://pubmed.ncbi.nlm.nih.gov/39630157/` (legacy matrix grade A, `guideline-supported`).
- **Design & limitations:** Evidence-based medical genetics guideline (2023 ACMG guideline, published 2024/2025). Management must be specialist-supervised, and generic high-protein nutrition recommendations are hazardous if surfaced to individuals with confirmed PKU.
- **Verification note:** Both PubMed E-utilities (PMID `39630157`) and Crossref (DOI `10.1016/j.gim.2024.101289`) resolved to *"Phenylalanine hydroxylase deficiency diagnosis and management: A 2023 evidence-based clinical guideline of the American College of Medical Genetics and Genomics (ACMG)"* (*Genetics in Medicine*, 2025 Jan). Primary full-text threshold verification remains pending.
- **Disposition:** `CORROBORATED_NARROW`. Narrowly corroborated as a specialist-managed dietary intervention and safety guardrail blocking generic high-protein suggestions in confirmed PKU.

### NUT-009 — fatty acid oxidation defects

- **Original assertion:** GeneReviews clinical synthesis for medium-chain acyl-CoA dehydrogenase (MCAD) deficiency linked to biallelic ACADM variants notes risk of severe, potentially fatal hypoketotic hypoglycemia and metabolic decompensation during prolonged fasting or high-fat ketogenic exposure (no generic numerical risk provided).
- **Source anchor in matrix:** `https://www.ncbi.nlm.nih.gov/books/NBK1424/` (legacy matrix grade A, `guideline-supported`).
- **Design & limitations:** Authoritative peer-reviewed clinical genetics synthesis. Because MCAD deficiency is rare and acute metabolic crises are life-threatening, confirmed or suspected cases require specialist metabolic care and strict excipient/fasting safety rules.
- **Verification note:** HTTP GET to `NBK1424` returned HTTP 200 and web search confirmed NCBI Bookshelf GeneReviews entry *"Medium-Chain Acyl-Coenzyme A Dehydrogenase Deficiency (MCAD Deficiency)"*. Primary full-text audit of age-specific fasting-interval tables remains pending.
- **Disposition:** `CORROBORATED_NARROW`. Narrowly corroborated as a hard clinical safety gate blocking unsupervised ketogenic diets and fasting protocols in diagnosed MCAD deficiency.

### NUT-010 — hereditary fructose intolerance

- **Original assertion:** GeneReviews clinical synthesis for hereditary fructose intolerance (HFI) linked to biallelic ALDOB variants notes potentially life-threatening hypoglycemia and liver/renal injury upon exposure to fructose, sucrose, or sorbitol, advising strict avoidance and prohibiting provocative fructose challenges.
- **Source anchor in matrix:** `https://www.ncbi.nlm.nih.gov/books/NBK333439/` (legacy matrix grade A, `guideline-supported`).
- **Design & limitations:** Authoritative clinical genetics synthesis. HFI must be clearly differentiated from benign simple fructose malabsorption, requires specialist supervision, and extends to medication excipients containing fructose, sucrose, or sorbitol.
- **Verification note:** HTTP GET to `NBK333439` returned HTTP 200 and web search confirmed NCBI Bookshelf GeneReviews entry *"Hereditary Fructose Intolerance"*. Primary full-text audit of diagnostic and excipient tables remains pending.
- **Disposition:** `CORROBORATED_NARROW`. Narrowly corroborated as a hard safety exclusion of fructose, sucrose, and sorbitol (plus urgent metabolic referral if symptomatic and suspected).

### NUT-011 — Long-chain FAO defects
- **Original assertion:** In confirmed long-chain 3-hydroxyacyl-CoA dehydrogenase (LCHAD) or mitochondrial trifunctional protein (TFP) deficiency (`HADHA`/`HADHB`), high-fat ketogenic diets or fasting carry potential severe harm from metabolic decompensation, with no single reliable risk percentage; management is specialist-only and zero high-fat/fasting recommendations should be given.
- **Source anchor in matrix:** `PMID:36063482` (`https://pubmed.ncbi.nlm.nih.gov/36063482/`).
- **Design & limitations:** Matrix classifies this as a Grade A guideline-supported GeneReviews clinical synthesis. Key limitations recorded are that disease-specific fat management differs across fatty acid oxidation disorders and medium-chain triglyceride (MCT) advice must not be generalized.
- **Verification note:** PubMed E-utilities (`esummary`) resolved `PMID:36063482` to `"Long-Chain Hydroxyacyl-CoA Dehydrogenase Deficiency / Trifunctional Protein Deficiency."` (book/chapter record; initial series pubdate listed as `1993` in `esummary`). Primary full-text inspection of the latest GeneReviews revision and specific dietary protocol boundaries remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Appropriate solely as a specialist-gated safety contraindication in confirmed LCHAD/TFP deficiency, not general dietary advice.

### NUT-012 — Diabetes carbohydrate counseling
- **Original assertion:** For adults with type 2 diabetes or prediabetes where carbohydrate reduction is safe, reducing carbohydrate intake with attention to nutrient quality and medical supervision can support glycemia, with ADA 2026 noting no single optimal carbohydrate percentage.
- **Source anchor in matrix:** `DOI:10.2337/dc26-S005` (`https://doi.org/10.2337/dc26-S005`).
- **Design & limitations:** Matrix records this as a Grade A guideline-supported claim from ADA Standards of Care 2026. Recorded limitations emphasize that carbohydrate reduction does not apply to all adults, shows no universal ketogenic superiority, requires caution in chronic kidney disease, pregnancy, and children, and intersects with glycemic medication safety.
- **Verification note:** Crossref resolved `DOI:10.2337/dc26-S005` to `"5. Facilitating Positive Health Behaviors and Well-being to Improve Health Outcomes: Standards of Care in Diabetes—2026"` in *Diabetes Care* (issued December 2025). Primary full-text verification of the exact Section 5 wording and medication-interaction cross-references remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Supported as supervised adult counseling within ADA 2026 boundaries, subject to clinical contraindication checks.

### NUT-013 — Ketogenic vs Mediterranean
- **Original assertion:** In 40 adults with prediabetes or T2D (33 completing primary data) randomized in a 12-week-per-pattern crossover comparing well-formulated ketogenic vs Mediterranean-plus diets, there was no significant HbA1c difference, while triglycerides changed -16% vs -5% and LDL-C changed +10% vs -5%.
- **Source anchor in matrix:** `DOI:10.1093/ajcn/nqac154` / `PMID:35641199` / `PMC9437985` (`https://pubmed.ncbi.nlm.nih.gov/35641199/`; NCT03810378).
- **Primary-source verification (2026-12-26):** Open-access full text (`PMC9437985`, Europe PMC XML; Gardner et al., *The American Journal of Clinical Nutrition*, September 2022) confirmed that **42** participants were randomized (2 dropped out prior to starting phase 1), **40** initiated the 12-week-per-pattern crossover (WFKD vs Med-Plus), and **33** completed primary-data analysis (61% male, 61% prediabetes, 39% T2D). At 12 weeks, **HbA1c did not differ significantly** between diets. Secondary percentage changes were: triglycerides **`−16%` (SEM 4%)** WFKD vs **`−5%` (SEM 6%)** Med-Plus (`P = 0.02`); LDL-C **`+10%` (SEM 4%)** WFKD vs **`−5%` (SEM 5%)** Med-Plus (`P = 0.01`); body weight **`−8%` (SEM 1%)** vs **`−7%` (SEM 1%)**; HDL-C **`+11%` (SEM 2%)** vs **`+7%` (SEM 3%)**. The authors explicitly note LDL particle fractionation was not performed, WFKD lowered fiber intake and was less sustainable, and potential harms from elevated LDL-C cannot be dismissed.
- **Design & limitations:** Small, short-term randomized crossover trial (`n=33` completers, 12 weeks per phase). Evidence covers short-term surrogate glycemic and lipid markers **only**—not hard cardiovascular events—and requires lipid and medication safety monitoring without ancestry extrapolation.
- **Disposition:** `CORROBORATED_NARROW`. All quoted directional and percentage-change figures match the primary open-access Keto-Med full text (with the minor nuance that 42 were randomized and 40 initiated phase 1); restrict public framing strictly to short-term surrogate lipid/glycemic trade-offs.

### NUT-014 — DASH and sodium
- **Original assertion:** In the DASH-Sodium randomized controlled feeding trial among adults with and without high blood pressure, a low-sodium DASH diet versus a high-sodium control lowered systolic blood pressure by -11.5 mm Hg in participants with hypertension and -7.1 mm Hg in those without hypertension.
- **Source anchor in matrix:** `PMID:11136953` (`https://pubmed.ncbi.nlm.nih.gov/11136953/`).
- **Design & limitations:** Matrix grades this as Grade A randomized controlled feeding trial evidence. Limitations explicitly note that this was a controlled feeding contrast, so exact effect magnitudes cannot be extrapolated to routine dietary counseling, and race-specific sodium restriction rules must be avoided.
- **Verification note:** PubMed `esummary` resolved `PMID:11136953` to `"Effects on blood pressure of reduced dietary sodium and the Dietary Approaches to Stop Hypertension (DASH) diet. DASH-Sodium Collaborative Research Group."` in *The New England Journal of Medicine* (January 2001). Primary full-text verification of exact subgroup contrasts and confidence intervals remains pending.
- **Disposition:** `CORROBORATED_NARROW`. Matches the landmark NEJM DASH-Sodium feeding trial; public framing must remain strictly bounded to controlled feeding efficacy rather than outpatient counseling effect sizes.

### NUT-015 — Atherogenic lipids
- **Original assertion:** For adults with high LDL-C/apoB and cardiovascular risk, Mediterranean, DASH, and plant-forward fat-quality patterns yield favorable LDL profiles compared with high saturated-fat intake, whereas some ketogenic diets substantially raise LDL; no single pooled per-person estimate is given.
- **Source anchor in matrix:** `DOI:10.1161/CIR.0000000000001423` / `https://www.jacc.org/doi/10.1016/j.jacc.2025.11.016`.
- **Design & limitations:** Matrix classifies this as a Grade A 2026 guideline/synthesis. Limitations highlight substantial inter-individual lipid response heterogeneity, the need for LDL/apoB monitoring, and the rule that dietary counseling is not a substitute for clinical care or pharmacotherapy in familial hypercholesterolemia (FH).
- **Verification note:** Crossref resolved both identifiers in the matrix—`DOI:10.1161/CIR.0000000000001423` (*Circulation*, April 2026) and `DOI:10.1016/j.jacc.2025.11.016` (*JACC*, May 2026)—to the co-published `"2026 ACC/AHA/AACVPR/ABC/ACPM/ADA/AGS/APhA/ASPC/NLA/PCNA Guideline on the Management of Dyslipidemia"`. Primary full-text inspection of the specific nutrition and ketogenic-diet statements remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Anchored to the co-published 2026 ACC/AHA/JACC dyslipidemia guideline, gated by lipid monitoring and FH clinical care boundaries.
