# Atlas Specialty, Wording, Primary-Source & Exception Audit (`#155`)

**Date:** 2026-12-26  
**Parent Issue:** `#155` (keeping **open** pending human, specialist, legal, and primary-source follow-up)  
**Scope:** Read-only audit of all **16 remaining** consolidated specialty, wording, primary-source, organizational-identity, and disputed-authority items (`#127`, `#128`, `#129`, `#132`, `#133`, `#134`, `#135`, `#139`, `#140`, `#142`, `#143`, `#144`, `#145`, `#146`, `#148`, `#149`) against live `main` (`data/atlas-lineage.json`: `328` `APPROVED_SCOPED` entries; `data/country-guidelines.json`: `275` `APPROVED_SCOPED` comparisons across `137` jurisdictions; `atlas/data.js`: `685` institutions across `248` UN M49 areas including `+11` Wave 11 external orgs; `atlas/globe-data.js`: `616` nodes / `850` edges).  
**Previously reconciled under `#155` (uninhabited territory scope exceptions):** `#130` (`HM`), `#131` (`BV`), `#136` (`TF`), `#137` (`GS`), `#138` (`AQ`).  
**Governance boundary:** Zero edits were made to `data/atlas-lineage.json`, `data/country-guidelines.json`, or `data/folklore-clusters.json`. No item is clinically approved by this audit; all clinical appraisals remain gated under `#27`.

---

## 1. Executive Summary Matrix (16 Remaining `#155` Items)

| Item | Country / M49 | Condition / Topic | Category | `data/atlas-lineage.json` | `atlas/data.js` Status | Disposition |
| --- | --- | --- | --- | --- | --- | --- |
| `#127` | `GU` (`316`) | Gout feasibility study (`B-GU-UOG`) | Community data-governance | Absent (`DEC-000159` is hypertension) | Absent (`coverage` = `0 / limited`, parity reconciled) | Open — Indigenous/community governance review |
| `#128` | `IE` (`372`) | Hemochromatosis (`B-IE-IHA`) | Genetics wording & denominators | Absent (`DEC-000169` is Connolly Hosp.) | **Present** (`S2` link on `B:B-IE-IHA`; `haemochromatosis.ie` absent from CG/AL; `DEC-000861` covers distinct IE guideline in CG) | Open — genetics/hepatology review |
| `#129` | `AF` (`004`) | Herat diabetes survey (`PMC13134255`) | Sample flow & thresholds | Absent (`DEC-000078` is MoPH WHO) | Absent (`coverage` = `0 / limited`, parity reconciled) | Open — epidemiology/statistics review |
| `#132` | `GA` (`266`) | Gabon HH abstract (`Yaounde2004,p124`) | Primary-source retrieval (`D3`) | Absent (`DEC-000145` is WHO HEARTS) | Absent (`coverage` = `0 / limited`) | Open — primary-source retrieval |
| `#133` | `HU` (`348`) | Hungarian HH (`B-HU-HBE`) | Ancestry exclusions & nomenclature | Absent (`DEC-000167` is diabetes) | **Present** (`S2` link on `B:B-HU-HBE`) | Open — genetics/hepatology review |
| `#134` | `CA` (`124`) | Canadian HH (`B-CA-CHS`) | Dated genetics & exclusions | Absent (`CA-BC` used instead) | **Present** (`S2` link on `B:B-CA-CHS`) | Open — hematology/genetics review |
| `#135` | `KG`/`RU` (`417`/`643`) | Russian HH textbook hosted in KG | External host & dated genetics | Absent | Absent (`coverage` = `0 / limited`, parity reconciled) | Open — specialist & rights review |
| `#139` | `MT` (`470`) | Malta 2012 HH abstract (`P13.03`) | Abstract denominators & genotype | Absent (`DEC-000215` is diabetes) | Absent (`coverage` = `0 / limited`, parity reconciled; Wave 10 `DEC-000872` in CG is celiac) | Open — genetics/clinical review |
| `#140` | `KN`/`BB` (`659`/`052`) | *EC Paediatrics* HH review | Units, `TRF2` & screening claims | Absent | **Present** (`S2` on `B-KN-MUA`/`B-BB-UWIFMS` + research edge) | Open — hematology/genetics review |
| `#142` | `BM` (`060`) | Bermuda coeliac support group | First-party identity (`D3`) | Absent (`DEC-000100` is hypertension) | Absent (`coverage` = `0 / limited`) | Open — maintainer/identity follow-up |
| `#143` | `PK` (`586`) | Pakistani Celiac Society (`celiac.com.pk`) | Contact-template & domicile conflict | Absent (`DEC-000236` is diabetes) | Absent (`coverage` = `0 / historical`; Wave 10 `DEC-000906` in CG is gout) | Open — identity & GI wording review |
| `#144` | `PA` (`591`) | FUCEPA celiac (`celiacospanama.org`) | Prevalence projection & wording | Absent (`DEC-000232` is hypertension) | Absent (`coverage` = `0 / limited`, parity reconciled; Wave 10 `DEC-000851`/`DEC-000852` in CG are HTN/diabetes) | Open — gastroenterology review |
| `#145` | `AR` (`032`) | 2025 HTN consensus (`COMPLETO-E-41.pdf`) | Gout estimates & co-authorship | Absent (`DEC-000084` MoH/PAHO; Wave 10 `DEC-000942`/`DEC-000968` are celiac/dyslipidemia) | **Present** (`S1` on `B:B-AR-SAHA`, `B:B-AR-SAC`, `B:B-AR-FAC`; attribution reconciled) | Open — clinical review |
| `#146` | `BY`/`KZ` (`112`/`398`) | 2021 *LCT* expression (`PMID:33920682`) | Cohort scope & genetics | Absent | **Present** (`S1` on `B-BY-GRSMU`/`B-KZ-WKMOMU`) | Open — full-text & genetics review |
| `#148` | 16 M49 areas | Evidence-limited local org identities | Local org eligibility gaps | Scoped gap/gov records only | All 16 have `0` `B:` orgs (`bounded`) | Open — primary charters/registries |
| `#149` | 22 M49 areas | Disputed authorities & legal instruments | Sovereignty & statutory gaps | All 22 carry qualified/gap scope | Qualified/delegated/unresolved preserved (`7/22` in CG) | Open — statutory/legal instruments |

### Cross-Cutting Technical Observations (Non-Clinical QA)
1. **Six items appear live in `atlas/data.js` strictly as `S1`/`S2` organization/source links** (`#128`, `#133`, `#134`, `#140`, `#145`, `#146`) and are properly excluded from `data/atlas-lineage.json` and `data/country-guidelines.json` clinical/guideline release bundles.
2. **Co-authorship attribution reconciled (`#145`, 2026-12-26):** Added `B:B-AR-SAC` (`https://www.sac.org.ar/`) and `B:B-AR-FAC` (`https://fac.org.ar/`) to `atlas/data.js` (`672` → `674` institutions, exact 9-key schema) linking `COMPLETO-E-41.pdf` (`hypertension`, `evidence: "S1"`), and updated `B:B-AR-SAHA`'s `places[0].role` to reflect joint SAC/FAC/SAHA co-issuance. Clinical/specialist appraisal of consensus content remains open under `#155` and `#27`.
3. **Coverage-count parity reconciled (`1,736` cells, 2026-12-26):** Reconciled all **133** `coverage[m49][condition]` mismatches across the `248 × 7 = 1,736` cells in `atlas/data.js` (`94` orphan `qualified` → `count: 0, status: "limited"`, `25` `qualified` count updates including `032` hypertension `1` → `4`, `6` `bounded` → `qualified`, `8` `historical` → `qualified`), permanently guarded by a structural test in `tests/atlas-preview.test.mjs`. Specifically, `coverage["316"].gout` (`GU`, `#127`), `coverage["004"].diabetes` (`AF`, `#129`), `coverage["417"].hemochromatosis` (`KG`, `#135`), `coverage["470"].hemochromatosis` (`MT`, `#139`), and `coverage["591"].celiac` (`PA`, `#144`) now report `{"count": 0, "status": "limited"}`, while all 16 `#148` M49 areas remain `{"count": 0, "status": "bounded"}`.

---

## 2. Detailed Item-by-Item Audits

### #127 — Verify community data-governance limits for Guam gout feasibility study (`[ATLAS Team B B-GU-UOG]`)

- **Category**: Data-governance & Indigenous/community-research review
- **Live Repo Status**:
  - `data/atlas-lineage.json`: **Absent** for University of Guam (`B-GU-UOG`), Guam gout records, or `https://link.springer.com/article/10.1186/s12889-025-21643-5`. The only `country_iso: "GU"` record is `DEC-000159` (`Guam Department of Public Health and Social Services (DPHSS) - Hypertension Prevention and Control Project`, `condition: "hypertension"`, `lineage_type: "borrowed_who_us_eu"`).
  - `atlas/data.js`: Area `316` (`Guam`, `iso: "GU"`, `iso3: "GUM"`) is present. As of 2026-12-26 parity reconciliation, `coverage["316"].gout` is set to `{"count": 0, "status": "limited"}` (previously `{"count": 1, "status": "qualified"}` before orphan-count reconciliation), matching the two institutions mapped to `316` (`A:gov-316-001` DPHSS and `B:B-GU-GDA` Guam Diabetes Association), which have empty `conditions` objects. No `B-GU-UOG` institution entry or `s12889-025-21643-5` URL is present.
  - `data/country-guidelines.json`: No `country_iso: "GU"` records.
- **Primary-Source & Issue Check Summary**:
  - Primary URL: `https://link.springer.com/article/10.1186/s12889-025-21643-5` (2025 feasibility paper; M49 `316`; University of Guam academic researchers; condition: gout; S1 research lead).
  - Issue details: The paper describes 359 participants, UOG and University of Otago research roles, and self-reported IRB approvals (`UOG21–91/21–84`; `OtagoH19/003`), with methods indicating genetic data held on Otago servers and evolving agreements.
  - Governance & methodological gaps: Published IRB statements do not provide independent confirmation of community control, secondary reuse permission, or population-wide representativeness. Selected-sample and self-reported physician-diagnosed gout definitions must be preserved, and ethnicity, variants, or residence must not be converted into individual risk.
- **Current Disposition**: `OPEN — specialist and community-governance review required` (consolidated into `#155`; clinical appraisal tracked separately under `#27`; pending human/specialist review, unverified primary governance instruments)
- **Required Human / Specialist Follow-Up**:
  - [ ] Conduct qualified Indigenous/community-governance review to verify what the study's actual consent and data-governance instruments permit for secondary citation, derived group summaries, and any proposed future data reuse.
  - [ ] Distinguish article citation from access to individual or genomic data; ensure no individual or genomic data are acquired or imported for the atlas.
  - [ ] Preserve the selected-sample and self-reported physician-diagnosed gout definitions without converting ethnicity, variants, or residence into individual risk.
  - [ ] Record exact public original instruments, dates, relevant sections, and remaining unavailable evidence (no custodian contact without separate authorization).
  - [ ] Document supported permitted scope or retain a named unresolved/withheld-use limitation as close criteria.

### #128 — Verify HFE variant, penetrance and Irish-frequency wording in education page (`[ATLAS Team B B-IE-IHA]`)

- **Category**: Genetics wording, variant/penetrance accuracy & denominator verification
- **Live Repo Status**:
  - `atlas/data.js`: **Present** in `institutions` as `id: "B:B-IE-IHA"` (`Irish Haemochromatosis Association C.L.G.`, `type: "biomedical_research_org"`, `status: "identity"`, `places: [{"code": "372", ...}]`, `source: "https://haemochromatosis.ie/about-us"`, `checked: "2026-11-05"`), with `conditions.hemochromatosis` linking directly to `{"source": "https://haemochromatosis.ie/what-is-haemochromatosis", "evidence": "S2"}`. Area `372` (`Ireland`, `iso: "IE"`, `iso3: "IRL"`) lists `coverage["372"].hemochromatosis` as `{"count": 1, "status": "qualified"}`.
  - `data/atlas-lineage.json`: `B-IE-IHA` and `haemochromatosis.ie` are **absent**. The only `country_iso: "IE"` record is `DEC-000169` (`Academic Department of Endocrinology and Diabetes, Connolly Hospital Blanchardstown`, `condition: "hemochromatosis"`, `https://pmc.ncbi.nlm.nih.gov/articles/PMC11256261/`, `guideline_year: 2023`), alongside EU-scoped `SEED-ATLAS-012` (EASL 2022).
  - `data/country-guidelines.json`: `haemochromatosis.ie` and `B-IE-IHA` remain **absent**. Wave 10 added distinct `country_iso: "IE"` record `DEC-000861` (*The landscape of hereditary haemochromatosis risk and diagnosis across the British Isles and Ireland*, 2026 *Nature Communications*, `https://pmc.ncbi.nlm.nih.gov/articles/PMC12868708/`). Note: Wave 11 also added `B:B-IE-CSI` (Coeliac Society of Ireland, `celiac`/`lactose` `S2`), unrelated to `#128` hemochromatosis.
- **Primary-Source & Issue Check Summary**:
  - Primary URL: `https://haemochromatosis.ie/what-is-haemochromatosis` (Record: `B-IE-IHA`, M49 `372`, hemochromatosis; substantive first-party patient education page, evidence tier `S2`; genetic and population assertions are not clinically approved).
  - Issue details: The page describes *HFE* inheritance using "copies of the gene," gives Irish carrier/predisposition frequencies, and characterizes ferritin as degree of iron overload.
  - Verification gaps: These simplifications require variant-specific and clinical qualification and must not be converted into diagnosed disease, penetrance, national genotype prevalence, or an individual's ancestry-based risk. Exact denominators, sampling populations, and dates behind the stated Irish frequencies remain untraced to primary studies.
- **Current Disposition**: `OPEN — specialist review required` (consolidated into `#155`; clinical appraisal tracked separately under `#27`; pending human/specialist review, evidence-limited educational wording)
- **Required Human / Specialist Follow-Up**:
  - [ ] Genetics/hepatology specialist review: distinguish the *HFE* gene from specific pathogenic variants, carrier status from biallelic susceptibility, and genetic susceptibility from expressed clinical disease.
  - [ ] Trace exact denominators, sampling/population frames, and dates behind the stated Irish carrier/predisposition frequencies using original primary studies; retain any unsupported statement as unverified.
  - [ ] Review the limitations of serum ferritin as an iron-overload marker and preserve non-*HFE* and secondary iron-overload differential scope.
  - [ ] Update source-specific audit limits through a targeted research change (no blanket rewrite of public clinical content authorized).

### #129 — Reconcile Herat diabetes survey sample flow before quantitative reuse

- **Category**: Primary-source sample flow, exclusion accounting & threshold reconciliation
- **Live Repo Status**:
  - `data/atlas-lineage.json`: **Absent** for the Herat diabetes survey, Jami University, `PMC13134255`, or `doi:10.1186/s12889-026-27103-y`. The only `country_iso: "AF"` record is `DEC-000078` (`Ministry of Public Health of Afghanistan`, `condition: "multi"`, `lineage_type: "borrowed_who_us_eu"`, `guideline_year: 2019`).
  - `atlas/data.js`: Area `004` (`Afghanistan`, `iso: "AF"`, `iso3: "AFG"`) is present. As of 2026-12-26 parity reconciliation, `coverage["004"].diabetes` is set to `{"count": 0, "status": "limited"}` (previously `{"count": 1, "status": "qualified"}` before orphan-count reconciliation), matching `A:gov-004-001` (`Ministry of Public Health`, `https://moph.gov.af/en/`), which has an empty `conditions` object. Neither Jami University nor `PMC13134255` appears in `atlas/data.js`.
  - `data/country-guidelines.json`: No `country_iso: "AF"` records.
- **Primary-Source & Issue Check Summary**:
  - Primary URL & DOI: `https://pmc.ncbi.nlm.nih.gov/articles/PMC13134255/` (`doi:10.1186/s12889-026-27103-y`), local Jami University authorship (rural Herat, Afghanistan).
  - Issue details: Methods state 643 individuals were selected and 24 samples were lost, yet report a final analytical sample of 609 (`643 - 24 = 619`, leaving an unexplained 10-participant gap). Additionally, Table 3 uses a total-cholesterol categorization that differs from the paper's definition section.
  - Scope & validity limits: Original substantive methods and local authorship are inspectable, but these numerical and threshold discrepancies remain unresolved. Rural Herat sampling does not establish national prevalence, ethnicity risk, genotype, or clinical diagnostic validity.
- **Current Disposition**: `OPEN — epidemiology/statistical review required` (consolidated into `#155`; unresolved sample-flow discrepancy)
- **Required Human / Specialist Follow-Up**:
  - [ ] Obtain independent epidemiology/statistical review of `PMC13134255` to reconcile the 643 selected / 24 lost / 609 analytical sample arithmetic (`643 - 24 = 619`) and the Table 3 vs. definition-section total-cholesterol threshold mismatch.
  - [ ] Check for an authoritative published correction or an explained participant-flow/threshold reconciliation in the primary text without inventing an exclusion count.
  - [ ] Block quantitative reuse of the survey estimates unless reconciled or explicitly bounded with the unresolved sample-flow caveat.

### #132 — Retrieve original Gabon hemochromatosis two-case abstract (`Yaounde2004,p124`)

- **Category**: Primary-source abstract retrieval & source-access blocker (`D3`)
- **Live Repo Status**:
  - `data/atlas-lineage.json`: **Absent** for `area266`/`hemochromatosis`, Moussavou-Kombila JB, the Yaoundé 2004 abstract, or the citing ResearchGate/Springer URLs. The only `country_iso: "GA"` record is `DEC-000145` (`Ministère de la Santé (Gabon)`, `condition: "multi"`, `lineage_type: "borrowed_who_us_eu"`, `guideline_year: 2026`).
  - `atlas/data.js`: Area `266` (`Gabon`, `iso: "GA"`, `iso3: "GAB"`) shows `coverage["266"].hemochromatosis` = `{"count": 0, "status": "limited"}`, and `A:gov-266-001` has empty `conditions`.
  - `data/country-guidelines.json`: No `country_iso: "GA"` records.
- **Primary-Source & Issue Check Summary**:
  - Unretrieved target abstract: Moussavou-Kombila JB and coauthors, *L’Hémochromatose au Gabon (à propos de 2 cas)*, VIIe journées de gastro-entérologie d’Afrique francophone / XXIIe congrès national de la Société camerounaise de gastro-entérologie, Yaoundé, *livre des résumés* 2004, p. 124.
  - Inspected secondary/corroborating URLs: Author-uploaded citing Burkina Faso case report (`https://www.researchgate.net/publication/364950228_L%27HEMOCHROMATOSE_HEPATIQUE_AU_BURKINA_FASO_A_PROPOS_D%27UNE_OBSERVATION`) and meeting-history corroboration (`https://link.springer.com/content/pdf/10.1007/s12157-012-0440-1.pdf`, confirming a Yaoundé 25–27 November 2004 meeting, without the abstract text).
  - Access & attribution gaps: Original abstract book not exposed; conference location (Yaoundé, Cameroon) does not prove issuer domicile, source country, or study population.
- **Current Disposition**: `OPEN — primary source retrieval required` (consolidated into `#155`; `D3` source-access blocker)
- **Required Human / Specialist Follow-Up**:
  - [ ] Retrieve the original abstract page/title/imprint or an authenticated archival copy of *livre des résumés* 2004, p. 124.
  - [ ] Once retrieved, inspect actual diagnostic methods, named Gabon author affiliations, and distinguish hereditary disease from secondary iron overload.
  - [ ] If primary evidence cannot be obtained, retain a transparent `D3` access limitation without inventing study findings or national absence.

### #133 — Team B: review Hungarian HH education ancestry exclusions and variant nomenclature

- **Category**: Hemochromatosis (`HU`); genetic/population wording, ancestry exclusion, and variant nomenclature review
- **Live Repo Status**:
  - `data/atlas-lineage.json`: Absent for Hungarian hemochromatosis and `hemokromatozis.hu` (only `DEC-000167` for `diabetes`).
  - `data/country-guidelines.json`: Absent for Hungarian hemochromatosis (`DEC-000718` diabetes, `DEC-000731` lactose).
  - `atlas/data.js`: **Present** strictly as `S2` organization entry `B:B-HU-HBE` (`Hemokromatózisos Betegek Egyesülete`, `places: [{"code": "348"}]`, `source: "https://hemokromatozis.hu/"`, `conditions.hemochromatosis`: `https://hemokromatozis.hu/tudastar/mi-a-hemokromatozis/hemokromatozisrol/`). Area `348` carries `coverage.hemochromatosis: {"count": 1, "status": "qualified"}`.
- **Primary-Source & Issue Check Summary**:
  - Condition page: `https://hemokromatozis.hu/tudastar/mi-a-hemokromatozis/hemokromatozisrol/`
  - Linked glossary: `https://hemokromatozis.hu/tudastar/mi-a-hemokromatozis/lexikon/`
  - Issues: Condition page states HH is practically unknown in southern Europeans, makes broad ancestry/geographic carriage assertions, and states heterozygotes will not develop excess iron with an appropriate lifestyle. Linked glossary contains `H65D` and `S65D` variant strings requiring formal nomenclature verification (must not be silently normalized to `H63D`/`S65C`).
- **Current Disposition**: `OPEN — specialist review required` (consolidated into `#155`; indexed only as `S2` link in `atlas/data.js`)
- **Required Human / Specialist Follow-Up**:
  - [ ] Independent genetics/hepatology review of exact Hungarian wording, supporting citations, causal variants vs. gene names, penetrance, heterozygote risk, and hereditary vs. secondary iron overload.
  - [ ] Verify primary evidence behind southern European exclusion and ancestry carriage claims.
  - [ ] Resolve `H65D`/`S65D` glossary strings without silent normalization.

### #134 — Team B: independently review Canadian HH genetics, population exclusions and dated clinical statements

- **Category**: Hemochromatosis (`CA`); genetics, population exclusions, denominators, and dated clinical claims review
- **Live Repo Status**:
  - `data/atlas-lineage.json`: Absent for Canadian Hemochromatosis Society and `toomuchiron.ca`. Canadian hemochromatosis is scoped to BC provincial record `DEC-000011` (`CA-BC`).
  - `data/country-guidelines.json`: Absent for `toomuchiron.ca` (BC provincial records `DEC-000009` and `DEC-000010` cover hemochromatosis).
  - `atlas/data.js`: **Present** strictly as `S2` entry `B:B-CA-CHS` (`Canadian Hemochromatosis Society`, `places: [{"code": "124"}]`, `conditions.hemochromatosis`: `https://www.toomuchiron.ca/hemochromatosis/the-condition/`).
- **Primary-Source & Issue Check Summary**:
  - Primary page: `https://www.toomuchiron.ca/hemochromatosis/the-condition/` (retrieved 2026-11-18).
  - Issues: Cites `1-in-300` and `1-in-9` estimates without separating genotype/carriage from iron overload/penetrant disease or dated primary denominators; states `TFR2` disease is found only in Southern European/Japanese populations and attributes iron overload in African/Asian/Middle Eastern populations to other genes/environment; presents dated `HFE`/`C282Y`/`H63D`, neonatal HH, and ferroportin severity claims.
- **Current Disposition**: `OPEN — specialist review required` (consolidated into `#155`; `atlas/data.js` holds `S2` org link only)
- **Required Human / Specialist Follow-Up**:
  - [ ] Qualified hematology/genetics specialist review with primary references for `1-in-300` / `1-in-9` denominators, `TFR2` and ancestry-exclusivity wording, neonatal HH mechanisms/survival, and ferroportin disease severity.

### #135 — Team B: independently review dated HH genetics and treatment in Kyrgyz-hosted Russian textbook

- **Category**: Hemochromatosis (`KG` host of `RU` 2013 textbook); hosting provenance, dated genetics, and treatment review
- **Live Repo Status**:
  - `data/atlas-lineage.json` & `data/country-guidelines.json`: Absent for `jasulib.org.kg` and Volkova/Borovkov.
  - `atlas/data.js`: Absent from institution records. **Parity reconciled (2026-12-26):** `coverage["417"].hemochromatosis` (`KG`) now reports `{"count": 0, "status": "limited"}` (previously `{"count": 1, "status": "qualified"}`), matching `A:gov-417-001`'s empty `conditions`.
- **Primary-Source & Issue Check Summary**:
  - Textbook PDF (400 pp., 2013; HH pp. 157–161): `https://jasulib.org.kg/wp-content/uploads/2024/05/3230.pdf` (Volkova & Borovkov, Nizhny Novgorod State Medical Academy, Russia, ISBN `978-5-7032-0882-3`).
  - Host provenance: `https://jasulib.org.kg/?p=20122` (Kyrgyz university library — verified external host only, not author or clinical jurisdiction).
  - Issues: `TRF2`/ferroportin table nomenclature needs formal resolution; dated 2013 diagnostic criteria, phlebotomy intervals, ferritin targets, and Russian population estimates must not be extrapolated to Kyrgyzstan.
- **Current Disposition**: `OPEN — specialist and rights review required` (consolidated into `#155`; absent from live bundles)
- **Required Human / Specialist Follow-Up**:
  - [ ] Independent specialist review resolving `TRF2`/ferroportin nomenclature and checking 2013 treatment/ferritin thresholds against current guidance.
  - [ ] Ensure Russian 2013 population claims are not extrapolated to Kyrgyzstan; keep rights/licensing review separate.
  - [x] Reconcile `atlas/data.js` `coverage["417"].hemochromatosis.count` parity (`2026-12-26`, now `{"count": 0, "status": "limited"}`).

### #139 — Team B: verify Malta2012 HH abstract denominators, genotype and population wording

- **Category**: Hemochromatosis (`MT`); conference-abstract denominator, genotype subgroup, and population wording review
- **Live Repo Status**:
  - `data/atlas-lineage.json` & `data/country-guidelines.json`: Absent for `MT` hemochromatosis and `um.edu.mt`. (Wave 10 added distinct `country_iso: "MT"` record `DEC-000872`, `condition: "celiac"`, PMID `15005971`, 2004 *Annals of Tropical Paediatrics*.)
  - `atlas/data.js`: Absent from institution records. **Parity reconciled (2026-12-26):** `coverage["470"].hemochromatosis` (`MT`) now reports `{"count": 0, "status": "limited"}` (previously `{"count": 1, "status": "qualified"}`), matching zero `470`-linked institutions listing hemochromatosis.
- **Primary-Source & Issue Check Summary**:
  - Source PDF: `https://www.um.edu.mt/umms/mmj/PDF/391.pdf` — *Malta Medical Journal* Vol. 24 suppl., Nov 2012, abstract `P13.03` (p. 167 / PDF p. 204), Azzopardi & Ellul (Mater Dei Hospital).
  - Issues: Must separate `80` referred tested patients and `15` venesection patients from population prevalence denominators; evaluate UK `>90%` `C282Y` homozygosity statement and speculative non-HFE conclusion; parents' nationality is not individual genotype evidence.
- **Current Disposition**: `OPEN — genetics/clinical review required` (consolidated into `#155`; no quantitative reuse authorized)
- **Required Human / Specialist Follow-Up**:
  - [ ] Specialist review reconciling `80` tested / `15` venesection subgroups, UK `>90%` denominator, and checking whether a subsequent full peer-reviewed paper was published.
  - [x] Reconcile `atlas/data.js` `coverage["470"].hemochromatosis.count` parity (`2026-12-26`, now `{"count": 0, "status": "limited"}`).

### #140 — Team B: verify EC Paediatrics HH review units, genetics and screening claims

- **Category**: Hemochromatosis (`KN` / `659`, `BB` / `052`); review units, gene spelling, and screening claims
- **Live Repo Status**:
  - `data/atlas-lineage.json` & `data/country-guidelines.json`: Absent for `ECPE-12-01323.pdf` and `ecronicon.net`.
  - `atlas/data.js`: **Present** as `S2` link on `B:B-KN-MUA` (`659`) and `B:B-BB-UWIFMS` (`052`).
  - `atlas/globe-data.js`: Research edge `research:pub:8264dcc3680a394c71e1562b:B:B-BB-UWIFMS:B:B-KN-MUA` links both institutions via `https://ecronicon.net/assets/ecpe/pdf/ECPE-12-01323.pdf`.
- **Primary-Source & Issue Check Summary**:
  - PDF: `https://ecronicon.net/assets/ecpe/pdf/ECPE-12-01323.pdf` (10-page 2023 narrative educational review in *EC Paediatrics*; NLM Catalog `491743` lists England as publication country and **not MEDLINE indexed**).
  - Discrepancies: Printed `TIBC 450 mcg/dL` vs. `80.55 mmol/L` unit conversion and diagnostic direction; `TRF2` spelling; Danish/Australian screening evidence does not automatically establish `KN`/`BB` policy.
- **Current Disposition**: `OPEN — specialist review required` (consolidated into `#155`; `S2` authorship linkage only)
- **Required Human / Specialist Follow-Up**:
  - [ ] Independent hematology/genetics review of `TIBC` unit conversion/direction, `TRF2` spelling, genotype vs. penetrance, and screening recommendations.

### #142 — Team B: obtain first-party identity and substantive source for Bermuda coeliac support group

- **Category**: Identity & primary-source access limitation (`D3`; Bermuda `BM` / `060`, Celiac)
- **Live Repo Status**:
  - `data/atlas-lineage.json`, `data/country-guidelines.json`, `atlas/data.js`: Absent for Coeliac Support Group of Bermuda (`coverage["060"].celiac` = `{"count": 0, "status": "limited"}`).
- **Primary-Source & Issue Check Summary**:
  - Directory lead: `https://celiac.org/associations-around-the-world/` lists a phone number with no website or substantive publication; literature checks returned off-country studies. Third-party directory phone listings do not establish first-party governance or lifecycle.
- **Current Disposition**: `OPEN — D3 source/identity access limitation` (consolidated into `#155`)
- **Required Human / Specialist Follow-Up**:
  - [ ] Maintainer decision on requesting first-party name/seat/governance and substantive coeliac education documents; otherwise retain explicit `D3` limitation.

### #143 — Team B: resolve Pakistani Celiac Society contact-template and local-domicile conflict

- **Category**: Organizational identity, local-domicile & clinical wording conflict (`PK` / `586`, Celiac)
- **Live Repo Status**:
  - `data/atlas-lineage.json`, `data/country-guidelines.json`, `atlas/data.js`: Absent for `celiac.com.pk` and `B-PK-KCS` (`coverage["586"].celiac` = `{"count": 0, "status": "historical"}`). (Wave 10 added distinct `country_iso: "PK"` record `DEC-000906`, `condition: "gout"`, PMID `38664128`, in `country-guidelines.json`; Wave 11 added `B:B-PK-PES` diabetes society with empty `conditions` in `atlas/data.js` — neither relates to `celiac.com.pk`.)
- **Primary-Source & Issue Check Summary**:
  - URLs: `https://celiac.com.pk/en/history/`, `https://celiac.com.pk/en/celiac-disease/`, `https://celiac.com.pk/en/contact-us/`.
  - Conflict: Contact page displays apparent template text (`200 Sutter St Suite 602, San Francisco CA 94108`, `info@flexora@.com`, implausible phone/review counts). Must not be conflated with historical Karachi Celiac Society (`B-PK-KCS`), nor should local domicile be inferred solely from `.pk` domain.
- **Current Disposition**: `OPEN — identity & clinical wording review required` (consolidated into `#155`)
- **Required Human / Specialist Follow-Up**:
  - [ ] Obtain traceable first-party evidence of current local seat/publisher without silently editing contact text or equating with `B-PK-KCS`.
  - [ ] Independent gastroenterology review of `celiac-disease` allergy/autoimmunity and diagnostic wording prior to reuse.

### #144 — Team B: independently review FUCEPA celiac prevalence projection and dated clinical wording

- **Category**: Clinical wording & prevalence projection review (`PA` / `591`, Celiac)
- **Live Repo Status**:
  - `data/atlas-lineage.json`, `data/country-guidelines.json`: Absent for FUCEPA and `celiacospanama.org`. (Wave 10 added distinct `country_iso: "PA"` records `DEC-000851`, `condition: "hypertension"`, 2024 PAHO/WHO HEARTS, and `DEC-000852`, `condition: "diabetes"`, 2026 PAHO/WHO HEARTS-D, in `country-guidelines.json`.)
  - `atlas/data.js`: Absent from institution records. **Parity reconciled (2026-12-26):** `coverage["591"].celiac` (`PA`) now reports `{"count": 0, "status": "limited"}` (previously `{"count": 1, "status": "qualified"}`), matching zero `591`-linked institutions listing celiac.
- **Primary-Source & Issue Check Summary**:
  - URLs: `https://celiacospanama.org/conoce-sobre-la-enfermedad/`, `https://celiacospanama.org/fucepa/`, `https://celiacospanama.org/`.
  - Issues: Homepage extrapolates a global 1% assumption to 40,000 Panama cases (not a measured national prevalence study); blanket oats/gluten, no-biopsy currency, and universal intestinal-healing claims need specialist review.
- **Current Disposition**: `OPEN — gastroenterology review required` (consolidated into `#155`)
- **Required Human / Specialist Follow-Up**:
  - [ ] Independent gastroenterology review of clinical wording and the 1% / 40,000 projection.
  - [x] Reconcile `atlas/data.js` `coverage["591"].celiac.count` parity (`2026-12-26`, now `{"count": 0, "status": "limited"}`).

### #145 — Verify gout prevalence estimates and front-matter inconsistencies (`Argentina 2025 hypertension consensus`)

- **Category**: Clinical consensus verification, prevalence denominator & co-authorship attribution (`AR` / `032`)
- **Live Repo Status**:
  - `atlas/data.js`: **Present** (`2026-12-26` co-issuer attribution reconciled): `B:B-AR-SAHA` (`hypertension`, `gout`, `high_chol`, `evidence: "S1"`), `B:B-AR-SAC` (`https://www.sac.org.ar/`, `hypertension`, `evidence: "S1"`), and `B:B-AR-FAC` (`https://fac.org.ar/`, `hypertension`, `evidence: "S1"`) all link `https://www.sac.org.ar/wp-content/uploads/2025/08/COMPLETO-E-41.pdf` with joint co-issuer roles (`coverage["032"].hypertension` = `{"count": 4, "status": "qualified"}` including `B:B-AR-SAR`).
  - `data/atlas-lineage.json` & `data/country-guidelines.json`: `COMPLETO-E-41.pdf` is **absent** (`DEC-000084` covers MoH/PAHO hypertension; `DEC-000745` covers gout via SAD/CEREHA 2019; Wave 10 added `DEC-000942` Argentina MoH 2017 celiac expert consensus and `DEC-000968` 2025 Latin American Multi-Society FCS Delphi Consensus `PMC12483350` in `atlas-lineage.json`).
- **Primary-Source & Issue Check Summary**:
  - PDF: `https://www.sac.org.ar/wp-content/uploads/2025/08/COMPLETO-E-41.pdf` (81 pp., *Rev Argent Cardiol* 93, Suppl. 10, Aug 2025; joint SAC/FAC/SAHA consensus).
  - Issues: Explicitly notes precise Argentine gout statistics do not exist, yet prints estimated 15% hyperuricemia / 5–7% gout figures (must not enter risk calculators). Front-matter template inconsistencies remain on PDF pp. 5 (MINOCA heading), 6 (pulmonary HTN), and 8–9 (vascular abbreviations).
- **Current Disposition**: `OPEN — specialist review required` (consolidated into `#155`; SAC/FAC/SAHA attribution reconciled in `atlas/data.js`, clinical content unapproved)
- **Required Human / Specialist Follow-Up**:
  - [x] Add/clarify shared SAC/FAC/SAHA attribution in `atlas/data.js` (`2026-12-26`, `B:B-AR-SAC` and `B:B-AR-FAC` added; `B:B-AR-SAHA` role updated).
  - [ ] Independent clinical appraisal (`#27`) of urate thresholds, antihypertensive/urate drug statements, LDL lowering, COI, and front-matter correction status.

### #146 — Verify 2021 *LCT*-expression study scope and genetic interpretation (`Belarus/Kazakhstan lactose`)

- **Category**: Study scope, institutional identity & genetic interpretation (`BY` / `112`, `KZ` / `398`)
- **Live Repo Status**:
  - `atlas/data.js`: **Present** on `B:B-BY-GRSMU` (`BY`) and `B:B-KZ-WKMOMU` (`KZ`) linking `https://pubmed.ncbi.nlm.nih.gov/33920682/` (`evidence: "S1"`, `lactose`).
  - `data/atlas-lineage.json` & `data/country-guidelines.json`: **Absent**.
- **Primary-Source & Issue Check Summary**:
  - Citation: `https://pubmed.ncbi.nlm.nih.gov/33920682/` (`doi:10.3390/nu13041340`, *Nutrients* 13(4):1340, 2021). Full-text `PMC8073975` was challenged / timed out; abstract and affiliations inspected directly.
  - Limits: Cohort is 196 healthy European participants (CEDAR), **not** representative Belarusian or Kazakhstani samples. Ileal *LCT* transcript abundance and `rs4988235`/`rs3754689`/CD14 analyses do not measure lactase enzyme activity or clinical intolerance.
- **Current Disposition**: `OPEN — full-text & genetics review required` (consolidated into `#155`; `S1` research lead only)
- **Required Human / Specialist Follow-Up**:
  - [ ] Inspect full-text methods, CEDAR consent/ethics, and allele/strand coding once accessible.
  - [ ] Preserve non-extrapolation of European cohort findings to `BY`/`KZ` national populations.

### #148 — Atlas Team B follow-up for 16 evidence-limited local organization identities

- **Category**: Local organization identity & eligibility gap audit (16 M49 areas)
- **Live Repo Status**:
  - `atlas/data.js`: All 16 M49 areas (`086` IO, `162` CX, `166` CC, `238` FK, `336` VA, `408` KP, `520` NR, `570` NU, `574` NF, `581` UM, `612` PN, `652` BL, `654` SH, `732` EH, `744` SJ, `772` TK) have **zero `B:` local organization records** and `bounded` condition coverage (`count: 0`). Governmental `A:` entries exist for all 16.
  - `data/atlas-lineage.json`: One scoped governmental/territorial/gap record per ISO (`DEC-000099` BL, `DEC-000111` CC, `DEC-000125` CX, `DEC-000136` EH, `DEC-000141` FK, `DEC-000172` IO, `DEC-000184` KP, `DEC-000224` NF, `DEC-000229` NR, `DEC-000230` NU, `DEC-000239` PN, `DEC-000254` SH, `DEC-000256` SJ, `DEC-000274` TK, `DEC-000285` UM, `DEC-000288` VA).
  - `data/country-guidelines.json`: Absent for all 16.
- **Primary-Source & Issue Check Summary**:
  - Tracks candidate checks without fabricating local organizations: `Pontifical Academy for Life` (`336`), `Korean Medical Association` (`408`), `Care Norfolk Inc` / `Hospital Auxiliary` (`574`), `JOAFE` / `RNA W9G3005084` (`652`, distinguishing Saint-Martin vs. Saint Barthélemy), community/charity registers (`162`, `166`, `238`, `520`, `570`, `612`, `654`, `772`), component-level administration (`086`, `581`, `744`), and disputed scope (`732`).
- **Current Disposition**: `OPEN — preserved evidence-limited identity gaps` (consolidated into `#155`)
- **Required Human / Specialist Follow-Up**:
  - [ ] Obtain current original charters, official registry records, or first-party governing documents establishing seat, lifecycle, independence, and condition remit before admitting any local organization for these 16 M49 areas.

### #149 — Atlas Team A follow-up for disputed authorities and inaccessible legal instruments

- **Category**: Governmental authority, disputed sovereignty & statutory-instrument verification (22 M49 areas)
- **Live Repo Status**:
  - `atlas/data.js` & `data/atlas-lineage.json`: All 22 M49 areas retain explicit qualified, delegated, or unresolved authority scopes without asserting exclusive sovereignty or full statutory authentication:
    - Competing geographic authority (`UNRESOLVED_CONFLICT_EXTERNAL_REVIEW`): `104` MM (`DEC-000208`), `275` PS (`DEC-000075`, `DEC-000241`), `732` EH (`DEC-000136`), `887` YE (`DEC-000296`).
    - Retained effective-control limits: `434` LY (`DEC-000198`), `498` MD (`DEC-000201`), `706` SO (`DEC-000261`), `729` SD (`DEC-000253`), `760` SY (`DEC-000267`), `862` VE (`DEC-000290`).
    - Enactment/portfolio title gaps: `226` GQ (`DEC-000155`), `430` LR (`DEC-000193`).
    - External/shared/delegated territories: `010` AQ (`DEC-000083`), `074` BV (`DEC-000106`), `086` IO (`DEC-000172`), `239` GS (`DEC-000157`), `334` HM (`DEC-000163`), `581` UM (`DEC-000285`), `744` SJ (`DEC-000256`).
    - Unauthenticated domestic/statutory mandates: `408` KP (`DEC-000184`), `364` IR (`DEC-000061`), `624` GW (`DEC-000160`).
  - `data/country-guidelines.json`: **7 of the 22** now appear as scoped `APPROVED_SCOPED` comparisons: `IR` (`DEC-000337`, `DEC-000365`), `MD` (`DEC-000728`), `SD` (`DEC-000790`, `DEC-000791`), plus Wave 10 additions `LY` (`DEC-000882`, `DEC-000886`), `PS` (`DEC-000903`, `DEC-000910`), `VE` (`DEC-000857`), and `YE` (`DEC-000907`); the other **15** (`AQ`, `BV`, `EH`, `GQ`, `GS`, `GW`, `HM`, `IO`, `KP`, `LR`, `MM`, `SJ`, `SO`, `SY`, `UM`) remain absent.
- **Primary-Source & Issue Check Summary**:
  - Preserves rival claimants (`104`, `275`, `732`, `887`) and effective-control limits (`434`, `498`, `706`, `729`, `760`, `862`), plus 10 source-blocked legal instruments (numbered BOE/rename instruments for `226`/`430`, post-1985 `239` ordinance adaptations, `334` ACT law applicability, signed Wake `935.10` redelegations for `581`, authentic Korean/Persian establishing laws for `408`/`364`, `624` organics, and `744` Jan Mayen amendments).
- **Current Disposition**: `OPEN — statutory & legal-instrument verification pending` (consolidated into `#155`)
- **Required Human / Specialist Follow-Up**:
  - [ ] Resolve source-blocked items only with attributable official legal/statutory instruments and legal-authority corroboration before asserting release-level authority claims.
