# Structural Biology, Systems Pathways & Clinical Reference (Educational Synthesis)

**License:** [CC BY 4.0](../../LICENSE-CONTENT.md) (original narrative prose only; underlying public databases retain their respective permissive licenses listed in Section 6)  
**Verification Date:** `2026-12-31` (public API & literature verification date; **no individual clinician signoff**)  
**Structured Data Companion:** [`data/structural-clinical-reference.json`](../../data/structural-clinical-reference.json)  
**Interactive Reference Page:** [`reference/index.html`](../../reference/index.html)  
**Target Scope:** `28` core targets (`27` protein-coding genes + mitochondrial 12S rRNA `MT-RNR1`) and `5` explicit non-actionable negative-control groups.

> **Educational & Clinical-Safety Boundary**
> - **Educational Research Synthesis Only:** Compiled strictly to support informed discussion with a licensed physician, clinical pharmacist, or certified genetic counselor.
> - **Zero Diagnoses & Zero Prescribing Directives:** Nothing in this brief constitutes a medical diagnosis, risk score, or recommendation to start, stop, or alter any medication, dosage, diet, or supplement. Clinical actions require accredited clinical-grade testing (such as CLIA/CAP-certified laboratories) and clinician judgment grounded in medical history and phenotype labs.
> - **Zero Personal Genotypes / Zero PII:** Only generic public identifiers (HGNC gene symbols, UniProt Swiss-Prot accessions, dbSNP rsIDs, PDB/AlphaFold/Reactome IDs, PMIDs, NCT IDs, and openFDA `set_id` values) appear here.
> - **Scope Reconciliation (`CYP3A5` & `NAT2`):** `CYP3A5` (`PGX-021`) and `NAT2` (`PGX-032`) remain tracked in the repository's pharmacogenetics evidence matrix outside this 28-target structural deep-dive scope.

---

## 1. Evidence-Tiered Core Targets (`27` Protein-Coding + `MT-RNR1`)

### Tier 1 — High-Evidence Clinical, Hereditary & Pharmacogenomic Markers

- **Transporters & Statins (`SLCO1B1`, `ABCG2`):** CPIC 2022 statin guideline (`PMID:35152405`). `SLCO1B1` (`Q9Y6L6`, `rs4149056`, `*5`/`*15`, plus 2025 reclassified `*9`/`*31`/`*39`/`*45`) governs hepatic statin uptake (SEARCH GWAS OR 4.5/allele, 16.9 CC vs TT; `PMID:18650507`). `ABCG2` (`Q9UNQ0`, `rs2231142`, `p.Gln141Lys`) drives rosuvastatin exposure (+144% AUC in AA vs CC; `PMID:19474787`). Combinatorial `SLCO1B1`+`ABCG2` evidence: `PMID:35942816`, `37490620`; `NCT02871934`, `NCT03093818`.
- **Fluoropyrimidines (`DPYD`, `Q12882`):** `*13` (`rs55886062`, `p.Ile560Ser`), `rs67376798` (`p.Asp949Val`), `*2A` (`rs3918290`), equity-critical `rs115232898` (`c.557A>G`, `p.Tyr186Cys`), and HapB3 (`rs75017182`). CPIC guideline (`PMID:29152729`), prospective Dutch trials (`PMID:30348537`, `NCT02324452`; `PMID:26573078`; `NCT04194957`). Note HapB3 residual toxicity nuance (RR 1.69 vs historical 1.72).
- **Thiopurines (`TPMT`, `NUDT15` `Q9NV35`):** CPIC 2025 update (`PMID:41618934`) & 2026 correction (`PMID:42050374`); `NUDT15 *3` (`rs116855232`, `p.Arg139Cys`). Dual intermediate metabolizers require steep mercaptopurine reductions (`25.7 mg/m²/d`, `P<0.001`; `PMID:38230823`).
- **Warfarin (`CYP2C9`, `VKORC1`):** CPIC 2017 guideline (`PMID:28198005`); GIFT Phase 3 RCT (`NCT01006733`); meta-analyses (`PMID:33080066`, `31673144`, `33811620`). Genotype never replaces INR monitoring.
- **Antiplatelets, SSRIs, Opioids & Atomoxetine (`CYP2C19`, `CYP2D6`):** CPIC clopidogrel (`PMID:35034351`; POPular Genetics `PMID:31479209`/`NCT01761786`; TAILOR-PCI `PMID:32840598`/`NCT01742117`), SRI (`PMID:37032427`), opioid (`PMID:33387367`), atomoxetine (`PMID:30801677`), and PREPARE trial (`PMID:36739136`/`NCT03093818`; `NCT06322238`).
- **Hypersensitivity & Ototoxicity (`HLA-B`, `MT-RNR1`):** `HLA-B*15:02` (carbamazepine, `PMID:29392710`; `HLA-A*31:01` context marker), `HLA-B*58:01` (allopurinol, `PMID:26094938`), `HLA-B*57:01` (abacavir, `PMID:24561393`). `MT-RNR1` (`m.1555A>G`, `m.1494C>T`, `m.1095T>C`) aminoglycoside ototoxicity (`PMID:34032273`; non-coding mitochondrial 12S rRNA, excluded from protein databases).
- **Redox & HbA1c Interference (`G6PD`):** CPIC 2023 expanded guideline (`PMID:36049896`); `rs1050828` falsely lowers HbA1c (~0.81%-units M / 0.68%-units F) independent of glycemia (`PMID:28898252`, `38918629`, `39710070`).
- **Hereditary Conditions (`HFE`, `LDLR`/`APOB`/`PCSK9`, `GCK`/`HNF1A`/`HNF4A`/`HNF1B`, `PAH`/`ALDOB`/`ACADM`):**
  - `HFE` (`Q30201`, `C282Y` `rs1800562`): incomplete penetrance (`28.4%` M / `1.2%` F iron overload, `PMID:18199861`; UK Biobank `PMID:30651232`, `33231665`). Ferritin/TSAT guide care.
  - FH (`LDLR`, `APOB`, `PCSK9`): lifelong LDL-C risk (`PMID:32439005`, `32468833`, `27050191`; `NCT03397121`, `NCT03814187`).
  - MODY (`GCK`, `HNF1A`, `HNF4A`, `HNF1B`): `GCK`-MODY2 low microvascular risk (`PMID:24430320`) vs `HNF1A`-MODY3 sulfonylurea response (`PMID:14575972`; `NCT04021199`).
  - Inborn errors (`PAH`, `ALDOB`, `ACADM`): biallelic pathogenic conditions requiring hard metabolic specialist referral (`PMID:24385074`, `34524712`, `32426234`, `41239521`, `31836396`).

### Tier 2 — Moderate Evidence, Replicated Modifiers & Watchlist Markers

- **`GLP1R` (`P43220`, `rs10305420`) & `GIPR` (`P48546`, `rs1800437`) Reconciliation:** A 2026 *Nature* GWAS (`n=27,885`, `PMID:41951734`) strengthened observational signals for GLP-1RA weight loss (`-0.76 kg/allele`, `P=2.9e-10`) and nausea/vomiting (with `GIPR` specific to tirzepatide). However, there are **zero replicated prospective randomized PGx trials**, **zero CPIC or FDA prescribing guidance**, and `GLP1R p.Pro7Leu` sits in the **cleaved N-terminal signal peptide (`1–23`)** absent from the mature `6X18` fold. Both remain **Research Watchlist Only**.
- **`CYP4F2` (`P78329`, `rs2108622`):** Optional CPIC warfarin dose modifier; **0 FDA warfarin label matches**.
- **`LCT` (with `MCM6` context):** Symptom-guided lactose malabsorption (`PMID:31427404`, `28421381`) plus replicated dairy-dependent *Bifidobacterium* GWAS signal (`PMID:33462485`, `35115689`).
- **`APOL1` (`O14791`, `G1`/`G2`):** Strong recessive CKD association (`PMID:20647424`, `24206458`) and Phase 2a inaxaplin signal (`PMID:36920755`, `NCT04340362`), paired with **KDIGO 2025 consensus against routine asymptomatic population screening** (`PMID:40582702`).

### Tier 3 — Explicit Non-Actionable Negative Controls (`Do NOT Act On`)

| ID | Gene(s) & Variant(s) | Verdict | Key Verification |
|---|---|---|---|
| `NAC-01` | `FTO` (`rs9939609`) | `REPLICATED_OUT` | 8-RCT IPD meta-analysis (`N=9,563`, `PMID:27650503`) showed zero diet/exercise/drug interaction. |
| `NAC-02` | `APOA2` (`rs5082`) | `EXPLORATORY_UNVALIDATED` | Observational cohorts only (`PMID:19901143`, `20975728`, `29901700`; `NCT03452787`); zero preregistered dietary RCTs. |
| `NAC-03` | `OPRM1` (`rs1799971`), `COMT` (`rs4680`) | `NON_ACTIONABLE` | CPIC 2021 opioid guideline (`PMID:33387367`); `0` FDA opioid PGx labels. |
| `NAC-04` | `SLC6A4` (`5-HTTLPR`), `HTR2A` | `NON_ACTIONABLE` | CPIC 2023 SRI guideline (`PMID:37032427`); `0` FDA labels for either gene. |
| `NAC-05` | `SLC22A1` (`R61C`, `420del`, `rs622342`, `rs628031`) | `NON_ACTIONABLE` | GoDARTS (`N=3,450`, `PMID:19336679`) null on HbA1c drop (`P=0.47`/`0.92`). |

Mechanistic-only hypotheses (`NFE2L2` co-regulation of `G6PD`+`ABCG2` via `R-HSA-9759194`, and `HNF4A`/`CYP`/`GLP1R` circadian axes) are non-actionable.

---

## 2. Verbatim openFDA `/drug/label.json` Registry Summary (`20` Labels)

All 20 labels are stored individually with exact `set_id`, `effective_time`, and deterministic `https://api.fda.gov/drug/label.json?search=set_id:<uuid>` URLs in [`data/structural-clinical-reference.json`](../../data/structural-clinical-reference.json):
- `SLCO1B1`: `SIMVASTATIN` (`00896fff-081d-4553-be8c-1999a8a73dda`, `20260226` — cites `OATP1B1`, 0 literal `SLCO1B1` matches) & `ROSUVASTATIN CALCIUM` (`02797697-300a-43db-92cf-9b78f08626be`, `20261117` — cites `SLCO1B1 521T>C` & `BCRP`).
- `DPYD` (Boxed Warning): `FLUOROURACIL` (`1daf714b-704c-4bcc-b6e0-6f0eb2bfe66b`, `20261023`), `CAPECITABINE` (`06a88b03-6c06-4dae-b3bc-1e8dd81c9067`, `20260617`).
- `TPMT`/`NUDT15`: `AZATHIOPRINE` (`040d010a-b1b2-4db7-905d-8aa7f1bab0cd`, `20250519`), `MERCAPTOPURINE` (`0a366cf3-91f0-4aa4-8f34-a7a27cad8f15`, `20260722`).
- `CYP2C9`/`VKORC1`: `WARFARIN SODIUM` (`19a69a72-ac5d-45d5-a94d-a5aaecbe4730`, `20261028`; **0** `CYP4F2` matches).
- `CYP2C19`: `CLOPIDOGREL BISULFATE` (Boxed Warning, `03bec9ad-cd22-44d3-9b82-2796157de1d1`, `20261105`), `ESCITALOPRAM` (`09894a38-4e3a-475d-96cd-c6c8ed87869a`, `20261208`), `CITALOPRAM HYDROBROMIDE` (`0109f365-bebd-4810-a56f-4451e10245db`, `20260904`).
- `CYP2D6`: `CODEINE SULFATE` (Boxed Warning, `62a8b12a-e078-daa1-e063-6294a90a3a28`, `20261215`), `TRAMADOL HYDROCHLORIDE` (Boxed Warning, `007bf37f-0e46-426a-ac8c-be63d4b7414c`, `20261216`), `ATOMOXETINE` (`0ab8d905-e890-4e91-a730-3e5d12f5c23f`, `20260929`).
- `HLA-B`: `CARBAMAZEPINE` (Boxed Warning, `0ccee1ed-3d7c-452b-9519-c1ddb92893df`, `20261216`), `ALLOPURINOL` (`00b27899-e68f-e9d9-e063-6394a90a88cb`, `20260603`), `ABACAVIR` (Boxed Warning & Contraindication, `01e46f58-8bda-4ff3-ab21-57d5b540d440`, `20240801`).
- `MT-RNR1` (Boxed Warning): `GENTAMICIN` (`1c5514c2-40ef-4817-8f43-edb3ea3c34b5`, `20260921`), `AMIKACIN SULFATE` (`0b56f6df-a05d-4520-8bf0-d7cefe20f6ad`, `20240408`).
- `G6PD`: `RASBURICASE` (Boxed Warning & Contraindication, `0ae10bc4-6b65-402f-9db5-2d7753054922`, `20260730`), `PRIMAQUINE PHOSPHATE` (Contraindication, `0c8c2bc6-428b-40b6-8114-6df80290878d`, `20260225`).

---

## 3. Ranked Top 6 3D Structure Viewer Shortlist & `APOL1` Disorder Warning

1. **`NUDT15` (`Q9NV35`, PDB [`5LPG`](https://www.rcsb.org/structure/5LPG), pair `7B65`)** — X-ray `1.70 Å` (`CC0-1.0`).
2. **`SLCO1B1` (`Q9Y6L6`, PDB [`9CY3`](https://www.rcsb.org/structure/9CY3), pair `8K6L`)** — Cryo-EM `3.20 Å` (`CC0-1.0`).
3. **`HFE` (`Q30201`, PDB [`1DE4`](https://www.rcsb.org/structure/1DE4), pair `1A6Z`)** — X-ray `2.80 Å` (`CC0-1.0`).
4. **`ABCG2` (`Q9UNQ0`, PDB [`6HBU`](https://www.rcsb.org/structure/6HBU), pair `8QCM`)** — Cryo-EM `3.09 Å` (`CC0-1.0`).
5. **`DPYD` (`Q12882`, AlphaFold DB v6 [`AF-Q12882-F1`](https://alphafold.ebi.ac.uk/entry/Q12882))** — `0` human PDBs; global mean `pLDDT 96.12` (`CC-BY-4.0`).
6. **`COMT` (`P21964`, PDB [`3BWY`](https://www.rcsb.org/structure/3BWY), pair `6I3C`)** — X-ray `1.30 Å` (`CC0-1.0`); epistemic benchmark demonstrating real biophysical destabilization does not establish opioid prescribing utility.

> **APOL1 Structural Confidence & Disorder Warning (`O14791`, `AF-O14791-F1` v6):** Global mean `pLDDT = 51.91`, `56.3%` residues `<50`, only `2.0%` `>90`, PAE mean error `23.45 Å`, and only `6.4%` pairs `<5 Å`. All `G1`/`G2` renal-risk sites lie outside the 5 human PDB N-terminal fragments (`61–172`) and outside the single rigid AlphaFold domain (`57–127`). Do **NOT** use the full-length AlphaFold APOL1 coordinate file for docking, Foldseek, or quantitative stability modeling.

---

## 4. Converging Pathway Systems (`Reactome v99` & `STRING` Core PPI)

- **Reactome v99 (`CC0-1.0`):** `27/27` protein-coding genes mapped (`MT-RNR1` excluded as non-coding rRNA); `185` matched pathways; `62` significant at `FDR <= 0.05` (token `MjAyNjEyMzAyMjQyMDNfMTQyMjA%3D`). Key enriched domains: Beta-cell/MODY/incretin (`R-HSA-186712`), Drug ADME (`R-HSA-9748784`), LDL clearance (`R-HSA-8964038`), `KEAP1-NFE2L2` redox/efflux (`R-HSA-9755511`), Iron uptake (`R-HSA-917937`), Nephron development (`R-HSA-9831926`).
- **STRING Core PPI Taxon `9606` (`CC-BY-4.0`):** `27/27` proteins mapped; `86` observed edges vs `6` expected (`avg_node_degree = 6.37`, `clustering_coefficient = 0.648`, `38` high-confidence functional edges, `10` physical-subnetwork edges). Five physical clusters include lipoprotein receptor, CYP450 ER, MODY `HNF1A–HNF1B`, `HLA-B–HFE`, and `GLP1R–GIPR`. *Caveat:* medium-confidence `HLA-B` edges reflect literature co-citation (textmining), not physical binding.

---

## 5. FAERS Non-Incidence Disclaimer & 13 Compounding Interactions

All 13 compounding interactions (`1.1`, `1.2a`, `1.2b`, `1.3`, `2.1`, `2.2`, `2.3`, `3.1a`, `3.1b`, `3.1c`, `3.2`, `3.3`, `3.4`) and all 4 flagship openFDA FAERS profiles (`CLOPIDOGREL`, `WARFARIN`, `CARBAMAZEPINE`, `ABACAVIR`) appear in structured form in [`data/structural-clinical-reference.json`](../../data/structural-clinical-reference.json) and [`reference/index.html`](../../reference/index.html).

> **FAERS Non-Incidence Disclaimer:** Spontaneous adverse-event counts from openFDA `/drug/event.json` are unadjusted voluntary reports — **NOT** incidence rates, prevalence estimates, relative risks, or established causality. They cannot be used to compare drug safety.

---

## 6. Permissive Source Attributions & Explicit Exclusions

### Included Permissive Sources
- **AlphaFold Protein Structure Database v6** (`CC-BY-4.0`): https://alphafold.ebi.ac.uk/
- **RCSB Protein Data Bank / wwPDB** (`CC0-1.0`): https://www.rcsb.org/pages/usage-policy
- **UniProtKB Swiss-Prot** (`CC-BY-4.0`): https://www.uniprot.org/help/license
- **InterPro & Pfam (EMBL-EBI)** (`CC0-1.0`): https://www.ebi.ac.uk/interpro/
- **Reactome Pathway Database v99** (`CC0-1.0` structured data): https://reactome.org/license
- **STRING core PPI (Taxon 9606)** (`CC-BY-4.0`): https://string-db.org/cgi/access
- **openFDA (`/drug/label.json` & `/drug/event.json`)** (`CC0-1.0`, US Public Domain): https://open.fda.gov/license
- **CPIC Guidelines** (Public Domain / `CC0-1.0`-compatible): https://cpicpgx.org/
- **NCBI PubMed & ClinicalTrials.gov** (`US-PD-METADATA` identifiers only; no copyrighted abstracts/full text): https://pubmed.ncbi.nlm.nih.gov/disclaimer/

### Excluded or Link-Out-Only Sources
- **Human Protein Atlas (HPA)** (`CC-BY-SA-4.0`) — **EXCLUDED** due to ShareAlike copyleft incompatibility; zero HPA dataset values included.
- **KEGG Pathways (third-party enrichment)** (`Proprietary / Academic-restricted`) — **EXCLUDED** due to third-party redistribution restrictions; zero KEGG pathway IDs or tables included.
- **ClinPGx / PharmGKB bulk data & images** (`CC-BY-SA-4.0`) — **LINK_OUT_ONLY** via outbound hyperlinks to https://www.clinpgx.org/; zero embedded text, tables, or images.
- **AlphaFold Kinome / AlphaFold 3 model weights** (`CC-BY-NC-4.0 / Restricted`) — **EXCLUDED**.
