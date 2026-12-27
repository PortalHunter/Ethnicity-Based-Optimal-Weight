# Laboratory `SOURCE_GAP` Primary-Guideline Appraisal (`#12`)

**Date:** 2026-12-26  
**Parent Issue:** `#12` (Laboratory biomarker context & `LAB-040`)  
**Companion To:** [04_LAB_CLAIM_AUDIT_2026-11-04.md](04_LAB_CLAIM_AUDIT_2026-11-04.md) (frozen controlling register) and [LAB_SOURCE_GAP_FOLLOWUP_2026-11-04.md](LAB_SOURCE_GAP_FOLLOWUP_2026-11-04.md) (frozen candidate-guideline map).  
**Governance Boundary:** Zero edits were made to either frozen document, [04_Laboratory_Evidence_Matrix.md](04_Laboratory_Evidence_Matrix.md), [UNIFIED_CLAIM_INDEX_2026-11-04.csv](../UNIFIED_CLAIM_INDEX_2026-11-04.csv), `preview-assets/core.js`, or any public dataset JSON. **All 7 `LAB-*` claims explicitly retain `SOURCE_GAP` in the frozen register** pending independent licensed-clinician sign-off on any narrowed educational phrasing. **`LAB-040` remains permanently `WITHHELD`.**

## Verification Method & Reference Identifiers Note

Each claim was appraised against primary guideline records fetched via NCBI PubMed E-utilities, PMC open-access XML, and Crossref metadata on 2026-12-26. Where a guideline was published jointly or behind a non-OA XML record, exact verified PubMed/Crossref DOIs and PMIDs are cited below. *(Three bibliographic corrections discovered during primary lookup are recorded transparently: the 2023 AACC/ADA diabetes laboratory guideline resolves to `PMID:37471273` / `PMC10516260` [`Diabetes Care`, `10.2337/dci23-0036`] and `PMID:37473453` / `PMC12376302` [`Clinical Chemistry`, `10.1093/clinchem/hvad080`]; KDIGO 2017 CKD-MBD resolves to `PMID:30675420` / `PMC6340919` [`10.1016/j.kisu.2017.04.001`]; and BSG 2018 abnormal liver blood tests resolves to `PMID:29122851` / `PMC5754852` [`10.1136/gutjnl-2017-314924`].)*

## Summary Disposition Matrix

| Claim ID | Biomarker(s) | Primary Guideline(s) Appraised | Scope Match vs. Original Claim | Frozen Register Status |
|---|---|---|---|---|
| **LAB-007** | Fasting insulin / HOMA-IR | 2023 AACC/ADA Diabetes Lab Guideline (`PMID:37471273` / `37473453`); Endocrine Society 2019 (`PMID:31365087`) | Does not validate routine insulin/HOMA-IR diet matching or universal lack of utility. | `SOURCE_GAP` retained |
| **LAB-019** | Calcium, magnesium, phosphorus | KDIGO 2017 CKD-MBD Update (`PMID:30675420` / `PMC6340919`, Recs 3.1.1–3.1.2, 4.1.1) | CKD G3a–G5D serial monitoring only; no general-population or magnesium algorithm. | `SOURCE_GAP` retained |
| **LAB-022** | Bilirubin, ALP, albumin | ACG 2017 Liver Chemistries (`PMID:27995906`); BSG 2018 Liver Blood Tests (`PMID:29122851` / `PMC5754852`) | Diagnostic pattern evaluation only; extrahepatic confounders preclude app-side diet/etiology calls. | `SOURCE_GAP` retained |
| **LAB-027** | Folate & iron indices | BSH 2014 (`PMID:24942828`, superseded for B12); NICE NG239 (2024); BSG 2021 IDA (`PMID:34497146` / `PMC8515119`) | Overlapping B12/folate/iron scope; inflammation and supersession prevent single-marker rules. | `SOURCE_GAP` retained |
| **LAB-029** | TSH / free T4 | ATA 2014 Hypothyroidism (`PMID:25266247`); AACE/ATA 2012 (`PMID:22954017`) | Outpatient thyroid evaluation/treatment only; zero thyroid-to-weight or ancestry equation. | `SOURCE_GAP` retained |
| **LAB-030** | Uric acid / gout | 2020 ACR Gout Guideline (`PMID:32391934` / `PMC10563586`) | Treatment/ULT guideline for defined gout states; single urate value is not a diagnostic rule. | `SOURCE_GAP` retained |
| **LAB-037** | HbA1c + triglycerides | 2009 Harmonized MetS Statement (`PMID:19805654`); ADA 2026 §2 (`PMID:41358893`) | MetS requires 3 of 5 criteria; two-marker A1c+TG score is unvalidated. | `SOURCE_GAP` retained |
| **LAB-040** | Lab-adjusted ideal-weight equation | None validated across all reviewed guidelines | Permanently excluded from calculator/app math. | **`WITHHELD` (permanent)** |

---

## Detailed Claim-by-Claim Primary-Guideline Appraisals

### LAB-007 — Fasting insulin / HOMA-IR

- **(a) Original Team 4 claim vs. verified primary section:** Original matrix claims *"Single fasting insulin or HOMA-IR should not be used to choose personal diets or weight targets"* (originally citing ADA 2026 §2/§5, which do not address insulin-assay standardization). Verified primary sources:
  - **2023 AACC/ADA Laboratory Analysis Guideline** (Sacks et al., *Diabetes Care* 2023, `DOI:10.2337/dci23-0036`, `PMID:37471273`, `PMC10516260`; co-published *Clinical Chemistry*, `DOI:10.1093/clinchem/hvad080`, `PMID:37473453`, `PMC12376302`; PMC records are metadata-only without OA XML body): addresses insulin, proinsulin, and C-peptide testing, highlighting persistent lack of commercial immunoassay harmonization (proinsulin/analog cross-reactivity and inter-laboratory bias) and noting that routine insulin measurement is not recommended for general diabetes diagnosis or management, though specialized contexts (e.g., hypoglycemia evaluation) exist.
  - **Endocrine Society 2019 Metabolic-Risk Guideline** (`PMID:31365087`, `DOI:10.1210/jc.2019-01338`, PubMed abstract verified): recommends screening with blood pressure, waist circumference, fasting lipid profile, and blood glucose—not routine fasting insulin or HOMA-IR—for primary prevention of ASCVD and T2D.
- **(b) Exact clinical scope mismatch:** Neither source establishes a universal absence of clinical utility across all endocrinology contexts, nor do they evaluate diet-matching trials using fasting insulin/HOMA-IR. Unstandardized commercial assays prevent transferable cross-lab numeric cutoffs.
- **(c) Narrow non-diagnostic educational statement (pending clinician sign-off):** *"Fasting insulin assays are not universally harmonized across laboratories, and major diabetes and metabolic-risk guidelines rely on glucose, HbA1c, lipids, waist circumference, and blood pressure rather than routine insulin or HOMA-IR testing for general care. Specialized insulin testing belongs with a clinician, and no single insulin or HOMA-IR value can select a personal diet or weight target."*
- **(d) Frozen-register disposition:** **`SOURCE_GAP` retained** in `04_LAB_CLAIM_AUDIT_2026-11-04.md` (requires licensed clinical-chemistry/endocrinology sign-off before any public copy upgrade).

### LAB-019 — Calcium, magnesium, and phosphorus

- **(a) Original Team 4 claim vs. verified primary section:** Original matrix claims *"Mineral abnormalities often require calcium/albumin, renal and endocrine context"* (originally citing KDIGO 2024 CKD and Endocrine Society 2024 vitamin D prevention). Verified primary source:
  - **KDIGO 2017 CKD-MBD Guideline Update** (`PMID:30675420`, `PMC6340919`, `DOI:10.1016/j.kisu.2017.04.001`; **full OA XML verified**): **Recommendation 3.1.1** recommends monitoring serum calcium, phosphate, PTH, and ALP beginning in **CKD G3a (1C)** (children G2, 2D); **Recommendation 3.1.2** specifies CKD-stage-dependent monitoring intervals (G3a–G3b every 6–12 mo; G4 every 3–6 mo; G5/G5D every 1–3 mo); **Recommendation 4.1.1** states CKD-MBD treatments *"should be based on serial assessments of phosphate, calcium, and PTH levels, considered together"* (Not Graded). Notably, the guideline text mentions **magnesium** only as a research question (phosphate binder) and a bibliography citation—not as a clinical interpretation algorithm.
- **(b) Exact clinical scope mismatch:** KDIGO 2017 is strictly scoped to **established CKD G3a–G5D** mineral-bone monitoring. It does **not** establish general-population interpretation rules for isolated serum calcium, magnesium, or phosphorus, albumin-correction formulas, or dietary/supplement prescriptions.
- **(c) Narrow non-diagnostic educational statement (pending clinician sign-off):** *"Abnormal calcium or phosphate results are interpreted by clinicians alongside kidney function, repeat trends, and related endocrine markers (such as PTH) rather than as isolated numbers. KDIGO monitoring intervals apply specifically to diagnosed CKD, not healthy adults, and no mineral result authorizes self-directed supplement or diet dosing."*
- **(d) Frozen-register disposition:** **`SOURCE_GAP` retained** in `04_LAB_CLAIM_AUDIT_2026-11-04.md`.

### LAB-022 — Bilirubin, ALP, and albumin

- **(a) Original Team 4 claim vs. verified primary section:** Original matrix claims *"Abnormal liver synthetic/cholestatic markers require diagnosis-oriented assessment, not metabolic dieting"* (originally citing AASLD 2023 NAFLD guidance). Verified primary sources:
  - **ACG 2017 Clinical Guideline on Abnormal Liver Chemistries** (`PMID:27995906`, `DOI:10.1038/ajg.2016.517`, PubMed abstract verified): defines **cholestatic** injury as disproportionate ALP elevation vs AST/ALT, notes elevated conjugated bilirubin implies hepatocellular disease or cholestasis, recommends fractionating elevated total bilirubin into direct and indirect fractions, and directs workup for primary biliary/sclerosing cholangitis once hepatic origin of ALP is established.
  - **BSG 2018 Guidelines on Management of Abnormal Liver Blood Tests** (`PMID:29122851`, `PMC5754852`, `DOI:10.1136/gutjnl-2017-314924`; **full OA XML verified**): **Recommendation 1** (level 2b, grade B) specifies initial evaluation includes bilirubin, albumin, ALT, ALP, GGT, and full blood count; **Recommendation 2** requires clinical-context review before interpretation; body text explicitly confirms **GGT or ALP isoenzymes** distinguish hepatic vs **non-hepatic** ALP origins (e.g., vitamin D deficiency, bone turnover/Paget's disease, childhood growth) and notes bilirubin/albumin/INR/platelets reflect synthetic/function markers that may remain normal until advanced disease.
- **(b) Exact clinical scope mismatch:** Both guidelines describe physician-led diagnostic triage panels—not automated consumer interpretation. Extrahepatic factors affect both ALP (bone/growth) and albumin (inflammation, nutrition, renal loss, hydration), so single flagged values cannot diagnose liver etiology or justify metabolic dieting or supplement protocols.
- **(c) Narrow non-diagnostic educational statement (pending clinician sign-off):** *"Bilirubin, alkaline phosphatase (ALP), and albumin reflect distinct biochemical patterns that clinicians interpret together with history, fractionation, GGT, and follow-up testing because non-liver conditions also alter ALP and albumin. Single abnormal results cannot diagnose liver disease or guide self-directed diet changes."*
- **(d) Frozen-register disposition:** **`SOURCE_GAP` retained** in `04_LAB_CLAIM_AUDIT_2026-11-04.md`.

### LAB-027 — Folate and iron indices

- **(a) Original Team 4 claim vs. verified primary section:** Original matrix claims *"Folate deficiency is one possible macrocytosis mechanism; isolated measurement does not prove dietary cause"* (originally citing NICE NG239 B12 and KDIGO 2026 CKD-anemia). Verified primary sources:
  - **BSH 2014 Cobalamin & Folate Guideline** (`PMID:24942828`, `DOI:10.1111/bjh.12959`, PubMed abstract verified): states serum folate offers diagnostic capability equivalent to red-cell folate as a first-line folate test, and emphasizes clinical picture over any single gold-standard cutoff; **however, BSH marks its 2014 combined guideline superseded for vitamin B12 by NICE NG239 (2024)**.
  - **NICE NG239 (March 2024)** (`nice.org.uk/guidance/ng239`): confirms vitamin B12 deficiency cannot be ruled out by absence of anemia or macrocytosis and flags **folate deficiency** as a confounder when interpreting plasma homocysteine—it does **not** establish a standalone folate-deficiency guideline.
  - **BSG 2021 Iron-Deficiency Anaemia Guideline** (`PMID:34497146`, `PMC8515119`, `DOI:10.1136/gutjnl-2021-325210`; **full OA XML verified**): strongly recommends confirming iron deficiency with iron studies—serum ferritin is the single most useful marker, **supplemented by transferrin saturation (TSAT) when a false-normal ferritin (e.g., inflammation) is suspected** (92% consensus, strong statement)—and explicitly notes MCV/MCH lose sensitivity in chronic disease, thalassemia, or **B12/folate deficiency**.
- **(b) Exact clinical scope mismatch:** Combining folate, B12, and iron indices crosses three distinct guidelines with **partial supersession** (2014 BSH superseded for B12 by 2024 NICE NG239) and disease/inflammation modifiers (acute-phase ferritin, hemoglobinopathies, pregnancy, alcohol, medications). An updated standalone folate-specific guideline appraisal remains missing.
- **(c) Narrow non-diagnostic educational statement (pending clinician sign-off):** *"Macrocytosis and anemia can involve overlapping causes—including vitamin B12, folate, iron status, chronic illness, medications, and inherited red-cell traits—and inflammation can mask low iron stores via false-normal ferritin. A single folate, ferritin, or MCV result cannot prove a dietary cause or authorize supplement dosing."*
- **(d) Frozen-register disposition:** **`SOURCE_GAP` retained** in `04_LAB_CLAIM_AUDIT_2026-11-04.md`.

### LAB-029 — TSH / free T4

- **(a) Original Team 4 claim vs. verified primary section:** Original matrix claims *"Thyroid tests may explain context for weight changes but not define an ancestry-specific ideal weight"* (originally citing ADA 2026 **nutrition** guidance, which is off-topic). Verified primary sources:
  - **AACE/ATA 2012 Adult Hypothyroidism Guideline** (`PMID:22954017`, `DOI:10.1089/thy.2012.0205`, PubMed abstract verified): issues 52 evidence-based recommendations concluding **serum TSH is the single best screening test for primary thyroid dysfunction** in most outpatient settings, while noting pregnancy and subclinical hypothyroidism (`TSH <10 mIU/L`) require individualized evaluation.
  - **ATA 2014 Hypothyroidism Treatment Guideline** (`PMID:25266247`, `DOI:10.1089/thy.2014.0028`, PubMed abstract verified; `PMC4267409` metadata-only in PMC XML): addresses 24 questions on levothyroxine therapy and explicitly frames statements as clinician-judgment support, not a replacement for individualized care or weight-target calculation.
- **(b) Exact clinical scope mismatch:** Replacing the off-topic ADA citation with AACE/ATA 2012 and ATA 2014 resolves the topical mismatch **only for general clinical thyroid evaluation**, not for consumer weight-change attribution, assay-interference algorithms (e.g., biotin, acute illness, central hypothyroidism), or ancestry-adjusted thresholds. Neither guideline contains any thyroid-to-ideal-weight coefficient.
- **(c) Narrow non-diagnostic educational statement (pending clinician sign-off):** *"Clinicians interpret TSH and free T4 together in light of symptoms, pregnancy, medications, assay factors, and illness—not as a standalone diagnostic rule. No validated equation converts a thyroid lab result into a personal or ancestry-specific ideal weight."*
- **(d) Frozen-register disposition:** **`SOURCE_GAP` retained** in `04_LAB_CLAIM_AUDIT_2026-11-04.md`.

### LAB-030 — Uric acid / gout

- **(a) Original Team 4 claim vs. verified primary section:** Original matrix claims *"Isolated asymptomatic hyperuricemia should not trigger gout diagnosis or severe purine restriction"* (originally citing KDIGO 2024 CKD, whose 2D suggestion addresses urate-lowering therapy to delay CKD progression, not gout diagnosis or purine diets). Verified primary source:
  - **2020 ACR Guideline for the Management of Gout** (`PMID:32391934`, `PMC10563586`, `DOI:10.1002/acr.24180`; **full OA XML verified**): explicitly defines **asymptomatic hyperuricemia** as `SU >6.8 mg/dL` *with no prior gout flares or subcutaneous tophi* and **conditionally recommends against initiating pharmacologic urate-lowering therapy (ULT)** in that group (very-low/low certainty evidence). Separately, for **patients with diagnosed gout**, ACR conditionally recommends limiting alcohol (`low`), purines (`low`), and high-fructose corn syrup (`very low`), alongside weight loss when overweight/obese (`very low`).
- **(b) Exact clinical scope mismatch:** ACR 2020 is a **treatment guideline for defined gout and asymptomatic-hyperuricemia pharmacotherapy**, not a diagnostic-exclusion rule for single serum urate values and not a population-wide severe purine-restriction directive. Lifestyle recommendations carry low/very-low certainty and apply only as adjuncts in **diagnosed gout**.
- **(c) Narrow non-diagnostic educational statement (pending clinician sign-off):** *"One elevated serum uric acid result without prior flares or tophi does not diagnose gout. ACR conditionally advises against routine urate-lowering medication for asymptomatic hyperuricemia, and dietary purine/alcohol/fructose advice carries low certainty as an adjunct for diagnosed gout rather than a stand-alone treatment."*
- **(d) Frozen-register disposition:** **`SOURCE_GAP` retained** in `04_LAB_CLAIM_AUDIT_2026-11-04.md`.

### LAB-037 — HbA1c + triglycerides

- **(a) Original Team 4 claim vs. verified primary section:** Original matrix claims *"Co-occurrence may suggest shared cardiometabolic risk but cannot diagnose insulin resistance or metabolic syndrome alone"* (originally citing ADA 2026 §2 and ACC/AHA 2026 dyslipidemia separately). Verified primary sources:
  - **2009 Harmonized Metabolic-Syndrome Joint Interim Statement** (Alberti et al., *Circulation* 2009, `PMID:19805654`, `DOI:10.1161/CIRCULATIONAHA.109.192644`, PubMed abstract verified): defines metabolic syndrome as **any 3 of 5 abnormal components**—raised blood pressure, raised triglycerides, lowered HDL-C, raised fasting glucose, and elevated waist circumference (with no single obligatory component, using regional/national waist cut-points). **HbA1c is not one of the 5 criteria.**
  - **ADA 2026 Standards of Care §2** (`PMID:41358893`, `DOI:10.2337/dc26-S002`; `PMC12690183` metadata-only in PMC XML): governs diabetes/prediabetes diagnosis via HbA1c, fasting plasma glucose, and OGTT—not two-marker metabolic-syndrome or insulin-resistance scoring.
- **(b) Exact clinical scope mismatch:** Neither guideline validates combining **HbA1c + triglycerides** into a composite score, insulin-resistance proxy, metabolic-syndrome diagnosis, or dietary prescription rule.
- **(c) Narrow non-diagnostic educational statement (pending clinician sign-off):** *"Elevated HbA1c and triglycerides each relate to cardiometabolic health, but harmonized metabolic-syndrome criteria require at least three of five measurements (waist circumference, triglycerides, HDL-C, blood pressure, and fasting glucose). HbA1c plus triglycerides alone is not a validated diagnostic score or diet selector."*
- **(d) Frozen-register disposition:** **`SOURCE_GAP` retained** in `04_LAB_CLAIM_AUDIT_2026-11-04.md`.

---

## Explicit Confirmation: `LAB-040` Remains Permanently `WITHHELD`

> **`LAB-040` — Lab-adjusted ideal-weight equation: `WITHHELD` (permanent, unchanged).**  
> None of the primary guidelines appraised across `LAB-007`, `LAB-019`, `LAB-022`, `LAB-027`, `LAB-029`, `LAB-030`, or `LAB-037`—nor the original 42-claim register ([04_LAB_CLAIM_AUDIT_2026-11-04.md](04_LAB_CLAIM_AUDIT_2026-11-04.md)) or candidate-guideline follow-up ([LAB_SOURCE_GAP_FOLLOWUP_2026-11-04.md](LAB_SOURCE_GAP_FOLLOWUP_2026-11-04.md))—derives or validates any equation that modifies a person's ideal body weight or BMI target from laboratory biomarkers. **No calculator, preview, or downstream application output may adjust ideal-weight ranges based on any laboratory value.**

## Release Gate Note

Promoting any of the 7 `LAB-*` items above from `SOURCE_GAP` requires: (1) formal sign-off by a licensed clinician / clinical chemist / registered dietitian on the exact narrowed educational wording, (2) verification of current assay/unit/guideline currency (notably updated folate-specific guidance beyond BSH 2014 and non-OA full-text verification of AACC/ADA 2023 §12), and (3) a separate versioned addendum keeping the historical 2026-11-04 registers unaltered.
