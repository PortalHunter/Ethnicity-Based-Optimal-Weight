# Legacy evidence review — batch 04 (NUT-016 through NUT-030, PGX-001 and PGX-004 through PGX-013)

**Reviewed:** 2026-12-26. **Status:** research-only companion appraisal covering **26** previously unaudited legacy claims (`NUT-016`–`NUT-030` (15), `PGX-001` (1), and `PGX-004`–`PGX-013` (10)), following Batches 01 (5), 02 (16), and 03 (24). **Scope:** conservative repository-level appraisal of original claim assertions, recorded source anchors, study designs, uncertainty, confounding limits, and public-use guardrails from [`02_Nutrition_Evidence_Matrix.md`](02_Nutrition_Evidence_Matrix.md) and [`03_Pharmacogenetics_Evidence_Matrix.md`](03_Pharmacogenetics_Evidence_Matrix.md).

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
| **NUT-016** | `CORROBORATED_NARROW` | `PMID:29897866 / DOI:10.1056/NEJMoa1800389` | Scope to high-CVD-risk Mediterranean-pattern education while noting PREDIMED protocol reanalysis and non-genetic mechanism. |
| **NUT-017** | `CORROBORATED_NARROW` | `PMID:35525255 / DOI:10.1016/S0140-6736(22)00122-2` | Scope strictly to CHD secondary-prevention education, noting male predominance (82.5%) in CORDIOPREV. |
| **NUT-018** | `CORROBORATED_NARROW` | `PMID:33441384 / DOI:10.1136/bmj.m4743` | Present short-term 6-month T2D remission framing only with 12-month attenuation and medication-safety caveats. |
| **NUT-019** | `CORROBORATED_NARROW` | `PMID:29466592 / DOI:10.1001/jama.2018.0245` | Use as negative evidence blocking tested 3-SNP genotype diet-matching recommendations; research-only otherwise. |
| **NUT-020** | `EXPLORATORY_ONLY` | `PMID:42730263` | Exclude from public/clinical starch prescriptions; retain strictly as research-only context. |
| **NUT-021** | `EXPLORATORY_ONLY` | `PMID:27188529` | Exclude from personalized omega-3 dosing; keep public omega-3 food advice independent of genotype or ancestry. |
| **NUT-022** | `CORROBORATED_NARROW` | `PMID:27650503 / DOI:10.1136/bmj.i4707` | Use as negative evidence prohibiting FTO-based weight-loss diet matching; do not infer ancestry-based diets. |
| **NUT-023** | `EXPLORATORY_ONLY` | `PMID:40310284 / DOI:10.1002/oby.24288` | Withhold from public/clinical personalization pending independent preregistered replication and numeric interaction extraction. |
| **NUT-024** | `QUALIFIED_GUIDELINE_SCOPE` | `PMC10563586` | Restrict to diagnosed-gout adjunct education noting low/very low certainty and non-replacement of urate-lowering therapy. |
| **NUT-025** | `QUALIFIED_GUIDELINE_SCOPE` | `DOI:10.2337/dc26-S005` | Enforce safety flag discouraging ketogenic diets with SGLT2 inhibitors pending clinician/prescriber medication review. |
| **NUT-026** | `QUALIFIED_GUIDELINE_SCOPE` | `Endocrine Society Pediatric Obesity` | Restrict strictly to pediatric extreme-obesity genetic referral education; exclude from adult diet-genotype matching. |
| **NUT-027** | `EXPLORATORY_ONLY` | `PMID:42106813 / DOI:10.1186/s12986-026-01130-3` | Do not claim genotype-specific personalized nutrition efficacy; confine to research benchmarking. |
| **NUT-028** | `QUALIFIED_GUIDELINE_SCOPE` | `NBK1727 / DOI:10.14309/ajg.0000000000002075` | Frame HLA-DQ2/DQ8 solely as clinical exclusion context; prohibit gluten-free prescriptions from HLA results alone. |
| **NUT-029** | `QUALIFIED_GUIDELINE_SCOPE` | `PMID:35662478 / DOI:10.1016/j.jhep.2022.03.033` | Scope iron/vitamin-C supplement avoidance strictly to clinically diagnosed iron-overload care; never trigger by ancestry. |
| **NUT-030** | `PENDING_PRIMARY_CHECK` | `PMID:41397264 / DOI:10.7326/ANNALS-25-02229` | Avoid claiming certain MI/mortality event reductions from saturated-fat modification pending full-text risk-strata audit. |
| **PGX-001** | `QUALIFIED_GUIDELINE_SCOPE` | `PMID:35034351` | Educational gene–drug summary only, gated to confirmed genotypes in relevant ACS/PCI settings pending full-text table audit. |
| **PGX-004** | `QUALIFIED_GUIDELINE_SCOPE` | `PMID:29392710` | Educational gene–drug summary only, gated to confirmed `HLA-A*31:01` status and distinct from `HLA-B*15:02` pending full-text check. |
| **PGX-005** | `QUALIFIED_GUIDELINE_SCOPE` | `DOI:10.1002/cpt.161` | Educational gene–drug summary only, stating screening reduces but does not eliminate allopurinol SCAR risk pending full-text check. |
| **PGX-006** | `QUALIFIED_GUIDELINE_SCOPE` | `PMC10563586` | Present strictly as a U.S. conditional screening-policy note rather than ancestry-based genotype inference pending full-text and post-2020 check. |
| **PGX-007** | `QUALIFIED_GUIDELINE_SCOPE` | `PMID:41618934` | Educational gene–drug summary without dosing numbers, requiring CBC monitoring context and full-text combined-diplotype verification. |
| **PGX-008** | `PENDING_PRIMARY_CHECK` | `DOI:10.1002/cpt.70209` | Hold public glossary crosswalk until primary CPIC 2025/2026 text and PharmVar allele definitions are audited directly. |
| **PGX-009** | `QUALIFIED_GUIDELINE_SCOPE` | `PMID:33387367` | Educational opioid-safety summary gated to structural-variant assay caveats and specialist prescribing pending full-text table check. |
| **PGX-010** | `QUALIFIED_GUIDELINE_SCOPE` | `PMC8249478` | Educational tramadol-only summary gated by CYP2D6 inhibitor phenoconversion caveats pending full-text activity-score check. |
| **PGX-011** | `PENDING_PRIMARY_CHECK` | `PMID:30801677` | Hold quantitative tenfold-exposure claim and replace search-URL anchor until primary CPIC 2019 full text is audited. |
| **PGX-012** | `QUALIFIED_GUIDELINE_SCOPE` | `DOI:10.1002/cpt.2903` | Educational gene–drug summary scoped strictly to specified SSRIs without generalizing across all antidepressants pending full-text check. |
| **PGX-013** | `QUALIFIED_GUIDELINE_SCOPE` | `DOI:10.1002/cpt.2903` | Display solely as a nonactionable-marker warning rather than a response score pending full-text confirmation of CPIC grading. |

## Claim-specific appraisal

### NUT-016 — Mediterranean prevention
- **Original assertion:** In the reanalyzed PREDIMED cohort of 7,447 high-CVD-risk adults over approximately 5 years, a Mediterranean diet supplemented with extra-virgin olive oil (EVOO) or nuts reduced the major CVD composite outcome compared with control (HR 0.69, CI 0.53–0.91 for EVOO; HR 0.72, CI 0.54–0.95 for nuts).
- **Source anchor in matrix:** `DOI:10.1056/NEJMoa1800389` / `PMID:29897866` (`https://pubmed.ncbi.nlm.nih.gov/29897866/`).
- **Design & limitations:** Matrix grades this as Grade B evidence from an intervention study reanalyzed after randomization irregularities. Limitations explicitly flag protocol deviations, generalizability constraints (high-CVD-risk mostly Spanish population), and that the observed effect is non-genetic.
- **Verification note:** Both PubMed `esummary` (`PMID:29897866`) and Crossref (`DOI:10.1056/NEJMoa1800389`) resolved to `"Primary Prevention of Cardiovascular Disease with a Mediterranean Diet Supplemented with Extra-Virgin Olive Oil or Nuts"` (*New England Journal of Medicine*, June 2018). Primary full-text verification of the exact sensitivity-adjusted hazard ratios remains pending.
- **Disposition:** `CORROBORATED_NARROW`. Source metadata confirms the 2018 NEJM PREDIMED republication; claims must stay narrowly scoped to high-risk primary prevention with protocol-irregularity caveats.

### NUT-017 — Mediterranean secondary prevention
- **Original assertion:** In the CORDIOPREV trial of 1,002 adults with established coronary heart disease (82.5% men), a Mediterranean diet vs a low-fat diet over approximately 7 years resulted in 87 vs 111 major cardiovascular events, with reported adjusted HRs of 0.719–0.753 depending on model.
- **Source anchor in matrix:** `DOI:10.1016/S0140-6736(22)00122-2` / `PMID:35525255` (`https://pubmed.ncbi.nlm.nih.gov/35525255/`).
- **Design & limitations:** Matrix classifies this as a Grade B randomized controlled trial (CORDIOPREV). Recorded limitations note that evidence is restricted to secondary prevention in established CHD, women were underrepresented (only 17.5% of participants), and applicability beyond the trial cohort requires adherence and lipid tracking.
- **Verification note:** Both PubMed `esummary` (`PMID:35525255`) and Crossref (`DOI:10.1016/S0140-6736(22)00122-2`) resolved to `"Long-term secondary prevention of cardiovascular disease with a Mediterranean diet and a low-fat diet (CORDIOPREV): a randomised controlled trial"` (*The Lancet*, May 2022). Primary full-text verification of event counts and model-specific HRs remains pending.
- **Disposition:** `CORROBORATED_NARROW`. Metadata confirms the Lancet CORDIOPREV RCT; scope must remain restricted to CHD secondary prevention with explicit note of male predominance.

### NUT-018 — Low-carbohydrate remission
- **Original assertion:** Across 23 RCTs (1,357 adults with T2D) comparing low- or very-low-carbohydrate diets (LCD/VLCD) with control diets, six-month HbA1c-defined remission was 57% vs 31% under one definition (reported RD 0.32, CI 0.17–0.47), while 12-month benefits attenuated.
- **Source anchor in matrix:** `DOI:10.1136/bmj.m4743` / `PMID:33441384` (`https://pubmed.ncbi.nlm.nih.gov/33441384/`).
- **Design & limitations:** Matrix grades this as a Grade B systematic review and meta-analysis of RCTs. Limitations emphasize heterogeneity across remission definitions, confounding from concurrent diabetes medication use, adherence drop-off by 12 months, and medication-interaction safety dependencies.
- **Verification note:** Both PubMed `esummary` (`PMID:33441384`) and Crossref (`DOI:10.1136/bmj.m4743`) resolved to `"Efficacy and safety of low and very low carbohydrate diets for type 2 diabetes remission: systematic review and meta-analysis of published and unpublished randomized trial data"` (*BMJ*, January 2021). Primary full-text verification of definition-stratified risk differences remains pending.
- **Disposition:** `CORROBORATED_NARROW`. Metadata confirms the 2021 BMJ systematic review; public claims must emphasize 6-month vs 12-month attenuation and clinical medication oversight.

### NUT-019 — Genotype diet matching
- **Original assertion:** In the 12-month DIETFITS trial (609 overweight adults without diabetes), a 3-SNP diet-matching genotype pattern showed no significant interaction with low-fat vs low-carb weight loss (mean difference 0.7 kg, CI -0.2 to 1.6; genotype interaction p=0.20; insulin interaction p=0.47).
- **Source anchor in matrix:** `DOI:10.1001/jama.2018.0245` / `PMID:29466592` (`https://pubmed.ncbi.nlm.nih.gov/29466592/`).
- **Design & limitations:** Matrix grades this as Grade A `contradicted` evidence from a prespecified randomized clinical trial interaction analysis. Limitations note that the null finding specifically contradicts the tested 3-SNP simple panel (and the low-carb arm averaged ~30% energy from carbohydrate at 12 months), and prohibit ancestry-based diet labeling.
- **Verification note:** Both PubMed `esummary` (`PMID:29466592`) and Crossref (`DOI:10.1001/jama.2018.0245`) resolved to `"Effect of Low-Fat vs Low-Carbohydrate Diet on 12-Month Weight Loss in Overweight Adults and the Association With Genotype Pattern or Insulin Secretion: The DIETFITS Randomized Clinical Trial"` (*JAMA*, February 2018). Primary full-text verification of exact interaction p-values remains pending.
- **Disposition:** `CORROBORATED_NARROW`. Metadata confirms the JAMA DIETFITS trial; narrowly supports rejecting the tested 3-SNP genotype diet-matching approach.

### NUT-020 — AMY1/starch
- **Original assertion:** Studies of salivary amylase (`AMY1`) gene copy number and habitual starch intake show conflicting associations with obesity, glycemia, and glucose response, providing no clinically validated starch-gram prescription.
- **Source anchor in matrix:** `PMID:42730263` (`https://pubmed.ncbi.nlm.nih.gov/42730263/`).
- **Design & limitations:** Matrix grades this as Grade D `insufficient` evidence based on a 2026 narrative review and association studies. Recorded limitations include copy-number variation (CNV) assay reliability issues, confounding between historical population ecology and individual physiological response, and the absence of outcome RCTs.
- **Verification note:** PubMed `esummary` resolved `PMID:42730263` to `"Effects of salivary amylase gene copy number on metabolic health."` in *Frontiers in Nutrition* (2026; `doi: 10.3389/fnut.2026.1815044`). Primary full-text inspection remains pending, though the matrix already treats the evidence as insufficient.
- **Disposition:** `EXPLORATORY_ONLY`. Conflicting observational/mechanistic associations without RCT validation must not be used for clinical or public starch prescriptions.

### NUT-021 — FADS2 fatty acid metabolism
- **Original assertion:** `FADS2` insertion/deletion variation shows mechanistic genotype associations with apparent endogenous arachidonic-acid synthesis across selected global populations (including South Asian allele frequency examples), but no intervention effect on clinical events is established.
- **Source anchor in matrix:** `PMID:27188529` (`https://pubmed.ncbi.nlm.nih.gov/27188529/`).
- **Design & limitations:** Matrix classifies this as Grade C `exploratory` evidence from population genetics and biochemical association work. Limitations state clearly that ancestry allele frequencies and biochemical conversion estimates cannot prescribe omega-3 dosing, and general omega-3 food advice must remain genotype-independent.
- **Verification note:** PubMed `esummary` resolved `PMID:27188529` to `"Positive Selection on a Regulatory Insertion-Deletion Polymorphism in FADS2 Influences Apparent Endogenous Synthesis of Arachidonic Acid."` in *Molecular Biology and Evolution* (July 2016; `doi: 10.1093/molbev/msw049`). Primary full-text inspection remains pending.
- **Disposition:** `EXPLORATORY_ONLY`. Mechanistic evolutionary and biochemical findings have no established clinical intervention utility for personalized PUFA/omega-3 dosing.

### NUT-022 — FTO weight response
- **Original assertion:** Across an individual-participant-data meta-analysis of 9,563 participants from eight weight-loss RCTs, carrying the `FTO` rs9939609 risk variant (or proxy) showed no significant modification of BMI, weight, or waist-circumference response to dietary/weight-loss interventions.
- **Source anchor in matrix:** `DOI:10.1136/bmj.i4707` / `PMID:27650503` (`https://pubmed.ncbi.nlm.nih.gov/27650503/`).
- **Design & limitations:** Matrix grades this as Grade A `contradicted` evidence from an individual-participant meta-analysis of RCTs. Limitations note that the null conclusion applies specifically to `FTO` as a treatment-response modifier (baseline obesity-risk association still exists) and forbid marketing `FTO` diet matchers or ancestry-inferred diets.
- **Verification note:** Both PubMed `esummary` (`PMID:27650503`) and Crossref (`DOI:10.1136/bmj.i4707`) resolved to `"FTO genotype and weight loss: systematic review and meta-analysis of 9563 individual participant data from eight randomised controlled trials"` (*BMJ*, September 2016). Primary full-text verification of subgroup statistics remains pending.
- **Disposition:** `CORROBORATED_NARROW`. Metadata confirms the BMJ 2016 IPD meta-analysis; narrowly corroborates rejecting `FTO` genotype as a weight-loss diet modifier.

### NUT-023 — APOA2 diet interaction
- **Original assertion:** In a 2025 secondary analysis of a DIETFITS trial subset adhering to saturated-fat criteria, an `APOA2` rs5082-by-saturated-fat intake interaction on weight loss at 12 months was reported, though the numerical interaction effect was not available from the abstract.
- **Source anchor in matrix:** `DOI:10.1002/oby.24288` / `PMID:40310284` (`https://pubmed.ncbi.nlm.nih.gov/40310284/`).
- **Design & limitations:** Matrix classifies this as Grade C `exploratory` evidence from a post hoc secondary RCT subset analysis. Limitations highlight post hoc exposure restriction, multiple testing risk, absence of independent prospective validation, ancestry portability gaps, and cardiac safety considerations around saturated fat.
- **Verification note:** Both PubMed `esummary` (`PMID:40310284`) and Crossref (`DOI:10.1002/oby.24288`) resolved to `"Differential weight-loss responses of APOA2 genotype carriers to low-carbohydrate and low-fat diets: the DIETFITS trial"` (*Obesity*, May/June 2025). Primary full-text verification (and extraction of missing numerical estimates) remains pending.
- **Disposition:** `EXPLORATORY_ONLY`. Post hoc secondary subset interaction without extracted effect sizes or external prospective replication cannot support public or clinical guidance.

### NUT-024 — Gout diet
- **Original assertion:** In adults with clinically diagnosed gout (not merely family history or asymptomatic hyperuricemia), ACR guidelines issue conditional recommendations on limiting alcohol, purines, and high-fructose corn syrup alongside weight management, noting low/very low certainty for several lifestyle claims.
- **Source anchor in matrix:** `https://pmc.ncbi.nlm.nih.gov/articles/PMC10563586/`.
- **Design & limitations:** Matrix grades this as Grade B guideline-supported evidence from a clinical guideline with GRADE evidence appraisal. Limitations state that dietary modification has only a modest serum urate effect and must not replace indicated urate-lowering pharmacotherapy.
- **Verification note:** NCBI E-utilities (`esummary` on `db=pmc`, id `10563586`) resolved `PMC10563586` to `"2020 American College of Rheumatology Guideline for the Management of Gout."` (*Arthritis Care Res (Hoboken)*, June 2020; `PMID:32391934`, `DOI:10.1002/acr.24180`). Primary full-text verification of the exact conditional recommendation grades remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Valid within diagnosed-gout adjunct education, provided low certainty and non-substitution for urate-lowering medication are stated.

### NUT-025 — Medication nutrition safety
- **Original assertion:** In people with diabetes using SGLT2 inhibitors, combining SGLT2 therapy with ketogenic eating increases risk of diabetic ketoacidosis (DKA); ADA 2026 recommends discouraging ketogenic patterns in at-risk treated patients, without a pooled interaction risk estimate in the matrix.
- **Source anchor in matrix:** `DOI:10.2337/dc26-S005` (`https://doi.org/10.2337/dc26-S005`).
- **Design & limitations:** Matrix classifies this as Grade A guideline-supported safety guidance from the ADA 2026 Standards of Care. Limitations note that medication regimens and current indications require prescriber verification and cross-team medication ownership.
- **Verification note:** Crossref resolved `DOI:10.2337/dc26-S005` to `"5. Facilitating Positive Health Behaviors and Well-being to Improve Health Outcomes: Standards of Care in Diabetes—2026"` (*Diabetes Care*, December 2025). Primary full-text verification of exact Section 5 and pharmacotherapy DKA warning cross-references remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Sound safety-gated clinical warning aligned with ADA 2026 metadata, subject to prescriber medication verification.

### NUT-026 — Monogenic obesity
- **Original assertion:** In pediatric extreme obesity beginning before age 5 with hyperphagia and/or family history of extreme obesity, the Endocrine Society pediatric guideline recommends considering genetic testing for monogenic etiologies (`MC4R`, `POMC`, `LEPR`, `PCSK1`, Bardet-Biedl), with no universal penetrance or weight target.
- **Source anchor in matrix:** `https://www.endocrine.org/clinical-practice-guidelines/pediatric-obesity`.
- **Design & limitations:** Matrix classifies this as Grade B guideline-supported evidence for screening/referral only. Limitations explicitly exclude adult universal genotyping rules, diet-genetic matching, and adult-scope BMI interpretation.
- **Verification note:** Direct HTTP check of `https://www.endocrine.org/clinical-practice-guidelines/pediatric-obesity` returned HTTP 200 (`"Pediatric Obesity Guideline Resources | Endocrine Society"`), confirming the hub page is live, though no specific journal DOI, PMID, or edition year is specified in the matrix anchor. Primary guideline full-text verification remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Valid strictly as a pediatric extreme-obesity genetic referral boundary, excluded from adult nutrigenomics claims.

### NUT-027 — Personalized nutrition efficacy
- **Original assertion:** A 2026 systematic review and meta-analysis of RCTs in adults with overweight or obesity found heterogeneous personalized nutrition (PN) interventions yielded small weight and body-fat reductions compared with controls, with no consistent effects on BMI, waist circumference, lipids, or glycemic biomarkers.
- **Source anchor in matrix:** `DOI:10.1186/s12986-026-01130-3` / `PMID:42106813` (`https://pubmed.ncbi.nlm.nih.gov/42106813/`).
- **Design & limitations:** Matrix grades this as Grade B `exploratory` evidence from a 2026 systematic review/meta-analysis. Key limitations note that many included trials tested non-genetic PN interventions, used mixed comparators, and lacked standardization, restricting genotype-specific conclusions to research only.
- **Verification note:** Both PubMed `esummary` (`PMID:42106813`) and Crossref (`DOI:10.1186/s12986-026-01130-3`) resolved to `"Effects of personalized nutrition on cardiometabolic biomarkers in adults with overweight or obesity: a systematic review and meta-analysis of randomized controlled trials"` (*Nutrition & Metabolism*, May 2026). Primary full-text inspection of genetic vs non-genetic subgroup strata remains pending.
- **Disposition:** `EXPLORATORY_ONLY`. Heterogeneity and predominance of non-genetic PN trials preclude genotype-specific clinical efficacy claims.

### NUT-028 — Celiac HLA testing
- **Original assertion:** While `HLA-DQ2`/`DQ8` risk alleles are nearly universal in celiac disease cases, ~20–30% of the general population carries `DQ2.5`, making a positive HLA result insufficient for diagnosis and clinically useful mainly for diagnostic exclusion when negative in context.
- **Source anchor in matrix:** `https://www.ncbi.nlm.nih.gov/books/NBK1727/` ; `DOI:10.14309/ajg.0000000000002075`.
- **Design & limitations:** Matrix classifies this as Grade B guideline-supported evidence combining a GeneReviews clinical synthesis and ACG guideline. Limitations state that allelic configurations are more diverse than a simple `DQ2`/`DQ8` binary, negative exclusion is useful only in clinical context, and HLA results alone must not drive gluten-free diet prescriptions.
- **Verification note:** Crossref resolved `DOI:10.14309/ajg.0000000000002075` to `"American College of Gastroenterology Guidelines Update: Diagnosis and Management of Celiac Disease"` (*American Journal of Gastroenterology*, September 2022). Direct fetch to `NBK1727` hit a browser verification gate, and web search confirmed `NBK1727` is the *GeneReviews* Celiac Disease chapter. Primary full-text verification remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Appropriate solely to explain clinical diagnostic exclusion boundaries and prevent inappropriate HLA-only gluten-free prescriptions.

### NUT-029 — Iron-overload guidance
- **Original assertion:** In adults with clinically diagnosed hereditary hemochromatosis and biochemical iron overload, EASL guidelines prioritize iron removal (phlebotomy) and advise avoiding iron supplements and supplemental vitamin C, alongside alcohol caution, without estimating an absolute food-ban effect.
- **Source anchor in matrix:** `DOI:10.1016/j.jhep.2022.03.033` / `PMID:35662478` (`https://pubmed.ncbi.nlm.nih.gov/35662478/`).
- **Design & limitations:** Matrix classifies this as Grade A guideline-supported evidence from the EASL clinical guideline. Recorded limitations forbid overextending supplement avoidance to iron-deficient individuals or asymptomatic heterozygotes, and forbid triggering dietary or supplement restrictions solely from ancestry.
- **Verification note:** Both PubMed `esummary` (`PMID:35662478`) and Crossref (`DOI:10.1016/j.jhep.2022.03.033`) resolved to `"EASL Clinical Practice Guidelines on haemochromatosis"` in *Journal of Hepatology* (August 2022). Primary full-text verification of the specific dietary and vitamin C recommendations remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Valid as an adjunct to medical care strictly in clinically diagnosed iron-overload patients, never as an ancestry-triggered rule.

### NUT-030 — Diet saturated-fat intervention
- **Original assertion:** Across 17 randomized trials (66,337 adults) in a 2026 systematic review, reducing or modifying saturated fat yielded uncertain hard-endpoint effects (all-cause mortality RR 0.96, CI 0.88–1.06; nonfatal MI RR 0.86, CI 0.70–1.06).
- **Source anchor in matrix:** `DOI:10.7326/ANNALS-25-02229` / `PMID:41397264` (`https://pubmed.ncbi.nlm.nih.gov/41397264/`).
- **Design & limitations:** Matrix grades this as Grade B `insufficient` evidence from a 2026 systematic review of RCTs. Limitations note mixing of replacement macronutrients, baseline cardiovascular risk differences, and variable adherence, while distinguishing LDL-C lowering from uncertain hard clinical event reductions.
- **Verification note:** Both PubMed `esummary` (`PMID:41397264`) and Crossref (`DOI:10.7326/ANNALS-25-02229`) resolved to `"Effect of Interventions Aimed at Reducing or Modifying Saturated Fat Intake on Cholesterol, Mortality, and Major Cardiovascular Events : A Risk Stratified Systematic Review of Randomized Trials"` (*Annals of Internal Medicine*, February 2026; paywalled/TDM-licensed). Primary full-text audit of risk-stratified estimates remains pending.
- **Disposition:** `PENDING_PRIMARY_CHECK`. Metadata confirms the 2026 *Annals* review, but risk-stratified subgroup estimates and exact replacement analyses cannot be audited without primary full-text access.

### PGX-001 — CYP2C19 LOF Alleles and Clopidogrel Antiplatelet Efficacy
- **Original assertion:** In individuals with a confirmed genotype across all ancestries, `CYP2C19` loss-of-function alleles (`*2` rs4244285, `*3` rs4986893, and additional validated LOF alleles; normal/IM/PM diplotypes; `*17` increased function) reduce clopidogrel active metabolite formation and platelet inhibition, and CPIC 2022 supports alternative antiplatelet selection in specified ACS/PCI and other clinical contexts (grade G1, guideline-supported).
- **Source anchor in matrix:** `PMID:35034351`; `DOI:10.1002/cpt.2526`.
- **Design & limitations:** CPIC guideline evidence synthesis and underlying source studies; no single transferable pooled effect estimate is claimed. Key matrix limitations include dependence on clinical setting, assay allele coverage, `*2/*17` diplotype assignment nuances, and non-genetic bleeding/ischemic risks and drug access.
- **Verification note:** PubMed E-utilities and Crossref metadata resolved both identifiers to *Clinical Pharmacology & Therapeutics* (Nov 2022, epub Feb 2022): "Clinical Pharmacogenetics Implementation Consortium Guideline for CYP2C19 Genotype and Clopidogrel Therapy: 2022 Update." Primary full-text inspection of allele/phenotype tables, DPWG/FDA texts, and specialist sign-off remain pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Bibliographic metadata confirms the 2022 CPIC guideline, and public educational use must remain tightly qualified by clinical indication, panel coverage, and pending primary-text table review.

### PGX-004 — HLA-A*31:01 and Carbamazepine Hypersensitivity
- **Original assertion:** In individuals with a confirmed genotype across all ancestries, `HLA-A*31:01` is associated with multiple carbamazepine hypersensitivity phenotypes, including DRESS and maculopapular eruption, and CPIC 2017/2018 provides allele-specific clinical recommendations (grade G1, guideline-supported).
- **Source anchor in matrix:** `https://cpicpgx.org/guidelines/`; `PMID:29392710`.
- **Design & limitations:** CPIC guideline evidence synthesis and source studies; direction is established without a single pooled effect estimate. Matrix notes that the phenotypic spectrum is not identical to `HLA-B*15:02` and that allele prevalence is broad and independent of racial labels.
- **Verification note:** PubMed E-utilities resolved `PMID:29392710` to *Clinical Pharmacology & Therapeutics* (Apr 2018): "Clinical Pharmacogenetics Implementation Consortium Guideline for HLA Genotype and Use of Carbamazepine and Oxcarbazepine: 2017 Update." The CPIC guidelines index URL returned HTTP 200. Primary full-text comparison of CPIC/DPWG/FDA tables remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Guideline metadata matches the matrix year and scope; public use is gated to confirmed genotype and clinical indication while avoiding conflation with `HLA-B*15:02` or racial proxies.

### PGX-005 — HLA-B*58:01 and Allopurinol Severe Cutaneous Adverse Reactions
- **Original assertion:** Across ancestries with a confirmed genotype, `HLA-B*58:01` has a strong association with allopurinol-induced severe cutaneous adverse reactions (SCAR), and genotype-guided avoidance is supported by CPIC guidelines (grade G1, guideline-supported).
- **Source anchor in matrix:** `DOI:10.1002/cpt.161`; `https://www.clinpgx.org/guideline/PA166251446`.
- **Design & limitations:** CPIC guideline evidence synthesis and source studies with established direction and no single pooled effect estimate. Matrix limitations emphasize that negative genetic testing does not eliminate all SCAR risk and that chronic kidney disease, concomitant medications, age, and clinical indication remain critical modifiers.
- **Verification note:** Crossref resolved `DOI:10.1002/cpt.161` to *Clinical Pharmacology & Therapeutics* (epub Jul 2015): "Clinical Pharmacogenetics Implementation Consortium (CPIC) guidelines for human leukocyte antigen B (HLA-B) genotype and allopurinol dosing: 2015 update." ClinPGx API and HTTP checks for `PA166251446` returned HTTP 200 for "CPIC Guideline for HLA-B and Allopurinol." Full-text table and regulatory cross-check remain pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Guideline anchors resolve cleanly, but clinical framing must retain non-genetic risk modifiers and note that screening does not abolish allopurinol hypersensitivity risk.

### PGX-006 — ACR 2020 Pre-Treatment HLA-B*58:01 Screening Policy in Gout
- **Original assertion:** In U.S. gout care per ACR 2020, pre-treatment `HLA-B*58:01` testing is conditionally recommended for self-reported Southeast Asian descent (e.g., Han Chinese, Korean, Thai) and African American patients, and recommended against as universal testing in other groups, framed explicitly as a testing-policy rule rather than ancestry-derived diagnosis (grade G2, guideline-supported).
- **Source anchor in matrix:** `https://pmc.ncbi.nlm.nih.gov/articles/PMC10563586/`.
- **Design & limitations:** Professional clinical guideline using GRADE evidence synthesis and population prevalence. Matrix limitations highlight that the recommendation is conditional, U.S.-locale-specific, relies on internally heterogeneous self-reported groups rather than genetic inference, and depends on local implementation resources.
- **Verification note:** NCBI E-utilities mapped `PMC10563586` to `PMID:32391934` (*Arthritis Care & Research*, Jun 2020; `DOI:10.1002/acr.24180`): "2020 American College of Rheumatology Guideline for the Management of Gout." PubMed abstract confirmed GRADE methodology with strong and conditional recommendations, while primary full-text verification of the specific `HLA-B*58:01` policy wording and any post-2020 updates remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Bibliographic metadata confirms the 2020 ACR gout guideline, and public display must strictly frame this as a conditional, locale-specific screening policy rather than genetic status inference.

### PGX-007 — TPMT and NUDT15 Genotypes and Thiopurine Myelosuppression
- **Original assertion:** Across ancestries with a confirmed genotype, `TPMT` no-function/decreased-function star alleles and `NUDT15` no-function alleles (notably `*3.001` and `*3.002`), including combined diplotypes, reduce thiopurine inactivation and raise risk of profound myelosuppression with 6-mercaptopurine, azathioprine, or thioguanine, with phenotype-guided therapy supported by the CPIC 2025 update published in 2026 (grade G1, guideline-supported).
- **Source anchor in matrix:** `PMID:41618934`; `DOI:10.1002/cpt.70209`.
- **Design & limitations:** CPIC guideline evidence synthesis and source studies with no single pooled effect estimate. Matrix limitations note that disease indication, co-therapy, and routine blood-count monitoring remain mandatory, variant panels differ in sensitivity across ancestries, and the project provides no personalized dosing instructions.
- **Verification note:** PubMed E-utilities and Crossref resolved both identifiers to *Clinical Pharmacology & Therapeutics* (Apr 2026, epub Jan 2026): "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for Thiopurine Dosing Based on TPMT and NUDT15 Genotypes: 2025 Update." PubMed abstract confirms coverage of mercaptopurine, thioguanine, azathioprine, and combined-gene variants; primary full-text inspection of the combined IM/IM branch and tables remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Metadata and abstract verify the 2025/2026 CPIC update, while public output must omit dosing numbers and retain monitoring and panel-coverage caveats pending full-text review.

### PGX-008 — NUDT15 Updated 2025 CPIC Nomenclature and Star-Allele Crosswalk
- **Original assertion:** Under the updated 2025 CPIC nomenclature (published 2026), `NUDT15` `*3.001` (`c.415C>T`), `*3.002` (`c.415C>T` plus insertion), previously described `*2` alignment, and insertion-alone `*6` alter how allele strings map to phenotype, meaning historical laboratory calls cannot be silently translated without a versioned mapping audit (grade G1, guideline-supported).
- **Source anchor in matrix:** `PMID:41618934`; `DOI:10.1002/cpt.70209`.
- **Design & limitations:** CPIC guideline evidence synthesis and nomenclature revision. Matrix limitations emphasize sensitivity to PharmVar/CPIC version, DNA strand, genome build, and legacy laboratory report formats, requiring explicit specialist audit rather than automated raw file ingestion.
- **Verification note:** PubMed and Crossref confirmed `PMID:41618934` / `DOI:10.1002/cpt.70209` as the 2025/2026 CPIC TPMT/NUDT15 guideline update, but neither the PubMed summary nor the abstract enumerates the specific `*3.001`, `*3.002`, `*2`, or `*6` allele definitions. Primary full-text and PharmVar crosswalk verification remain pending.
- **Disposition:** `PENDING_PRIMARY_CHECK`. Although the parent guideline publication is bibliographically confirmed, the exact allele-string mapping rules and PharmVar/CPIC crosswalk have not been verified in primary full text.

### PGX-009 — CYP2D6 Phenotype and Codeine Activation / Toxicity
- **Original assertion:** Across ancestries with a confirmed genotype, `CYP2D6` ultrarapid metabolizer (UM) duplications/functional alleles increase morphine-related toxicity risk from codeine, whereas `CYP2D6` poor metabolizer (PM) no-function diplotypes may cause poor analgesic activation (grade G1, guideline-supported).
- **Source anchor in matrix:** `PMID:33387367`; `https://pmc.ncbi.nlm.nih.gov/articles/PMC8249478/`.
- **Design & limitations:** CPIC guideline evidence synthesis and source studies without a single pooled effect estimate. Matrix limitations note that accurate structural variant (duplication/deletion) detection is critical, morphine toxicity also depends on patient health status, and opioid therapy requires specialist prescribing.
- **Verification note:** PubMed E-utilities resolved both `PMID:33387367` and `PMC8249478` to *Clinical Pharmacology & Therapeutics* (Oct 2021): "Clinical Pharmacogenetics Implementation Consortium Guideline for CYP2D6, OPRM1, and COMT Genotypes and Select Opioid Therapy." Primary full-text inspection of allele/activity-score tables and DPWG/FDA alignment remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Bibliographic anchor is verified for the 2021 CPIC opioid guideline; public educational summaries must preserve structural-variant assay and specialist-prescribing gates.

### PGX-010 — CYP2D6 Activity Score and Tramadol Efficacy / Safety
- **Original assertion:** Across ancestries with a confirmed genotype, `CYP2D6` activity score and metabolizer phenotype alter O-desmethyltramadol exposure and produce efficacy/safety differences, supporting CPIC phenotype-conditional recommendations for tramadol (grade G1, guideline-supported).
- **Source anchor in matrix:** `https://pmc.ncbi.nlm.nih.gov/articles/PMC8249478/`.
- **Design & limitations:** CPIC guideline evidence synthesis and source studies without a single pooled effect estimate. Matrix limitations specify that phenoconversion from concomitant `CYP2D6` inhibitors can supersede genetic status and that tramadol evidence does not generalize across all opioids.
- **Verification note:** NCBI E-utilities mapped `PMC8249478` to `PMID:33387367` (*Clinical Pharmacology & Therapeutics*, Oct 2021 CPIC opioid guideline). Primary full-text inspection of tramadol-specific activity-score tables, DPWG/FDA comparisons, and specialist review remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Anchor resolves to the 2021 CPIC opioid guideline, and public framing must retain drug-specificity and `CYP2D6` inhibitor phenoconversion caveats.

### PGX-011 — CYP2D6 Poor Metabolizers and Atomoxetine Exposure
- **Original assertion:** Across ancestries with a confirmed genotype, `CYP2D6` poor metabolizers (PM) may experience markedly increased atomoxetine exposure (described in comparisons as about tenfold higher exposure), for which CPIC 2019 provides conditional genotype-directed guidance while noting exposure does not equal deterministic adverse-event risk (grade G2, guideline-supported).
- **Source anchor in matrix:** `https://pubmed.ncbi.nlm.nih.gov/?term=CPIC+CYP2D6+atomoxetine+2019`; `https://cpicpgx.org/guidelines/`.
- **Design & limitations:** CPIC guideline evidence synthesis and source studies. Matrix notes that clinical response and tolerability are not perfectly predicted by genotype and that co-medication with `CYP2D6` inhibitors can phenocopy PM status. The matrix relies on a PubMed search-query URL rather than a direct PMID or DOI.
- **Verification note:** The CPIC guidelines index returned HTTP 200, and a targeted PubMed search resolved the 2019 CPIC atomoxetine guideline to `PMID:30801677` (*Clinical Pharmacology & Therapeutics*, Jul 2019: "Clinical Pharmacogenetics Implementation Consortium Guideline for Cytochrome P450 (CYP)2D6 Genotype and Atomoxetine Therapy"). However, the matrix lacks a direct PMID/DOI, and the primary full text has not yet been inspected to verify the "about tenfold" exposure figure or exact recommendation tables.
- **Disposition:** `PENDING_PRIMARY_CHECK`. Although the underlying 2019 CPIC publication was identified via search (`PMID:30801677`), the matrix anchor is only a search URL and primary full-text verification of the quantitative exposure claim and tables remains incomplete.

### PGX-012 — CYP2C19 and CYP2D6 Genotypes and Selected SSRI Exposure
- **Original assertion:** Across ancestries with a confirmed genotype, `CYP2C19` PM/IM/NM/RM/UM phenotypes alter escitalopram/citalopram exposure and `CYP2D6` alters exposure for selected SSRIs, with drug-specific clinical recommendations provided in the CPIC 2023 antidepressant guideline (grade G1, guideline-supported).
- **Source anchor in matrix:** `DOI:10.1002/cpt.2903`; `https://www.clinpgx.org/guideline/PA166251452`.
- **Design & limitations:** CPIC guideline evidence synthesis and source studies with no single transferable pooled effect estimate. Matrix limitations caution against generalizing across all antidepressants or psychiatric outcomes and emphasize shared decision-making and clinical monitoring.
- **Verification note:** Crossref resolved `DOI:10.1002/cpt.2903` to *Clinical Pharmacology & Therapeutics* (epub May 2023): "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for CYP2D6, CYP2C19, CYP2B6, SLC6A4, and HTR2A Genotypes and Serotonin Reuptake Inhibitor Antidepressants." ClinPGx API and HTTP checks for `PA166251452` confirmed the matching guideline record. Primary full-text inspection of drug-by-gene tables remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Metadata confirms the 2023 CPIC SSRI guideline, and public content must remain strictly scoped to the specified drugs while retaining monitoring and non-generalization caveats.

### PGX-013 — SLC6A4 5-HTTLPR and HTR2A Variants: Nonactionable Status for SSRIs
- **Original assertion:** Although commercial panels may include `SLC6A4` 5-HTTLPR and `HTR2A` variants, CPIC reviewed these pharmacodynamic markers for SSRIs and did not support clinical action recommendations (grade U1, clinical status insufficient).
- **Source anchor in matrix:** `DOI:10.1002/cpt.2903`; `https://www.clinpgx.org/guideline/PA166251452`.
- **Design & limitations:** Systematic guideline evidence appraisal (negative/insufficient finding). Matrix warns that commercial panel inclusion or isolated statistical associations do not establish clinical utility, and flags this row for an explicit nonactionable-marker warning rather than a treatment-response score.
- **Verification note:** Crossref and ClinPGx metadata confirm that `DOI:10.1002/cpt.2903` and `PA166251452` explicitly cover `SLC6A4` and `HTR2A` within the 2023 CPIC SSRI guideline. Primary full-text review of the exact CPIC evidence-grading rationale for these two genes remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Guideline scope confirms `SLC6A4` and `HTR2A` were evaluated in the 2023 CPIC SSRI guideline; any public mention must appear solely as an explicit nonactionable/insufficient warning pending full-text verification.
