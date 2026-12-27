# Legacy evidence review — batch 05 (PGX-014 through PGX-036)

**Reviewed:** 2026-12-26. **Status:** research-only companion appraisal covering **23** previously unaudited legacy claims (`PGX-014`–`PGX-036` (23)), following Batches 01 (5), 02 (16), 03 (24), and 04 (26); completes **94/94** legacy ANC/NUT/PGX claim appraisal coverage. **Scope:** conservative repository-level appraisal of original claim assertions, recorded source anchors, study designs, uncertainty, confounding limits, and public-use guardrails from [`03_Pharmacogenetics_Evidence_Matrix.md`](03_Pharmacogenetics_Evidence_Matrix.md).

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
| **PGX-014** | `QUALIFIED_GUIDELINE_SCOPE` | `PMID:35152405` | Educational statin-safety summary gated to simvastatin-specific scope and post-2022 allele-reclassification audit. |
| **PGX-015** | `QUALIFIED_GUIDELINE_SCOPE` | `PMID:35152405` | Educational rosuvastatin PK summary that must not be framed as deterministic myopathy prediction pending full-text check. |
| **PGX-016** | `QUALIFIED_GUIDELINE_SCOPE` | `ClinPGx:PA166251462` | Educational fluoropyrimidine-toxicity summary without dosing numbers, explicitly noting incomplete panel sensitivity and ongoing CPIC review. |
| **PGX-017** | `EXPLORATORY_ONLY` | `ClinPGx:PA166122686` | Restrict to internal evidence-changelog tracking; do not surface interim 0.75 HapB3 value as finalized clinical guidance. |
| **PGX-018** | `QUALIFIED_OBSERVATIONAL` | `PMC11300675` | Present as test-panel coverage equity context noting residual false-negative risk, never using ancestry labels to call genotype. |
| **PGX-019** | `CORROBORATED_NARROW` | `PMID:18256392` | Educational abacavir-screening entry supported by PREDICT-1 RCT abstract, gated to allele-specific HLA testing and clinical follow-up. |
| **PGX-020** | `QUALIFIED_GUIDELINE_SCOPE` | `PMID:24251363; cpicpgx.org` | Present only as educational context emphasizing INR monitoring, mixed RCT outcomes, and African-ancestry CYP2C9 allele coverage. |
| **PGX-021** | `QUALIFIED_GUIDELINE_SCOPE` | `PMID:25801146` | Present as educational CPIC initiation context requiring therapeutic drug monitoring and CYP3A5 *3/*6/*7 allele coverage. |
| **PGX-022** | `QUALIFIED_GUIDELINE_SCOPE` | `clinpgx.org/PA166316381` | Restrict to educational MT-RNR1 risk context noting heteroplasmy, variant coverage, and clinician risk balancing in severe infection. |
| **PGX-023** | `QUALIFIED_OBSERVATIONAL` | `DailyMed:50ba2042` | Show only as label-derived regional carrier prevalence ranges, never as individual SJS/TEN risk estimates. |
| **PGX-024** | `QUALIFIED_OBSERVATIONAL` | `DailyMed:cdc3f33b` | Show only as approximate US label group frequencies without confidence intervals, never as ethnicity-based safety predictions. |
| **PGX-025** | `QUALIFIED_OBSERVATIONAL` | `PMC12850553` | Display strictly as illustrative population allele frequencies, clarifying that allele frequency differs from carrier or phenotype rates. |
| **PGX-026** | `QUALIFIED_OBSERVATIONAL` | `DOI:10.1038/s41586-026-10330-z` | Keep in an experimental genetics section; do not integrate into BMI, diet, or GLP-1 prescribing tools. |
| **PGX-027** | `EXPLORATORY_ONLY` | `DOI:10.1038/s41586-026-10330-z` | Exclude from clinical or risk-score outputs; restrict to an exploratory research watchlist pending cohort replication. |
| **PGX-028** | `CORROBORATED_NARROW` | `DOI:10.1038/s41586-026-10330-z; PMID:36999540` | Publish prominently as a nonactionability statement advising against genetic selection of semaglutide or tirzepatide. |
| **PGX-029** | `SOURCE_GAP` | `clinpgx.org; cpicpgx.org` | Hold as non-actionable emerging evidence; require specific primary annotation and review anchors before public summary. |
| **PGX-030** | `CORROBORATED_NARROW` | `PMID:36739136` | Cite only as clinician-supported 12-gene implementation trial context, not as validation for consumer decision support. |
| **PGX-031** | `QUALIFIED_GUIDELINE_SCOPE` | `PMC11502236` | Present as educational CYP2D6-metoprolol guideline context without extrapolating to other beta-blockers or unmonitored changes. |
| **PGX-032** | `QUALIFIED_GUIDELINE_SCOPE` | `PMID:40974042` | Restrict to educational NAT2-hydralazine guideline awareness without patient dosing instructions until outcome utility is verified. |
| **PGX-033** | `QUALIFIED_GUIDELINE_SCOPE` | `PMC8249478` | Display in a nonactionable claims register stating CPIC does not support OPRM1 or COMT opioid prescribing rules. |
| **PGX-034** | `QUALIFIED_OBSERVATIONAL` | `PMID:40841814` | Use only as a relative odds-ratio footnote paired with explicit warnings that odds ratios are not personal penetrance. |
| **PGX-035** | `CORROBORATED_NARROW` | `clinpgx.org/PA166264281 / PMID:35152405 / PMC9035072` | CPIC API verifies all 5 `No function` (*9/*31 transitioned from `Decreased`) & 2025-09-25 log; prior history for *39/*41/*45 unexposed. |
| **PGX-036** | `CORROBORATED_NARROW` | `PMID:42050374` | Flag as a version-control alert linked to TPMT/NUDT15 entries after verifying pre- and post-correction Table 1 text. |

## Claim-specific appraisal

### PGX-014 — SLCO1B1 c.521T>C and Simvastatin-Associated Myopathy
- **Original assertion:** Across ancestries with a confirmed genotype, `SLCO1B1` `c.521T>C` (rs4149056) and reduced-function haplotypes decrease hepatic statin uptake, increasing systemic exposure and muscle symptom/myopathy risk with simvastatin, with statin-specific actions in CPIC 2022 (grade G1, guideline-supported).
- **Source anchor in matrix:** `PMID:35152405`; `DOI:10.1002/cpt.2557`.
- **Design & limitations:** CPIC guideline evidence synthesis and source studies without a single pooled effect estimate. Matrix limitations state that evidence strength differs across statins, dose and drug interactions modify risk, and alleles were reportedly reclassified in September 2025 (an update not separately cited in the anchor field).
- **Verification note:** PubMed E-utilities and Crossref resolved both identifiers to *Clinical Pharmacology & Therapeutics* (May 2022, epub Mar 2022): "The Clinical Pharmacogenetics Implementation Consortium Guideline for SLCO1B1, ABCG2, and CYP2C9 genotypes and Statin-Associated Musculoskeletal Symptoms." Primary full-text audit of CPIC/DPWG/FDA tables and verification of the noted September 2025 allele reclassification remain pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. The 2022 CPIC statin guideline is bibliographically verified, while public use must remain statin- and dose-qualified and await verification of post-2022 allele nomenclature changes.

### PGX-015 — ABCG2 c.421C>A and Rosuvastatin Pharmacokinetics
- **Original assertion:** Across ancestries with a confirmed genotype, `ABCG2` `c.421C>A` (rs2231142) alters transporter activity and affects rosuvastatin systemic exposure, with phenotype- and statin-specific guidance provided in CPIC 2022 (grade G1, guideline-supported).
- **Source anchor in matrix:** `PMID:35152405`; `DOI:10.1002/cpt.2557`.
- **Design & limitations:** CPIC guideline evidence synthesis and source studies with no single transferable pooled effect estimate. Matrix limitations explicitly caution that the genotype–exposure link must not be inflated into deterministic myopathy prediction or a universal pre-treatment testing requirement.
- **Verification note:** PubMed E-utilities and Crossref confirmed `PMID:35152405` and `DOI:10.1002/cpt.2557` as the May 2022 CPIC statin-musculoskeletal guideline covering `ABCG2`. Primary full-text inspection of the `ABCG2`/rosuvastatin tables and DPWG/FDA texts remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Guideline metadata confirms the 2022 CPIC source, and public framing must restrict the claim to pharmacokinetic exposure modulation and phenotype-specific guidance without implying deterministic myopathy.

### PGX-016 — DPYD Core Variants and Fluoropyrimidine Toxicity
- **Original assertion:** Across ancestries with a confirmed genotype, `DPYD` variants (`*2A` rs3918290, `*13` rs55886062, `c.2846A>T` rs67376798, and HapB3 causal `rs75017182`) reduce DPD enzyme activity and increase risk of life-threatening fluorouracil/capecitabine toxicity, supporting CPIC genotype/phenotype-guided treatment (grade G1, guideline-supported).
- **Source anchor in matrix:** `https://www.clinpgx.org/guidelineAnnotation/PA166122686`; `https://www.clinpgx.org/guideline/PA166251462`.
- **Design & limitations:** CPIC guideline evidence synthesis and source studies with no single pooled effect estimate. Matrix limitations note incomplete panel sensitivity, existence of nongenetic DPD deficiency, variable access to testing and clinical protocols, and strict exclusion of dosing numbers from this project.
- **Verification note:** ClinPGx API and HTTP checks (HTTP 200) confirmed `PA166122686` ("Annotation of CPIC Clinical Guideline for fluorouracil and DPYD", source CPIC) and `PA166251462` ("CPIC Guideline for DPYD and Fluoropyrimidines"). The ClinPGx summary text notes the 2017 guideline has been updated online and is undergoing a complete evidence-review update. Full primary-text comparison across CPIC/DPWG/FDA remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. ClinPGx guideline anchors resolve cleanly; public educational entries must omit dosing figures, preserve nongenetic/panel-sensitivity caveats, and note active guideline review status.

### PGX-017 — DPYD HapB3 July 2026 Interim Reinterpretation Surveillance
- **Original assertion:** A July 2026 interim reinterpretation of `DPYD` HapB3 `c.1129-5923C>G` (`rs75017182`) announced a planned allele activity value of 0.75 while a full guideline update remained in development, and must not be presented as finalized revised dosing guidance (grade E2, clinical status exploratory).
- **Source anchor in matrix:** `https://www.clinpgx.org/guidelineAnnotation/PA166122686`.
- **Design & limitations:** Official interim evidence update rather than a finalized peer-reviewed guideline. Matrix limitations state that a finalized future guideline may supersede the proposed mapping and that mixing draft and finalized versions is unsafe.
- **Verification note:** ClinPGx API inspection of `PA166122686` confirmed a `2026-07-09` history entry titled `CPIC note regarding c.1129-5923C>G (rs75017182G and causal allele associated with “HapB3”) allele function`, corroborating the existence and date of an interim CPIC note. However, the API summary field does not expose the numeric `0.75` value directly, and the full CPIC guideline update remains in progress.
- **Disposition:** `EXPLORATORY_ONLY`. Confirmed as an interim surveillance note rather than finalized clinical guidance; keep strictly internal to revision-tracking logs pending finalized CPIC DPYD publication and specialist sign-off.

### PGX-018 — DPYD c.557A>G and Underrepresented Ancestry Assay Coverage
- **Original assertion:** In underrepresented ancestry cohorts, particularly populations with recent African ancestry, `DPYD` `c.557A>G` (`rs115232898`) and other underrepresented reduced-function variants may be missed by ancestry-imbalanced testing panels, creating residual-risk uncertainty after genotype-negative results (grade O2, observational).
- **Source anchor in matrix:** `https://pmc.ncbi.nlm.nih.gov/articles/PMC11300675/`.
- **Design & limitations:** Systematic review and population genetics/test-coverage synthesis. Matrix limitations note that allele frequencies differ across samples, assay design and linkage disequilibrium govern detection sensitivity, and population labels must never be used to infer individual genotype.
- **Verification note:** NCBI E-utilities mapped `PMC11300675` to `PMID:38886557` (*British Journal of Cancer*, Aug 2024): "DPYD genetic polymorphisms in non-European patients with severe fluoropyrimidine-related toxicity: a systematic review." The PubMed abstract directly confirms a PRISMA review of 32 studies (1998–2022) across 5 non-European groups noting relatively strong evidence for `c.557A>G` in African-ancestry individuals and its omission from standard UK 4-variant screening panels. Full-text quantitative sensitivity tables remain pending.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`. Systematic-review metadata and abstract support the panel-gap finding; public framing must stay scoped to assay sensitivity and equity context without inferring genotype from ancestry.

### PGX-019 — HLA-B*57:01 Prospective Screening and Abacavir Hypersensitivity
- **Original assertion:** Across ancestries with a confirmed genotype, prospective pre-therapy `HLA-B*57:01` screening prevented immunologically confirmed abacavir hypersensitivity in PREDICT-1 (0% screened vs 2.7% unscreened by patch test) and is guideline- and label-supported (grade G1, guideline-supported).
- **Source anchor in matrix:** `PMID:18256392`; `https://pubmed.ncbi.nlm.nih.gov/18256392/`.
- **Design & limitations:** Double-blind prospective randomized screening trial (PREDICT-1) plus professional guidance. Matrix limitations note that not every allele carrier reacts, clinically diagnosed allergy can still occur independently, and testing must specifically resolve `HLA-B*57:01`.
- **Verification note:** PubMed E-utilities resolved `PMID:18256392` to *The New England Journal of Medicine* (Feb 7, 2008): "HLA-B*5701 screening for hypersensitivity to abacavir." The fetched abstract directly corroborates the double-blind RCT (n=1,956 across 19 countries; 84% white, 72% men among abacavir recipients), the 0% vs 2.7% (P<0.001) immunologically confirmed endpoint, 100% NPV, 47.9% PPV, and 3.4% vs 7.8% clinically diagnosed hypersensitivity. Full-text comparison of current CPIC/DPWG/FDA tables remains pending.
- **Disposition:** `CORROBORATED_NARROW`. The primary RCT abstract directly verifies the exact PREDICT-1 screening effect quoted in the matrix, scoped narrowly to allele-specific pre-therapy screening and acknowledging non-deterministic PPV and independent clinical allergy risk.

### PGX-020 — Warfarin Genotype and Dose Variability

- **Original assertion:** CYP2C9 decreased-function alleles, VKORC1 -1639G>A (rs9923231), and optional CYP4F2 p.V433M (rs2108622) affect warfarin dose requirement, with dose prediction improving in some settings while guideline recommendations must coexist with INR monitoring.
- **Source anchor in matrix:** `https://cpicpgx.org/guidelines/; https://pubmed.ncbi.nlm.nih.gov/24251363/`
- **Design & limitations:** Matrix classifies this as CPIC synthesis and randomized studies (`G2`, `guideline-supported`). Key limitations noted include mandatory INR monitoring, outcome trial heterogeneity, limited population transferability, and reduced panel validity in African-ancestry patients if CYP2C9*5, *6, *8, and *11 are omitted.
- **Verification note:** PubMed E-utilities resolved `PMID:24251363` (HTTP 200) to the 2013 NEJM randomized trial "A randomized trial of genotype-guided dosing of warfarin." (`10.1056/NEJMoa1311386`), and `https://cpicpgx.org/guidelines/` returned HTTP 200 (ClinPGx portal). The specific CPIC warfarin guideline publication identifier and full-text allele/phenotype tables remain pending primary verification.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Valid as educational guideline context only when paired with explicit INR monitoring requirements, mixed-trial caveats, and multi-ancestry CYP2C9 allele coverage warnings.

### PGX-021 — CYP3A5 Genotype and Tacrolimus Dosing

- **Original assertion:** CYP3A5 *1 expressors typically exhibit lower dose-adjusted tacrolimus exposure than *3/*6/*7 nonexpressors, and CPIC genotype-guided initiation information exists without a single transferable pooled effect estimate.
- **Source anchor in matrix:** `PMID:25801146; https://pubmed.ncbi.nlm.nih.gov/25801146/`
- **Design & limitations:** Matrix classifies this as CPIC guideline evidence synthesis and source studies (`G1`, `guideline-supported`). Therapeutic drug monitoring remains essential, genotype guidance is not a standalone fixed dose, and testing *6 and *7 alleles is necessary for validity across diverse populations.
- **Verification note:** PubMed E-utilities resolved `PMID:25801146` (HTTP 200) to "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guidelines for CYP3A5 Genotype and Tacrolimus Dosing." (*Clin Pharmacol Ther*, July 2015; DOI `10.1002/cpt.113`; `PMC4481158`). Primary full-text inspection of current CPIC/DPWG/FDA allele and phenotype tables remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Anchored to the confirmed 2015 CPIC tacrolimus guideline, but strictly bounded to initiation context alongside therapeutic drug monitoring and multi-ancestry *3/*6/*7 testing.

### PGX-022 — MT-RNR1 Variants and Aminoglycoside Ototoxicity

- **Original assertion:** Specific mitochondrial MT-RNR1 variants (m.1555A>G, m.1494C>T, m.1095T>C) confer heightened susceptibility to aminoglycoside-induced hearing loss, and the 2022 CPIC guideline evaluates these variants and advises clinical action.
- **Source anchor in matrix:** `https://cpicpgx.org/guidelines/; https://www.clinpgx.org/labelAnnotation/PA166316381`
- **Design & limitations:** Matrix classifies this as CPIC guideline evidence synthesis and source studies (`G1`, `guideline-supported`) with established direction and no single transferable pooled effect estimate. Limitations include mitochondrial heteroplasmy, panel variant coverage, diagnostic urgency, and physician risk-benefit balancing in severe infections.
- **Verification note:** Both matrix URLs returned HTTP 200 (ClinPGx single-page application), and external search corroborated the February 2022 CPIC guideline for MT-RNR1 and aminoglycosides covering m.1555A>G, m.1494C>T, and m.1095T>C. Direct inspection of the primary CPIC 2022 publication text and label annotation table remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Supported within CPIC guideline boundaries, requiring explicit caveats on heteroplasmy, test coverage, and emergency clinical judgment when alternative antibiotics are unavailable.

### PGX-023 — HLA-B*15:02 Regional Carrier Prevalence in Carbamazepine Labeling

- **Original assertion:** US carbamazepine labeling reports HLA-B*15:02 carrier prevalence above 15% in selected Hong Kong, Thai, Malaysian, and Philippine groups, around 10% in Taiwan, around 4% in North China, and lower prevalence in Japan and Korea.
- **Source anchor in matrix:** `https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=50ba2042-fc67-4266-a773-a30f07649a5a`
- **Design & limitations:** Matrix classifies this as a label summary of population HLA frequencies (`O2`, `observational`). Carrier percentages are approximate ranges with substantial sampling uncertainty, denominators and assay methods vary, broad regional labels are not uniform across all East or South Asians, and prevalence is not patient-specific risk.
- **Verification note:** DailyMed `drugInfo.cfm` resolved HTTP 200 (`DailyMed - CARBAMAZEPINE tablet`), whereas the DailyMed SPL v2 JSON endpoint returned HTTP 415. External search corroborated these carbamazepine label prevalence ranges (>15% Hong Kong/Thailand/Malaysia/Philippines, ~10% Taiwan, ~4% North China, <1% Japan/Korea). Primary SPL XML and original population denominators remain pending check.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`. Acceptable strictly as labeled regional frequency context with caveats on sampling heterogeneity and non-equivalence to individual risk.

### PGX-024 — HLA-B*58:01 Ancestry-Group Carriage in Allopurinol Labeling

- **Original assertion:** US allopurinol labeling reports approximate HLA-B*58:01 carrier frequencies of ~8-10% in Han Chinese, ~8% in Thai, ~6% in Korean, ~4% in Black, ~1-2% in Hispanic/Indigenous American, and <1% in European/Japanese populations.
- **Source anchor in matrix:** `https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cdc3f33b-ff2b-4a84-a820-51a497fdf3d9`
- **Design & limitations:** Matrix classifies this as FDA labeling population-frequency summaries (`O2`, `observational`) without comparable confidence intervals. Broad labeled groups omit within-group variation, and carrier frequency is not equivalent to severe cutaneous adverse reaction incidence or ethnicity-based individual safety predictions.
- **Verification note:** DailyMed `drugInfo.cfm` resolved HTTP 200 (`DailyMed - ALLOPURINOL tablet`), while the DailyMed SPL v2 JSON endpoint returned HTTP 415. External search corroborated FDA allopurinol labeling noting higher HLA-B*58:01 prevalence in Han Chinese, Korean, Thai, and African-descent groups and <1% in European/Japanese groups; exact numeric percentages in the SPL text remain pending primary check.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`. Restricted to descriptive population provenance with explicit warnings against substituting broad ancestry labels for individual clinical risk assessment.

### PGX-025 — CYP2C19 *2, *3, and *17 Cross-Population Allele Frequencies

- **Original assertion:** CYP2C19 *2 (~0.28 East Asian vs ~0.15 European) and *3 (~0.07 East Asian vs ~0.002 European) are generally more frequent in East Asian samples, whereas *17 (~0.02 East Asian vs ~0.22 European) is often more prevalent in European samples.
- **Source anchor in matrix:** `https://pmc.ncbi.nlm.nih.gov/articles/PMC12850553/`
- **Design & limitations:** Matrix classifies this as a cross-population allele-frequency synthesis (`O2`, `observational`) giving illustrative source-specific estimates. Samples reflect source-defined geographic cohorts rather than entire continents, sample sets and allele classifications vary, and allele frequency (copies/total copies) does not equal carrier frequency or metabolizer phenotype.
- **Verification note:** PMC E-utilities resolved `PMC12850553` (HTTP 200) to `PMID:41338248` / DOI `10.1002/bcp.70370` ("CYP2C19 genotype testing for clopidogrel: A guideline developed by the UK Centre of Excellence in Regulatory Science and Innovation in Pharmacogenomics (CERSI-PGx).", *Br J Clin Pharmacol*, February 2026). Full-text table transcription and confidence-interval checks remain pending.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`. Anchored to a valid 2026 CERSI-PGx publication, but restricted to contextual population statistics pending full-text table verification.

### PGX-026 — GLP1R rs10305420 and GLP-1 Receptor Agonist Weight Loss

- **Original assertion:** GLP1R rs10305420 (p.Pro7Leu; T effect allele) is associated with modest additional weight loss (~0.76 kg per allele, 95% CI ~0.34-1.27 kg, P=2.9e-10) in 23andMe GLP-1RA users with directional EHR replication in All of Us (ΔBMI%=-0.47, P=0.001), without validated PGx clinical action.
- **Source anchor in matrix:** `DOI:10.1038/s41586-026-10330-z`
- **Design & limitations:** Matrix classifies this as a 2026 retrospective self-report GWAS (`O2`, `observational`; n=27,885 surveyed, n=15,237 main efficacy GWAS, ~78.3% European; All of Us n=4,855). Limitations include self-report and selection bias, underpowered non-European subgroups, non-replication in UK Biobank, small effect size relative to clinical variance, and no prospective decision rule.
- **Verification note:** Crossref API resolved `10.1038/s41586-026-10330-z` (HTTP 200) to "Genetic predictors of GLP1 receptor agonist weight loss and side effects" (*Nature*, published April 8, 2026). Primary full-text verification of reported effect sizes, confidence intervals, and subgroup replication statistics remains pending.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`. Validated publication exists, but self-report design, non-replication in UK Biobank, and small effect size restrict use to experimental genetics context only.

### PGX-027 — GIPR rs1800437 and Tirzepatide Nausea and Vomiting

- **Original assertion:** GIPR rs1800437 (p.Glu354Gln) showed an exploratory association with nausea and vomiting in 2026 survey participants using GLP-1-based treatments, especially tirzepatide, without supporting genotype-based drug selection.
- **Source anchor in matrix:** `DOI:10.1038/s41586-026-10330-z`
- **Design & limitations:** Matrix classifies this as a 2026 genome-wide adverse-effect association study (`E2`, `exploratory`) primarily in European-ancestry survey participants. Limitations include self-reported gastrointestinal symptoms, confounding by dose titration and treatment exposure, uncertain cross-ancestry transferability, and absence of prospective clinical utility data.
- **Verification note:** Crossref API resolved `10.1038/s41586-026-10330-z` (HTTP 200) to "Genetic predictors of GLP1 receptor agonist weight loss and side effects" (*Nature*, April 8, 2026). Full-text inspection of tirzepatide-specific effect estimates and adverse-event definitions remains pending.
- **Disposition:** `EXPLORATORY_ONLY`. Explicitly exploratory survey-based GWAS signal subject to titration confounding; must not be used in risk scores or prescribing guidance.

### PGX-028 — Nonactionability of GLP1R/GIPR Variants for GLP-1RA Drug Selection

- **Original assertion:** Evidence is insufficient that GLP1R, GIPR, or other genetic variants improve prospective drug selection, dosing strategy, weight outcomes, or safety for semaglutide or tirzepatide, and no CPIC prescribing rule exists.
- **Source anchor in matrix:** `DOI:10.1038/s41586-026-10330-z; PMID:36999540`
- **Design & limitations:** Matrix classifies this as GWAS plus systematic review evidence (`U1`, `insufficient`) noting the absence of any prospective stratified clinical utility trial. Broad observational associations do not establish treatment-by-genotype interaction for drug choice and risk algorithmic bias in underrepresented ancestry groups.
- **Verification note:** Crossref resolved `10.1038/s41586-026-10330-z` (*Nature*, April 2026), and PubMed E-utilities resolved `PMID:36999540` (HTTP 200) to "Pharmacogenetic interactions of medications administered for weight loss in adults: a systematic review and meta-analysis." (*Pharmacogenomics*, April 2023; `PMC10152409`). Full-text review of both sources remains pending.
- **Disposition:** `CORROBORATED_NARROW`. The narrow nonactionability conclusion is aligned with the cited 2023 systematic review and the lack of prospective utility trials in the 2026 GWAS.

### PGX-029 — SLC22A1 (OCT1) Variants and Metformin Response

- **Original assertion:** Published pharmacokinetic and response associations between SLC22A1 (OCT1) or other common variants and metformin do not yet constitute broadly agreed actionable prescribing guidance.
- **Source anchor in matrix:** `https://www.clinpgx.org/; https://cpicpgx.org/guidelines/`
- **Design & limitations:** Matrix classifies this as observational pharmacogenomic association literature (`U1`, `insufficient`). Published estimates are heterogeneous and not robustly transferable, with no validated net clinical benefit because glycemic control strongly depends on non-genetic factors, phenotype definitions, adherence, and kidney function.
- **Verification note:** `https://cpicpgx.org/guidelines/` returned HTTP 200 and external search confirmed there is no CPIC clinical guideline for metformin and SLC22A1 (with PharmGKB/ClinPGx annotations remaining low-level). However, the matrix anchor cites only generic portal homepages without a specific PharmGKB/ClinPGx annotation ID or systematic review PMID/DOI for the PK/response synthesis.
- **Disposition:** `SOURCE_GAP`. While the absence of a CPIC metformin guideline is externally corroborated, the matrix lacks a specific primary literature or annotation anchor substantiating the summarized SLC22A1 evidence.

### PGX-030 — PREPARE 12-Gene Panel Implementation Trial for ADR Reduction

- **Original assertion:** The PREPARE 12-gene panel with clinical decision support significantly reduced clinically relevant adverse drug reactions in actionable-variant patients (21.0% vs 27.7%, adjusted OR 0.70, 95% CI 0.54-0.91) and broad recipients (21.5% vs 28.6%, OR 0.70, 0.61-0.79).
- **Source anchor in matrix:** `PMID:36739136; DOI:10.1016/S0140-6736(22)01841-4`
- **Design & limitations:** Matrix grades this `R1` (labeled `observational` in `clinical_status` despite being a pragmatic cluster-randomized crossover implementation trial across European, Mediterranean, and Middle East sites). Multigene panel benefit does not validate every individual gene-drug pair, and results depended on clinician involvement and site infrastructure rather than consumer CDS.
- **Verification note:** PubMed E-utilities (`PMID:36739136`) and Crossref (`10.1016/S0140-6736(22)01841-4`) both resolved HTTP 200 to "A 12-gene pharmacogenetic panel to prevent adverse drug reactions: an open-label, multicentre, controlled, cluster-randomised crossover implementation study." (*The Lancet*, February 4, 2023). Full-text check of subgroup ORs and protocol details remains pending.
- **Disposition:** `CORROBORATED_NARROW`. Valid as narrow clinical-implementation validation for the studied 12-gene hospital/clinician workflow, not as justification for standalone consumer decision support.

### PGX-031 — CYP2D6 Phenotype and Metoprolol Exposure in 2024 CPIC Guidance

- **Original assertion:** CYP2D6 poor metabolizers versus other phenotypes show metoprolol exposure differences addressed in the 2024 CPIC beta-blocker guideline, though genotype is not an independent instruction to change cardiovascular therapy.
- **Source anchor in matrix:** `https://pmc.ncbi.nlm.nih.gov/articles/PMC11502236/`
- **Design & limitations:** Matrix classifies this as CPIC guideline evidence synthesis and source studies (`G2`, `guideline-supported`) with established direction and no single transferable pooled effect estimate. Many clinical outcomes are confounded, findings cannot be extrapolated to all beta-blockers, and clinician monitoring availability must be considered.
- **Verification note:** PMC E-utilities resolved `PMC11502236` (HTTP 200) to `PMID:38951961` / DOI `10.1002/cpt.3351` ("Clinical Pharmacogenetics Implementation Consortium Guideline (CPIC) for CYP2D6, ADRB1, ADRB2, ADRA2C, GRK4, and GRK5 Genotypes and Beta-Blocker Therapy.", *Clin Pharmacol Ther*, October 2024). Primary full-text inspection of metoprolol-specific recommendation levels remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Supported within the scope of the confirmed 2024 CPIC beta-blocker guideline, strictly limited to metoprolol educational context under clinician supervision.

### PGX-032 — NAT2 Acetylator Haplotypes and Hydralazine in 2025 CPIC Guidance

- **Original assertion:** The 2025 CPIC guideline describes genotype-specific therapeutic considerations for hydralazine across NAT2 rapid, intermediate, and slow acetylator haplotypes, with established direction and no single transferable pooled effect estimate.
- **Source anchor in matrix:** `PMID:40974042; DOI:10.1002/cpt.70071`
- **Design & limitations:** Matrix classifies this as CPIC guideline evidence synthesis and source studies (`G2`, `guideline-supported`). As a novel guideline, it requires further assessment of clinical outcome utility and population-specific NAT2 function definitions, and provides no direct patient dosing guidance.
- **Verification note:** PubMed E-utilities (`PMID:40974042`, *Clin Pharmacol Ther* December 2025, `PMC12641075`) and Crossref (`10.1002/cpt.70071`, published online September 19, 2025) both resolved HTTP 200 to "Clinical Pharmacogenetics Implementation Consortium Guideline for NAT2 Genotype and Hydralazine Therapy". Full-text inspection of phenotype tables and recommendation grades remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Anchored to the confirmed 2025 CPIC NAT2-hydralazine guideline, strictly qualified as educational clinician-facing awareness without patient self-dosing guidance.

### PGX-033 — OPRM1 rs1799971 and COMT rs4680 Nonactionability for Opioids

- **Original assertion:** Evidence linking OPRM1 rs1799971 and COMT rs4680 with common opioid outcomes does not warrant routine genotype-driven analgesic decisions under the CPIC opioid guideline.
- **Source anchor in matrix:** `https://pmc.ncbi.nlm.nih.gov/articles/PMC8249478/`
- **Design & limitations:** Matrix classifies this as CPIC guideline evidence synthesis and source studies (`U1`, `insufficient`). Outcome heterogeneity and confounding preclude clinical actionability, and strong clinical effects must not be inferred from commercially marketed pharmacogenetic panel reports.
- **Verification note:** PMC E-utilities resolved `PMC8249478` (HTTP 200) to `PMID:33387367` / DOI `10.1002/cpt.2149` ("Clinical Pharmacogenetics Implementation Consortium Guideline for CYP2D6, OPRM1, and COMT Genotypes and Select Opioid Therapy.", *Clin Pharmacol Ther*, October 2021). Full-text verification of the exact CPIC evidence tables for OPRM1 and COMT remains pending.
- **Disposition:** `QUALIFIED_GUIDELINE_SCOPE`. Directly grounded in the confirmed 2021 CPIC opioid guideline boundary against routine OPRM1/COMT-driven analgesic changes.

### PGX-034 — HLA-B*58:01 and Allopurinol SCAR Meta-Analysis Magnitude

- **Original assertion:** A 2025 systematic meta-analysis of 24 studies (n≈13,719) reported a pooled odds ratio of ~117.6 (95% CI 70.3-196.8) for HLA-B*58:01 and allopurinol-related severe cutaneous adverse reactions, which must not be presented as absolute carrier probability.
- **Source anchor in matrix:** `PMID:40841814; https://pubmed.ncbi.nlm.nih.gov/40841814/`
- **Design & limitations:** Matrix classifies this as a 2025 systematic meta-analysis (`O1`, `observational`). Case-control meta-analyses face population stratification, exposure, and case-ascertainment heterogeneity, and very large relative odds ratios do not translate into personal penetrance or absolute risk.
- **Verification note:** PubMed E-utilities resolved `PMID:40841814` (HTTP 200) to "HLA-B*58:01 genotyping prevalence and the association with allopurinol-induced severe cutaneous adverse reactions: a living systematic review and meta-analysis." (*Sci Rep*, August 21, 2025; DOI `10.1038/s41598-025-16062-w`; `PMC12371011`). Primary full-text inspection of the pooled OR, CI, study count, and ancestry subgroups remains pending.
- **Disposition:** `QUALIFIED_OBSERVATIONAL`. Anchored to a verified 2025 living systematic review, restricted to relative-association context with explicit safeguards against absolute-risk misinterpretation.

### PGX-035 — Time-Versioned SLCO1B1 Star-Allele Function Assignments

- **Original assertion:** SLCO1B1 alleles *9, *31, *39, *41, and *45 underwent functional assignment changes in 2025, demonstrating that star-allele phenotype calls are time-versioned and legacy translations can produce spurious statements.
- **Source anchor in matrix:** `https://www.clinpgx.org/guideline/PA166264281` (linked to `PMID:35152405`, `PMC9035072`, `DOI:10.1002/cpt.2557`).
- **Primary-source verification (2026-12-26):** Live `ClinPGx API` (`api.clinpgx.org/v1/data/guideline/PA166264281`) records a guideline-history update on **`2025-09-25`** (`"Update summary text to include updates to selected SLCO1B1 alleles."`). Live `CPIC API` (`api.cpicpgx.org/v1/allele?genesymbol=eq.SLCO1B1`, 47 allele records) verifies current clinical function for all five cited alleles as **`No function`**: **`*9`** (`ver 398`, `Moderate`, `c.1463G>C` / `p.G488A`, prior `functionalstatus` field = **`Decreased function`**); **`*31`** (`ver 398`, `Moderate`, `c.388A>G` + `c.1463G>C`, prior `functionalstatus` field = **`Decreased function`**); **`*39`** (`ver 391`, `Limited`, `c.388A>G` + `c.757C>T` / `p.R253X` premature stop, prior field `null`); **`*41`** (`ver 391`, `Strong`, `c.481+1G>T` canonical splice site, prior field `null`); and **`*45`** (`ver 391`, `Moderate`, `c.1738C>T` / `p.R580X` premature stop, prior field `null`).
- **Design & limitations:** Official allele-function database versioning check. While `*9` and `*31` explicitly reflect `Decreased function` → `No function` shifts and `PA166264281` documents the `2025-09-25` allele summary update, the live CPIC JSON endpoint does not expose historical per-allele transition timestamps or prior labels for `*39`, `*41`, and `*45`, and PharmVar's API returned HTTP `401`. No treatment selection is authorized from this versioning record.
- **Disposition:** `CORROBORATED_NARROW`. Narrowly corroborates the time-versioned `2025-09-25` update, all five current `No function` assignments, and the `*9`/`*31` reclassifications; retain explicit caveat that exact prior-assignment dates/labels for `*39`, `*41`, and `*45` require archived table snapshots or authenticated PharmVar access.

### PGX-036 — 2026 Correction to CPIC 2025 TPMT/NUDT15 Phenotype Table

- **Original assertion:** A formal correction (online April 28, 2026; print June 2026) updated CPIC 2025 TPMT/NUDT15 Table 1 so that one TPMT no-function plus one decreased-function allele is classified as intermediate metabolizer rather than possible intermediate metabolizer, and removed the retired NUDT15*2 example.
- **Source anchor in matrix:** `PMID:42050374; DOI:10.1002/cpt.70298; https://pmc.ncbi.nlm.nih.gov/articles/PMC13652152/`
- **Design & limitations:** Matrix classifies this as a formal published guideline correction (`G1`, `guideline-supported`) establishing a categorical phenotype mapping rather than an efficacy or risk-effect estimate. Original Table 1 is superseded, TPMT rules cannot be generalized to NUDT15 allele pairs, and both the corrected table and online allele reference require review.
- **Verification note:** PubMed E-utilities (`PMID:42050374`), PMC E-utilities (`PMC13652152`), and Crossref (`10.1002/cpt.70298`) all resolved HTTP 200 to `Correction to "Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for Thiopurine Dosing Based on TPMT and NUDT15 Genotypes: 2025 Update"` (*Clin Pharmacol Ther*, online April 28, 2026; print June 2026). Pre-/post-correction Table 1 full-text comparison remains pending.
- **Disposition:** `CORROBORATED_NARROW`. Bibliographic identity and publication dates of the erratum are corroborated across PubMed, PMC, and Crossref, supporting its narrow use as a version-control alert pending Table 1 full-text verification.
