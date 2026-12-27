# Regional Claim Reconciliation & Organization Crosswalk (`#153` / `#64` Batch D)

**Date:** 2026-12-26  
**Parent Issues:** `#153` (keeping **open** pending clinical appraisal of non-covered items), `#64` (fulfills **Batch D** organization crosswalk), `#27` (ongoing clinical appraisal gate)  
**Scope:** Complete 35-item reconciliation (`#28`–`#62`: `RDI-001`–`RDI-023`, `RHT-001`–`RHT-003`, `RLD-001`, `RGT-001`–`RGT-002`, `RLC-001`, `RCD-001`–`RCD-002`, `RFE-001`–`RFE-003`) against live `main` (`data/country-guidelines.json`: 275 `APPROVED_SCOPED` comparisons across 137 jurisdictions; `data/atlas-lineage.json`: 328 `APPROVED_SCOPED` provenance entries; `atlas/data.js`: 685 institutions across 248 UN M49 areas, including +11 HTTP-200 verified Wave 11 external orgs).  
**Governance boundary:** Zero edits were made to `data/country-guidelines.json`, `data/atlas-lineage.json`, or `data/folklore-clusters.json`. Connecting a claim to an authoring, endorsing, or hosting organization establishes provenance only — it is **not** clinical endorsement or approval for calculator logic.

---

## 1. Executive Summary

| Metric | Count | Details |
| --- | ---: | --- |
| Total reconciled regional claim items (`#28`–`#62`) | 35 | `diabetes`: 23, `hypertension`: 3, `hemochromatosis`: 3, `gout`: 2, `celiac`: 2, `high_chol`/`dyslipidemia`: 1, `lactose`: 1 |
| Exact match in `data/country-guidelines.json` (`APPROVED_SCOPED`) | 15 | Covered via exact `SEED-BRIDGE-*` or `DEC-*` source URL/citation |
| Covered in `data/atlas-lineage.json` only (not exact Bridge match) | 9 | Provenance recorded at `/atlas/` without an exact Bridge comparison entry |
| Same country + condition in Bridge, different source | 3 | Distinct national guideline/source is live in `country-guidelines.json` (`RDI-004`, `RDI-012`, `RDI-019`) |
| Candidate guideline pending clinical appraisal | 7 | Pending direct text appraisal and human `APPROVED_SCOPED` sign-off |
| Candidate observational / population study scope | 1 | Secondary epidemiological context (`RDI-008`), outside clinical guideline scope |
| Total `#64` Batch D org crosswalk edges | 92 | `authored_by`: 42, `hosted_by`: 47, `endorsed_by`: 3 |
| Crosswalk edges linked to live `atlas/data.js` IDs | 57 | 38 distinct `atlas/data.js` IDs (`authored_by`: 31, `hosted_by`: 23, `endorsed_by`: 3) |
| External issuers / journals / hospitals absent from `atlas/data.js` | 35 | Documented explicitly by exact name and role without fabricating Atlas IDs (Finnish Society of Internal Medicine / `ssly.fi` skipped due to HTTP 202 CloudFront WAF challenge) |

> **Disposition of `#153` and `#64` Batch D:**
> - **`#64` Batch D:** **Complete** at the provenance-crosswalk level — all **35/35** `RDI`/`RHT`/`RLD`/`RGT`/`RLC`/`RCD`/`RFE` claims are mapped to exact authoring, endorsing, or hosting organizations (live `atlas/data.js` IDs where present, named external issuers/journals otherwise). `#64` itself remains **open** for ongoing legal/verification/data-hygiene tracks.
> - **`#153`:** Keeping **open**. **15/35** items are already represented in live `data/country-guidelines.json` as exact `APPROVED_SCOPED` comparisons, while **20/35** remain Atlas-lineage-only (`9`), same-country different-source (`3`), candidate guidelines pending clinical appraisal (`7`), or secondary population-study context (`1`). Clinical appraisal gates remain tracked under `#27`.

---

## 2. Complete 35-Item Reconciliation Matrix (`#28`–`#62`)

| Issue | Claim ID | Condition | Geography | `country-guidelines.json` | `atlas-lineage.json` | Probe | Appraisal Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `#28` | `RDI-001` | `diabetes` | Finland (ISO: FI; M49: 246) | — | `DEC-000054` | `HTTP 200` | `covered_in_atlas_lineage_only` |
| `#29` | `RDI-002` | `diabetes` | Spain (ISO: ES; M49: 724) | — | — | `HTTP 200` | `candidate_guideline_pending_clinical_appraisal` |
| `#30` | `RDI-003` | `diabetes` | Ghana (West Africa; ISO: GH; M49: 288) | Exact: `DEC-000030` | — | `HTTP 200` | `covered_in_bridge_approved_scoped` |
| `#31` | `RDI-004` | `diabetes` | South Africa (ISO: ZA; M49: 710) | Alt same-ISO: `DEC-000776` | — | `HTTP 200` | `same_country_different_source_in_bridge` |
| `#32` | `RDI-005` | `diabetes` | China (ISO: CN; M49: 156) | — | — | `HTTP 200` | `candidate_guideline_pending_clinical_appraisal` |
| `#33` | `RDI-006` | `diabetes` | Japan (ISO: JP; M49: 392) | Exact: `DEC-000037` | — | `HTTP 200` | `covered_in_bridge_approved_scoped` |
| `#34` | `RDI-007` | `diabetes` | South Korea (ISO: KR; M49: 410) | Exact: `SEED-BRIDGE-001` | `SEED-ATLAS-001` | `HTTP 200` | `covered_in_bridge_approved_scoped` |
| `#35` | `RDI-008` | `diabetes` | India (ISO: IN; M49: 356) | — | — | `HTTP 200` | `candidate_observational_or_secondary_scope` |
| `#36` | `RDI-009` | `diabetes` | Pakistan (ISO: PK; M49: 586) | Exact: `DEC-000031` | — | `HTTP 200` | `covered_in_bridge_approved_scoped` |
| `#37` | `RDI-010` | `diabetes` | Thailand (ISO: TH; M49: 764) | — | `DEC-000064` | `HTTP 200` | `covered_in_atlas_lineage_only` |
| `#38` | `RDI-011` | `diabetes` | Indonesia (ISO: ID; M49: 360) | — | — | `ssl_error` | `candidate_guideline_pending_clinical_appraisal` |
| `#39` | `RDI-012` | `diabetes` | Malaysia (ISO: MY; M49: 458) | Alt same-ISO: `DEC-000362` | — | `HTTP 403` | `same_country_different_source_in_bridge` |
| `#40` | `RDI-013` | `diabetes` | Vietnam (Ho Chi Minh City; ISO: VN; M49: 704) | Alt same-ISO: `DEC-000698` | `DEC-000070` | `HTTP 200` | `covered_in_atlas_lineage_only` |
| `#41` | `RDI-014` | `diabetes` | Arab region (multinational; regional scope without single ISO/M49) | — | — | `HTTP 203` | `candidate_guideline_pending_clinical_appraisal` |
| `#42` | `RDI-015` | `diabetes` | Saudi Arabia (ISO: SA; M49: 682) | Alt same-ISO: `DEC-000364` | `DEC-000048` | `HTTP 200` | `covered_in_atlas_lineage_only` |
| `#43` | `RDI-016` | `diabetes` | Mexico (ISO: MX; M49: 484) | Alt same-ISO: `DEC-000366` | — | `HTTP 200` | `candidate_guideline_pending_clinical_appraisal` |
| `#44` | `RDI-017` | `diabetes` | Mexico (Mazahua–Otomí community; ISO: MX; M49: 484) | Alt same-ISO: `DEC-000366` | `DEC-000053` | `HTTP 200` | `covered_in_atlas_lineage_only` |
| `#45` | `RDI-018` | `diabetes` | Brazil (ISO: BR; M49: 076) | Exact: `SEED-BRIDGE-003` | `SEED-ATLAS-003` | `HTTP 200` | `covered_in_bridge_approved_scoped` |
| `#46` | `RDI-019` | `diabetes` | Canada (First Nations, Inuit and Métis; ISO CA, M49 124) | Alt same-ISO: `DEC-000361` | — | `HTTP 200` | `same_country_different_source_in_bridge` |
| `#47` | `RDI-020` | `diabetes` | Greenland (Greenlandic Inuit; ISO GL, M49 304) | — | `DEC-000069` | `HTTP 203` | `covered_in_atlas_lineage_only` |
| `#48` | `RDI-021` | `diabetes` | Samoa (ISO WS, M49 882) | Exact: `DEC-000032` | — | `HTTP 200` | `covered_in_bridge_approved_scoped` |
| `#49` | `RDI-022` | `diabetes` | New Zealand (Māori and Pacific populations; ISO NZ, M49 554) | Exact: `SEED-BRIDGE-002` | `SEED-ATLAS-002` | `HTTP 200` | `covered_in_bridge_approved_scoped` |
| `#50` | `RDI-023` | `diabetes` | Australia (First Nations / Aboriginal and Torres Strait Islander context; ISO AU, M49 036) | — | `DEC-000087` | `timeout` | `candidate_guideline_pending_clinical_appraisal` |
| `#51` | `RHT-001` | `hypertension` | Japan (ISO JP, M49 392) | Exact: `SEED-BRIDGE-004` | `SEED-ATLAS-004` | `HTTP 503` | `covered_in_bridge_approved_scoped` |
| `#52` | `RHT-002` | `hypertension` | Indonesia (ISO ID, M49 360) | — | — | `ssl_error` | `candidate_guideline_pending_clinical_appraisal` |
| `#53` | `RHT-003` | `hypertension` | Sub-Saharan Africa (M49 202; anchored in live records to ZA and NG) | Exact: `SEED-BRIDGE-005` | `SEED-ATLAS-005`, `DEC-000047` | `HTTP 203` | `covered_in_bridge_approved_scoped` |
| `#54` | `RLD-001` | `high_chol` | Japan (ISO JP, M49 392) | Exact: `DEC-000016` (alt: `SEED-BRIDGE-006`) | `SEED-ATLAS-006` | `HTTP 200` | `covered_in_bridge_approved_scoped` |
| `#55` | `RGT-001` | `gout` | China (ISO CN, M49 156) | Exact: `SEED-BRIDGE-008` | `SEED-ATLAS-008`, `DEC-000058` | `HTTP 200` | `covered_in_bridge_approved_scoped` |
| `#56` | `RGT-002` | `gout` | Japan (ISO JP, M49 392) | Alt same-ISO: `DEC-000708` | `DEC-000049` | `HTTP 200` | `covered_in_atlas_lineage_only` |
| `#57` | `RLC-001` | `lactose` | East Africa / pastoralist populations (M49 014; anchored in live records to KE, M49 404) | Exact: `SEED-BRIDGE-009` | `SEED-ATLAS-009` | `HTTP 403` | `covered_in_bridge_approved_scoped` |
| `#58` | `RCD-001` | `celiac` | India (North, Northeast and South India; ISO IN, M49 356) | Exact: `SEED-BRIDGE-011` | `SEED-ATLAS-011`, `DEC-000050` | `HTTP 203` | `covered_in_bridge_approved_scoped` |
| `#59` | `RCD-002` | `celiac` | Iran (Kermanshah, Western Iran; ISO IR, M49 364) | — | `DEC-000061` | `HTTP 203` | `covered_in_atlas_lineage_only` |
| `#60` | `RFE-001` | `hemochromatosis` | Europe (ISO EU, M49 150) | Exact: `SEED-BRIDGE-012` | `SEED-ATLAS-012` | `HTTP 203` | `covered_in_bridge_approved_scoped` |
| `#61` | `RFE-002` | `hemochromatosis` | Brazil (ISO BR, M49 076) | Exact: `SEED-BRIDGE-013` | `SEED-ATLAS-013`, `DEC-000059` | `HTTP 203` | `covered_in_bridge_approved_scoped` |
| `#62` | `RFE-003` | `hemochromatosis` | Portugal (ISO PT, M49 620) | — | `DEC-000060` | `HTTP 200` | `covered_in_atlas_lineage_only` |

---

## 3. Complete `#64` Batch D Organization Crosswalk (`authored_by` / `endorsed_by` / `hosted_by`)

Every issuing, endorsing, and publishing/hosting body is typed explicitly using `#64` Batch D relationship semantics. Institutions absent from the current `atlas/data.js` snapshot (such as external peer-reviewed journal publishers, hospitals, or specialty societies not yet imported) are recorded verbatim with `—` in the Atlas ID column rather than assigned synthetic IDs.

| Issue | Claim ID | Relationship | `atlas/data.js` ID | Organization / Journal / Host | Evidence Basis |
| --- | --- | --- | --- | --- | --- |
| `#28` | `RDI-001` | `authored_by` | `B:B-FI-DL` | Finnish Diabetes Association | Medical council of Finnish Diabetes Association (Diabetesliiton Lääkärineuvosto) co-convenes the Käypä hoito Type 2 diabetes working group. |
| `#28` | `RDI-001` | `authored_by` | `B:B-FI-DUODECIM` | Finnish Medical Society Duodecim (Suomalainen Lääkäriseura Duodecim) | Primary clinical guideline publisher convening the Käypä hoito working group; added to atlas/data.js (Wave 11, HTTP 200 https://www.duodecim.fi/, diabetes S1 https://www.kaypahoito.fi/hoi50056). |
| `#28` | `RDI-001` | `hosted_by` | `B:B-FI-DUODECIM` | Finnish Medical Society Duodecim (Käypä hoito platform) | Hosts the official guideline page at kaypahoito.fi/hoi50056 (HTTP 200); linked to B:B-FI-DUODECIM in atlas/data.js. |
| `#28` | `RDI-001` | `authored_by` | — (external) | Finnish Society of Internal Medicine (Suomen Sisätautilääkärien yhdistys) | Co-convening specialty society on the Käypä hoito Type 2 diabetes working group; https://ssly.fi/ returned HTTP 202 CloudFront WAF challenge (x-amzn-waf-action: challenge, empty body) and was skipped without bypass. |
| `#29` | `RDI-002` | `authored_by` | `B:B-ES-SED` | Spanish Diabetes Society | Sociedad Española de Diabetes (SED) co-authored the multidisciplinary dietary update. |
| `#29` | `RDI-002` | `hosted_by` | `B:B-ES-SED` | Spanish Diabetes Society | Hosts the candidate publication record on sediabetes.org. |
| `#29` | `RDI-002` | `authored_by` | `B:B-ES-SEA` | Spanish Society of Atherosclerosis | Sociedad Española de Arteriosclerosis (SEA) is named on the SED page as a co-authoring society. |
| `#29` | `RDI-002` | `authored_by` | `B:B-ES-SEMI` | Sociedad Española de Medicina Interna (SEMI) | Named on the SED page as the third co-authoring multidisciplinary society; added to atlas/data.js (Wave 11, HTTP 200 https://www.fesemi.org/). |
| `#30` | `RDI-003` | `authored_by` | `A:gov-288-001` | Ministry of Health | Ministry of Health, Republic of Ghana issued the 2023 First Edition national diabetes guidelines. |
| `#30` | `RDI-003` | `endorsed_by` | `B:B-GH-DEMSOG` | Diabetes, Endocrine and Metabolic Society of Ghana | DEMSOG participated in and supports the 2023 national guideline dissemination. |
| `#30` | `RDI-003` | `hosted_by` | `B:B-GH-DEMSOG` | Diabetes, Endocrine and Metabolic Society of Ghana | Hosts the 2023 Ghana Diabetes Guidelines PDF at demsog.com. |
| `#31` | `RDI-004` | `authored_by` | `B:B-ZA-SEMDSA` | Society for Endocrinology, Metabolism and Diabetes of South Africa | SEMDSA authored the 2017 Type 2 diabetes guideline indexed on its guidelines portal. |
| `#31` | `RDI-004` | `hosted_by` | `B:B-ZA-SEMDSA` | Society for Endocrinology, Metabolism and Diabetes of South Africa | Hosts the candidate guideline index page at semdsa.org.za/for-members/guidelines. |
| `#32` | `RDI-005` | `authored_by` | `B:B-CN-CDS` | Chinese Diabetes Society (中华医学会糖尿病学分会) | Issuing national specialty society for the 2024 Chinese diabetes guideline; added to atlas/data.js (Wave 11, HTTP 200 https://diab.cma.org.cn/). |
| `#32` | `RDI-005` | `hosted_by` | `C:journal:CHN_CJDM` | Chinese Journal of Diabetes Mellitus | Publishes the 2025 Vol. 17 No. 01 issue indexed at the candidate TOC URL (article DOI 10.3760/cma.j.cn115791-20241203-00705). |
| `#32` | `RDI-005` | `hosted_by` | — (external) | Chinese Medical Association Publishing House (中华医学会杂志社) | Operates the cs.medjournals.cn journal hosting platform shown in the issue TOC footer; not separately listed in atlas/data.js. |
| `#33` | `RDI-006` | `authored_by` | `B:B-JP-JDS` | Japan Diabetes Society | JDS authored the 2024 Clinical Practice Guideline for Diabetes. |
| `#33` | `RDI-006` | `hosted_by` | `B:B-JP-JDS` | Japan Diabetes Society | Hosts the official 21-chapter guideline index at jds.or.jp. |
| `#34` | `RDI-007` | `authored_by` | `B:B-KR-KDA` | Korean Diabetes Association | KDA issued and published the 2025 consensus statement (DOI 10.4093/dmj.2025.0978). |
| `#34` | `RDI-007` | `hosted_by` | — (external) | Diabetes & Metabolism Journal (e-dmj.org) | Official KDA journal hosting the resolved full-text article; not listed among C-journal records in atlas/data.js. |
| `#35` | `RDI-008` | `authored_by` | `B:B-IN-ICMR` | Indian Council of Medical Research (ICMR) | National biomedical research council that conducted the ICMR-INDIAB multi-state survey; added to atlas/data.js (Wave 11, HTTP 200 https://www.icmr.gov.in/). |
| `#35` | `RDI-008` | `hosted_by` | `B:B-IN-ICMR` | Indian Council of Medical Research (icmr.gov.in) | Hosts the candidate overview page at icmr.gov.in/advancing-biomedical-research; linked to B:B-IN-ICMR in atlas/data.js. |
| `#36` | `RDI-009` | `authored_by` | `B:B-PK-PES` | Pakistan Endocrine Society (PES) | Issuing national specialty society for the 3rd-edition guidelines (May 2023); added to atlas/data.js (Wave 11, HTTP 200 https://pakendosociety.org/). |
| `#36` | `RDI-009` | `hosted_by` | `B:B-PK-PES` | Pakistan Endocrine Society (pakendosociety.org) | Hosts the guideline PDF at pakendosociety.org; linked to B:B-PK-PES in atlas/data.js. |
| `#37` | `RDI-010` | `authored_by` | `B:B-TH-DAT` | Diabetes Association of Thailand | Lead issuing society for the 2023 (BE 2566) diabetes CPG and Feb 2024 revision. |
| `#37` | `RDI-010` | `hosted_by` | `B:B-TH-DAT` | Diabetes Association of Thailand | Hosts the announcement and download links at dmthai.org. |
| `#37` | `RDI-010` | `endorsed_by` | `B:B-TH-TES` | Endocrine Society of Thailand | Collaborating Thai endocrine society whose portal also distributes the 2566 CPG referenced in B:B-TH-DAT. |
| `#38` | `RDI-011` | `authored_by` | `A:gov-360-001` | Ministry of Health of the Republic of Indonesia (English translation) | Kementerian Kesehatan RI issued Ministerial Decree HK.01.07/MENKES/302/2026. |
| `#38` | `RDI-011` | `hosted_by` | `A:gov-360-001` | Ministry of Health of the Republic of Indonesia (English translation) | Hosts the legal repository URL on jdih.kemkes.go.id (currently failing TLS handshake in url_probes). |
| `#39` | `RDI-012` | `authored_by` | `A:gov-458-001` | Ministry of Health Malaysia | MoH Malaysia co-developed the 6th Edition Type 2 Diabetes CPG (2020). |
| `#39` | `RDI-012` | `hosted_by` | `A:gov-458-001` | Ministry of Health Malaysia | Hosts the CPG listing page on moh.gov.my (returned HTTP 403 during probing). |
| `#39` | `RDI-012` | `authored_by` | `B:B-MY-MEMS` | Malaysian Endocrine & Metabolic Society | Co-authoring specialty society with MoH Malaysia on the 6th Edition CPG documented in DEC-000362 and DEC-000219. |
| `#40` | `RDI-013` | `authored_by` | — (external) | University Medical Center Ho Chi Minh City (Bệnh viện Đại học Y Dược TP.HCM) & UMP Ho Chi Minh City | Hospital clinical site and authoring university affiliations listed in the VMJ article metadata; neither institution is in atlas/data.js. |
| `#40` | `RDI-013` | `hosted_by` | `C:journal:VNM_VMJ` | Vietnam Medical Journal | Tạp chí Y học Việt Nam publishes and hosts article 13179 (Vol. 547 No. 3, 2025). |
| `#41` | `RDI-014` | `authored_by` | — (external) | Arab Diabetes Forum (ADF) | Multinational regional expert panel authoring the consensus statement in PMID 38955658; not listed in atlas/data.js. |
| `#41` | `RDI-014` | `hosted_by` | — (external) | Primary Care Diabetes (Elsevier) | Peer-reviewed journal publishing the 2024 consensus statement; not listed in atlas/data.js. |
| `#41` | `RDI-014` | `hosted_by` | — (external) | PubMed (NCBI / NLM) | Biomedical citation database hosting the candidate URL pubmed.ncbi.nlm.nih.gov/38955658/; not listed in atlas/data.js. |
| `#42` | `RDI-015` | `authored_by` | `B:B-SA-SHA` | Saudi Heart Association (SHA) | Issuing Saudi cardiovascular specialty society for the 2024 position statement; added to atlas/data.js (Wave 11, HTTP 200 https://saudi-heart.com/). |
| `#42` | `RDI-015` | `hosted_by` | — (external) | Journal of the Saudi Heart Association | Publishing journal (2024; 36(4):385-407, DOI 10.37616/2212-5043.1407); not listed in atlas/data.js. |
| `#42` | `RDI-015` | `hosted_by` | — (external) | PubMed Central (PMC / NCBI) | Repository hosting the full-text candidate URL pmc.ncbi.nlm.nih.gov/articles/PMC11737320/; not listed in atlas/data.js. |
| `#43` | `RDI-016` | `authored_by` | `A:gov-484-001` | Ministry of Health (reviewer translation of Secretaría de Salud) | Secretaría de Salud jointly heads and promulgates the PRONAM federal care protocol notice. |
| `#43` | `RDI-016` | `authored_by` | — (external) | Consejo de Salubridad General (Mexico) | Federal health authority co-issuing the PRONAM notice with Secretaría de Salud; not separately listed in atlas/data.js. |
| `#43` | `RDI-016` | `hosted_by` | — (external) | SIDOF / Secretaría de Gobernación (SEGOB — Diario Oficial de la Federación) | Official federal gazette platform hosting sidofqa.segob.gob.mx/notas/docFuente/5761885; not listed in atlas/data.js. |
| `#44` | `RDI-017` | `authored_by` | — (external) | Tecnológico Nacional de México / ITS de Chicontepec, Universidad Intercultural del Estado de México, & Colegio de Postgraduados | Authoring Mexican academic institutions listed in the SciELO article metadata; none are listed in atlas/data.js. |
| `#44` | `RDI-017` | `hosted_by` | — (external) | Entreciencias: diálogos en la sociedad del conocimiento (ENES León, UNAM) | Publishing journal and university publisher (DOI 10.22201/enesl.20078064e.2024.26.86237); not listed in atlas/data.js. |
| `#44` | `RDI-017` | `hosted_by` | `C:index:SCIELO` | Scientific Electronic Library Online (SciELO) | SciELO Mexico national node hosts the full-text candidate URL at scielo.org.mx. |
| `#45` | `RDI-018` | `authored_by` | `B:B-BR-SBD` | Brazilian Diabetes Society | Sociedade Brasileira de Diabetes (SBD) authored the 2026 diabetes diagnosis guideline. |
| `#45` | `RDI-018` | `hosted_by` | `B:B-BR-SBD` | Brazilian Diabetes Society | Hosts the official guideline chapter at diretriz.diabetes.org.br/diagnostico-de-diabetes-mellitus/. |
| `#46` | `RDI-019` | `authored_by` | `B:B-CA-DC` | Diabetes Canada | Diabetes Canada Clinical Practice Guidelines Expert Committee (Crowshoe et al.) authored 2018 Chapter 38 on Type 2 Diabetes and Indigenous Peoples. |
| `#46` | `RDI-019` | `hosted_by` | `B:B-CA-DC` | Diabetes Canada | Candidate PDF path resides under guidelines.diabetes.ca and redirects to diabetes.ca/for-professionals/full-guidelines. |
| `#46` | `RDI-019` | `hosted_by` | — (external) | Canadian Journal of Diabetes | Peer-reviewed journal publishing the Diabetes Canada 2018 Clinical Practice Guidelines; not registered as a C: journal in atlas/data.js. |
| `#47` | `RDI-020` | `authored_by` | — (external) | Greenlandic Inuit TBC1D4 Research Consortium (University of Copenhagen / Steno Diabetes Center, Moltke et al.) | Population genetics study authors (PMID 25043022) investigating TBC1D4 p.Arg684Ter in a Greenlandic cohort; research consortium is not present in atlas/data.js. |
| `#47` | `RDI-020` | `hosted_by` | — (external) | Nature (Springer Nature) | Primary journal of publication (Nature, August 2014); not listed as a C: journal in atlas/data.js. |
| `#47` | `RDI-020` | `hosted_by` | — (external) | PubMed / NCBI (National Library of Medicine) | Hosts the candidate abstract record at pubmed.ncbi.nlm.nih.gov/25043022/; external bibliographic repository not in atlas/data.js. |
| `#48` | `RDI-021` | `authored_by` | `A:gov-882-001` | Ministry of Health | Samoa Ministry of Health adapted and issued the 2024 National Diabetes Guidelines from the NZSSD framework. |
| `#48` | `RDI-021` | `hosted_by` | `B:B-NZ-NZSSD` | New Zealand Society for the Study of Diabetes (NZSSD) | Hosts the Samoa MoH guideline site at dm-mohsamoa.nzssd.org.nz and provided the underlying Type 2 Diabetes Management framework; added to atlas/data.js (Wave 11, HTTP 200 https://www.nzssd.org.nz/). |
| `#49` | `RDI-022` | `authored_by` | `B:B-NZ-NZSSD` | New Zealand Society for the Study of Diabetes (NZSSD) | National specialist society authoring Section 1.1.2 diabetes screening guidance; added to atlas/data.js (Wave 11, HTTP 200 https://www.nzssd.org.nz/). |
| `#49` | `RDI-022` | `hosted_by` | `B:B-NZ-NZSSD` | New Zealand Society for the Study of Diabetes (NZSSD) | Hosts the live guideline portal at t2dm.nzssd.org.nz (Section 1.1.2 HTTP 200); linked to B:B-NZ-NZSSD in atlas/data.js. |
| `#50` | `RDI-023` | `authored_by` | `B:B-AU-BAKER` | Baker IDI Heart and Diabetes Institute / AusDiab Consortium | Original scientific developers of the AUSDRISK prediction tool (MJA 2010); Baker Heart and Diabetes Institute added to atlas/data.js (Wave 11, HTTP 200 https://baker.edu.au/); AusDiab Consortium remains external. |
| `#50` | `RDI-023` | `endorsed_by` | `A:gov-036-001` | Department of Health, Disability and Ageing | Australian federal health department endorsing AUSDRISK for clinical risk evaluation (including First Nations age-bracket criteria). |
| `#50` | `RDI-023` | `hosted_by` | `A:gov-036-001` | Department of Health, Disability and Ageing | Hosts the 2025 AUSDRISK PDF publication on health.gov.au (candidate PDF probe timed out). |
| `#51` | `RHT-001` | `authored_by` | `B:B-JP-JSH` | Japanese Society of Hypertension | Authored JSH2025 (Ohya et al. on behalf of the Japanese Society of Hypertension). |
| `#51` | `RHT-001` | `hosted_by` | — (external) | Hypertension Research (Nature Portfolio / Springer Nature) | Official journal publishing DOI 10.1038/s41440-025-02462-y (probe returned HTTP 503 at nature.com); journal is not listed in atlas/data.js. |
| `#52` | `RHT-002` | `authored_by` | `A:gov-360-001` | Ministry of Health of the Republic of Indonesia (English translation) | Issued PNPK Tata Laksana Hipertensi Dewasa via Keputusan Menteri Kesehatan (KMK 2026). |
| `#52` | `RHT-002` | `hosted_by` | `A:gov-360-001` | Ministry of Health of the Republic of Indonesia (English translation) | Hosts the candidate summary page on kemkes.go.id (probe failed with SSL protocol version error). |
| `#53` | `RHT-003` | `authored_by` | `D:ISH` | International Society of Hypertension | Co-authored via the ISH African Regional Advisory Group (PMID 42554264). |
| `#53` | `RHT-003` | `authored_by` | `D:PASCAR` | Pan-African Society of Cardiology | Co-authored the 2026 African-region hypertension guidelines alongside ISH. |
| `#53` | `RHT-003` | `hosted_by` | — (external) | Journal of Hypertension (Wolters Kluwer / Lippincott) | Peer-reviewed journal publishing Vol. 44 Issue 10 (Oct 2026); not listed as a C: journal in atlas/data.js. |
| `#53` | `RHT-003` | `hosted_by` | — (external) | PubMed / NCBI (National Library of Medicine) | Hosts the candidate abstract record at pubmed.ncbi.nlm.nih.gov/42554264/; external repository not in atlas/data.js. |
| `#54` | `RLD-001` | `authored_by` | `B:B-JP-JAS` | Japan Atherosclerosis Society | Authored the 2022 Adult FH guideline and June 2025 focused update on homozygous FH pharmacotherapy. |
| `#54` | `RLD-001` | `hosted_by` | `B:B-JP-JAS` | Japan Atherosclerosis Society | Hosts the guideline index at j-athero.org/jp/publications/guideline/ (HTTP 200). |
| `#55` | `RGT-001` | `authored_by` | `B:B-CN-CSE` | Chinese Society of Endocrinology (Chinese Medical Association) / Chinese Hyperuricemia and Gout Guideline Update Working Group | Multidisciplinary guideline working group launched by the Chinese Society of Endocrinology; CSE added to atlas/data.js (Wave 11, HTTP 200 https://pmc.ncbi.nlm.nih.gov/articles/PMC12280528/ fallback after endo.cma.org.cn returned HTTP 403). |
| `#55` | `RGT-001` | `hosted_by` | — (external) | Asia Pacific League of Associations for Rheumatology (APLAR) / International Journal of Rheumatic Diseases | Published in International Journal of Rheumatic Diseases on behalf of APLAR; neither entity is registered in atlas/data.js. |
| `#55` | `RGT-001` | `hosted_by` | — (external) | PubMed Central (PMC / NCBI) | Hosts open-access full text at pmc.ncbi.nlm.nih.gov/articles/PMC12280528/ (HTTP 200); external repository not in atlas/data.js. |
| `#56` | `RGT-002` | `authored_by` | `B:B-JP-JSG` | 一般社団法人 日本痛風・尿酸核酸学会 (original source name; English translation not assigned) | Japanese Society of Gout and Uric & Nucleic Acids authored the 3rd edition hyperuricemia and gout guideline. |
| `#56` | `RGT-002` | `hosted_by` | `B:B-JP-JSG` | 一般社団法人 日本痛風・尿酸核酸学会 (original source name; English translation not assigned) | Hosts the English guideline index at tukaku.jp/en/guideline/ (HTTP 200). |
| `#57` | `RLC-001` | `authored_by` | — (external) | Hakizimana & Alagbonsi (Physiological Genomics PRISMA Systematic Review authors) | Authors of the 2026 systematic review (DOI 10.1152/physiolgenomics.00268.2025 / PMID 41369576); not registered in atlas/data.js. |
| `#57` | `RLC-001` | `hosted_by` | — (external) | Physiological Genomics (American Physiological Society) | Publisher journal hosting the DOI target at journals.physiology.org (probe returned HTTP 403); not listed in atlas/data.js. |
| `#58` | `RCD-001` | `authored_by` | — (external) | Multi-Region Indian Adult Celiac Disease Screening Consortium (Christian Medical College Vellore; AIIMS New Delhi; Guwahati Medical College; International Hospital Guwahati; ICMR New Delhi) | Multi-center Indian research consortium (PMID 26729543); ICMR is now live as `B:B-IN-ICMR` while the four constituent hospitals remain external. |
| `#58` | `RCD-001` | `hosted_by` | — (external) | The American Journal of Gastroenterology | Peer-reviewed journal of publication (2016); not listed in atlas/data.js. |
| `#58` | `RCD-001` | `hosted_by` | — (external) | PubMed / NCBI (National Library of Medicine) | Hosts the candidate abstract record at pubmed.ncbi.nlm.nih.gov/26729543/; external repository not in atlas/data.js. |
| `#59` | `RCD-002` | `authored_by` | — (external) | Kermanshah University of Medical Sciences (Imam Reza Hospital Clinical Research Development Center) | Local Iranian academic medical center authoring the 2019-2021 provincial record study (PMID 38665986); not in atlas/data.js. |
| `#59` | `RCD-002` | `hosted_by` | — (external) | BioMed Research International (Hindawi / Wiley) | Journal of publication (2024); not listed as a C: journal in atlas/data.js. |
| `#59` | `RCD-002` | `hosted_by` | — (external) | PubMed / NCBI (National Library of Medicine) | Hosts the candidate abstract record at pubmed.ncbi.nlm.nih.gov/38665986/; external repository not in atlas/data.js. |
| `#60` | `RFE-001` | `authored_by` | `D:EASL` | European Association for the Study of the Liver | Authored the 2022 EASL Clinical Practice Guidelines on haemochromatosis (PMID 35662478). |
| `#60` | `RFE-001` | `hosted_by` | — (external) | Journal of Hepatology (Elsevier) | Official EASL journal publishing Vol. 77 Issue 2 (Aug 2022); not listed as a C: journal in atlas/data.js. |
| `#60` | `RFE-001` | `hosted_by` | — (external) | PubMed / NCBI (National Library of Medicine) | Hosts the candidate abstract record at pubmed.ncbi.nlm.nih.gov/35662478/; external repository not in atlas/data.js. |
| `#61` | `RFE-002` | `authored_by` | — (external) | Hemocentro, Universidade Estadual de Campinas (Unicamp) — Brazilian Iron-Overload Genetics Review Group | Campos et al. at Unicamp authored PMID 40378601; Unicamp Hemocentro is not registered in atlas/data.js (B:B-BR-GBH is UNIFESP). |
| `#61` | `RFE-002` | `hosted_by` | `C:journal:BRA_RBHH` | Brazilian Journal of Hematology and Hemotherapy | Published in Hematology, Transfusion and Cell Therapy (updated English title of Revista Brasileira de Hematologia e Hemoterapia, C:journal:BRA_RBHH). |
| `#61` | `RFE-002` | `hosted_by` | — (external) | PubMed / NCBI (National Library of Medicine) | Hosts the candidate abstract record at pubmed.ncbi.nlm.nih.gov/40378601/; external repository not in atlas/data.js. |
| `#62` | `RFE-003` | `authored_by` | — (external) | Serviço de Medicina Interna, Unidade Local de Saúde de Braga (Araújo et al.) | Internal Medicine authors at ULS Braga; hospital is not registered in atlas/data.js. |
| `#62` | `RFE-003` | `hosted_by` | `B:B-PT-SPMI` | Sociedade Portuguesa de Medicina Interna (SPMI) / Portuguese Journal of Internal Medicine (RPMI) | Society and journal hosting the full record at revista.spmi.pt/index.php/rpmi/article/view/2578 (HTTP 200); SPMI added to atlas/data.js (Wave 11, HTTP 200 https://www.spmi.pt/); RPMI journal record remains external. |

---

## 4. Per-Claim Scope Boundaries & Notes (`#28`–`#62`)

### `#28` — `RDI-001`: Tyypin 2 diabetes (Käypä hoito)

- **Condition / Geography:** `diabetes` · Finland (ISO: FI; M49: 246) (`FI`)
- **Source Category:** `national_guideline`
- **Appraisal Status:** `covered_in_atlas_lineage_only`
- **Verified `atlas/data.js` ID(s):** `B:B-FI-DL`, `B:B-FI-DUODECIM`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: —; Atlas Lineage: `DEC-000054`
- **Probed URL(s):** <https://www.kaypahoito.fi/hoi50056> (`HTTP 200`)
- **Scope Boundary:** Live atlas-lineage.json covers this exact Käypä hoito URL under DEC-000054, whereas country-guidelines.json has no FI diabetes bridge entry. Applicability remains scoped to Finland's clinical setting rather than ancestry-wide risk, and no claim is clinically promoted by this crosswalk.

### `#29` — `RDI-002`: Actualización en el tratamiento dietético de la prediabetes y diabetes tipo 2

- **Condition / Geography:** `diabetes` · Spain (ISO: ES; M49: 724) (`ES`)
- **Source Category:** `professional_society_review`
- **Appraisal Status:** `candidate_guideline_pending_clinical_appraisal`
- **Verified `atlas/data.js` ID(s):** `B:B-ES-SED`, `B:B-ES-SEA`, `B:B-ES-SEMI`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: —; Atlas Lineage: —
- **Probed URL(s):** <https://www.sediabetes.org/publicaciones/publicaciones-sed/actualizacion-en-el-tratamiento-dietetico-de-la-prediabetes-y-diabetes-tipo-2-2/> (`HTTP 200`)
- **Scope Boundary:** Neither country-guidelines.json nor atlas-lineage.json currently contains an ES diabetes record for this SED/SEA/SEMI dietary update. It remains an unappraised regional clinical review scoped to Spanish practice, and no claim is clinically promoted by this crosswalk.

### `#30` — `RDI-003`: National Guidelines for the Management of Diabetes Mellitus

- **Condition / Geography:** `diabetes` · Ghana (West Africa; ISO: GH; M49: 288) (`GH`)
- **Source Category:** `national_guideline`
- **Appraisal Status:** `covered_in_bridge_approved_scoped`
- **Verified `atlas/data.js` ID(s):** `A:gov-288-001`, `B:B-GH-DEMSOG`
- **Live Bridge / Lineage IDs:** Bridge exact: `DEC-000030`; Bridge alt same-ISO: —; Atlas Lineage: —
- **Probed URL(s):** <https://demsog.com/wp-content/uploads/2024/05/2023-Ghana-Diabetes-Guidelines.pdf> (`HTTP 200`)
- **Scope Boundary:** Live country-guidelines.json covers this exact PDF URL under DEC-000030 (with no separate atlas-lineage.json record). Coverage is bounded to Ghana healthcare delivery rather than West African ancestry broadly, and no claim is clinically promoted by this crosswalk.

### `#31` — `RDI-004`: SEMDSA: Management of Type 2 Diabetes Mellitus

- **Condition / Geography:** `diabetes` · South Africa (ISO: ZA; M49: 710) (`ZA`)
- **Source Category:** `society_guideline_index`
- **Appraisal Status:** `same_country_different_source_in_bridge`
- **Verified `atlas/data.js` ID(s):** `B:B-ZA-SEMDSA`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: `DEC-000776`; Atlas Lineage: —
- **Probed URL(s):** <https://www.semdsa.org.za/for-members/guidelines> (`HTTP 200`)
- **Scope Boundary:** This SEMDSA index URL is absent from country-guidelines.json and atlas-lineage.json, while country-guidelines.json covers ZA diabetes via DEC-000776 (a 2023 PMC district-care audit of the 2017 SEMDSA guideline). Because the indexed 2017 edition requires a currency check, it stays bounded as a regional society index and no claim is clinically promoted by this crosswalk.

### `#32` — `RDI-005`: 中国糖尿病防治指南（2024版）

- **Condition / Geography:** `diabetes` · China (ISO: CN; M49: 156) (`CN`)
- **Source Category:** `national_guideline`
- **Appraisal Status:** `candidate_guideline_pending_clinical_appraisal`
- **Verified `atlas/data.js` ID(s):** `C:journal:CHN_CJDM`, `B:B-CN-CDS`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: —; Atlas Lineage: —
- **Probed URL(s):** <https://cs.medjournals.cn/cn/zhtnbzz/toc/65062> (`HTTP 200`)
- **Scope Boundary:** Neither country-guidelines.json nor atlas-lineage.json currently includes a CN diabetes record, and the candidate URL resolves to a journal issue TOC rather than the specific article DOI. It remains a candidate national guideline scoped to China's clinical setting, and no claim is clinically promoted by this crosswalk.

### `#33` — `RDI-006`: 糖尿病診療ガイドライン2024

- **Condition / Geography:** `diabetes` · Japan (ISO: JP; M49: 392) (`JP`)
- **Source Category:** `national_guideline`
- **Appraisal Status:** `covered_in_bridge_approved_scoped`
- **Verified `atlas/data.js` ID(s):** `B:B-JP-JDS`
- **Live Bridge / Lineage IDs:** Bridge exact: `DEC-000037`; Bridge alt same-ISO: —; Atlas Lineage: —
- **Probed URL(s):** <https://www.jds.or.jp/modules/publication/index.php?content_id=40> (`HTTP 200`)
- **Scope Boundary:** Live country-guidelines.json covers this exact JDS 2024 URL under DEC-000037 (with no separate atlas-lineage.json entry). Applicability is bounded to clinical care in Japan rather than universal rules for Japanese ancestry, and no claim is clinically promoted by this crosswalk.

### `#34` — `RDI-007`: Korean Diabetes Association consensus on screening and diabetes care

- **Condition / Geography:** `diabetes` · South Korea (ISO: KR; M49: 410) (`KR`)
- **Source Category:** `expert_consensus`
- **Appraisal Status:** `covered_in_bridge_approved_scoped`
- **Verified `atlas/data.js` ID(s):** `B:B-KR-KDA`
- **Live Bridge / Lineage IDs:** Bridge exact: `SEED-BRIDGE-001`; Bridge alt same-ISO: —; Atlas Lineage: `SEED-ATLAS-001`
- **Probed URL(s):** <https://doi.org/10.4093/dmj.2025.0978> (`HTTP 200`)
- **Scope Boundary:** Live country-guidelines.json (SEED-BRIDGE-001) and atlas-lineage.json (SEED-ATLAS-001) both cover this exact DOI for KR diabetes. Coverage is explicitly scoped to Korean clinical screening practice rather than individual diagnostic directives, and no claim is clinically promoted by this crosswalk.

### `#35` — `RDI-008`: Indian Council of Medical Research: INDIAB study overview

- **Condition / Geography:** `diabetes` · India (ISO: IN; M49: 356) (`IN`)
- **Source Category:** `population_study`
- **Appraisal Status:** `candidate_observational_or_secondary_scope`
- **Verified `atlas/data.js` ID(s):** `B:B-IN-ICMR`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: —; Atlas Lineage: —
- **Probed URL(s):** <https://www.icmr.gov.in/advancing-biomedical-research> (`HTTP 200`)
- **Scope Boundary:** Neither country-guidelines.json nor atlas-lineage.json contains an IN diabetes record, and the candidate URL is a government epidemiological overview page rather than a clinical guideline. It remains bounded as secondary population-study context highlighting intra-India heterogeneity, and no claim is clinically promoted by this crosswalk.

### `#36` — `RDI-009`: Pakistan Endocrine Society: Type 2 Diabetes and Cardiometabolic Syndrome Guidelines

- **Condition / Geography:** `diabetes` · Pakistan (ISO: PK; M49: 586) (`PK`)
- **Source Category:** `national_guideline`
- **Appraisal Status:** `covered_in_bridge_approved_scoped`
- **Verified `atlas/data.js` ID(s):** `B:B-PK-PES`
- **Live Bridge / Lineage IDs:** Bridge exact: `DEC-000031`; Bridge alt same-ISO: —; Atlas Lineage: —
- **Probed URL(s):** <https://pakendosociety.org/wp-content/uploads/2024/04/PES-Guidelines-Suppl-Final.pdf> (`HTTP 200`)
- **Scope Boundary:** Live country-guidelines.json covers this exact PES PDF URL under DEC-000031 (while atlas-lineage.json holds a separate DAP/NADEP PROMPT record, DEC-000236). Applicability is scoped to Pakistani clinical care rather than ancestry-wide directives, and no claim is clinically promoted by this crosswalk.

### `#37` — `RDI-010`: แนวทางเวชปฏิบัติสำหรับโรคเบาหวาน 2566

- **Condition / Geography:** `diabetes` · Thailand (ISO: TH; M49: 764) (`TH`)
- **Source Category:** `national_guideline`
- **Appraisal Status:** `covered_in_atlas_lineage_only`
- **Verified `atlas/data.js` ID(s):** `B:B-TH-DAT`, `B:B-TH-TES`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: —; Atlas Lineage: `DEC-000064`
- **Probed URL(s):** <https://dmthai.org/new/index.php/activities-and-news/news-pr/naewthang-wech-ptibati-sahrab-rokh-bea-hwan-2566-chbab-prabprung-kph-67> (`HTTP 200`)
- **Scope Boundary:** Live atlas-lineage.json covers this exact dmthai.org URL under DEC-000064, whereas country-guidelines.json has no TH diabetes bridge entry. Applicability is restricted to Thailand health services rather than inherited risk for Thai ancestry, and no claim is clinically promoted by this crosswalk.

### `#38` — `RDI-011`: Pedoman Nasional Pelayanan Klinis Tatalaksana Diabetes Melitus Tipe 2 Dewasa

- **Condition / Geography:** `diabetes` · Indonesia (ISO: ID; M49: 360) (`ID`)
- **Source Category:** `national_guideline`
- **Appraisal Status:** `candidate_guideline_pending_clinical_appraisal`
- **Verified `atlas/data.js` ID(s):** `A:gov-360-001`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: —; Atlas Lineage: —
- **Probed URL(s):** <https://jdih.kemkes.go.id/documents/keputusan-menteri-kesehatan-nomor-hk0107menkes3022026> (`ssl_error`)
- **Scope Boundary:** Neither country-guidelines.json nor the exact-URL index of atlas-lineage.json contains this 2026 Ministry of Health decree (atlas-lineage.json only holds PERKENI 2024 under DEC-000168), and the jdih.kemkes.go.id URL failed TLS negotiation during probing. It remains a candidate national guideline pending direct text verification and appraisal, and no claim is clinically promoted by this crosswalk.

### `#39` — `RDI-012`: Management of Type 2 Diabetes Mellitus, 6th edition

- **Condition / Geography:** `diabetes` · Malaysia (ISO: MY; M49: 458) (`MY`)
- **Source Category:** `society_guideline_index`
- **Appraisal Status:** `same_country_different_source_in_bridge`
- **Verified `atlas/data.js` ID(s):** `A:gov-458-001`, `B:B-MY-MEMS`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: `DEC-000362`; Atlas Lineage: —
- **Probed URL(s):** <https://www.moh.gov.my/en/publications-and-reports/policies-act-policies-guide-lines/penerbitan-klinikal/senarai-penerbitan-klinikal/panduan-amalan-klinikal-cpg> (`HTTP 403`)
- **Scope Boundary:** This MoH index URL returned HTTP 403 and is absent from country-guidelines.json and atlas-lineage.json, whereas the underlying 6th Edition CPG PDF hosted by MEMS is already covered under DEC-000362 in country-guidelines.json (and DEC-000219 in atlas-lineage.json). The candidate index entry stays bounded pending edition-update verification, and no claim is clinically promoted by this crosswalk.

### `#40` — `RDI-013`: TỶ LỆ TUÂN THỦ ĐIỀU TRỊ VÀ CÁC YẾU TỐ LIÊN QUAN Ở NGƯỜI BỆNH ĐÁI THÁO ĐƯỜNG TYPE 2

- **Condition / Geography:** `diabetes` · Vietnam (Ho Chi Minh City; ISO: VN; M49: 704) (`VN`)
- **Source Category:** `observational_study`
- **Appraisal Status:** `covered_in_atlas_lineage_only`
- **Verified `atlas/data.js` ID(s):** `C:journal:VNM_VMJ`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: `DEC-000698`; Atlas Lineage: `DEC-000070`
- **Probed URL(s):** <https://tapchiyhocvietnam.vn/index.php/vmj/article/view/13179> (`HTTP 200`)
- **Scope Boundary:** Live atlas-lineage.json covers this exact VMJ article under DEC-000070, while country-guidelines.json covers VN diabetes via a different source (DEC-000698 ModAsian FINDRISC study). Because this is a single-hospital adherence observational study, it cannot serve as national prevalence or ancestry risk guidance, and no claim is clinically promoted by this crosswalk.

### `#41` — `RDI-014`: Arab Diabetes Forum: clinical practice recommendations for diabetes

- **Condition / Geography:** `diabetes` · Arab region (multinational; regional scope without single ISO/M49) (`multinational`)
- **Source Category:** `expert_consensus`
- **Appraisal Status:** `candidate_guideline_pending_clinical_appraisal`
- **Verified `atlas/data.js` ID(s):** —
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: —; Atlas Lineage: —
- **Probed URL(s):** <https://pubmed.ncbi.nlm.nih.gov/38955658/> (`HTTP 203`)
- **Scope Boundary:** Neither country-guidelines.json nor atlas-lineage.json includes this multinational Arab Diabetes Forum consensus (PMID 38955658), which spans multiple Arab healthcare systems rather than a single jurisdiction. It remains an unappraised regional consensus requiring full-text and population-specificity review, and no claim is clinically promoted by this crosswalk.

### `#42` — `RDI-015`: Saudi Heart Association: cardiovascular diseases and diabetes mellitus

- **Condition / Geography:** `diabetes` · Saudi Arabia (ISO: SA; M49: 682) (`SA`)
- **Source Category:** `society_position_statement`
- **Appraisal Status:** `covered_in_atlas_lineage_only`
- **Verified `atlas/data.js` ID(s):** `B:B-SA-SHA`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: `DEC-000364`; Atlas Lineage: `DEC-000048`
- **Probed URL(s):** <https://pmc.ncbi.nlm.nih.gov/articles/PMC11737320/> (`HTTP 200`)
- **Scope Boundary:** Live atlas-lineage.json covers this exact PMC URL under DEC-000048, whereas country-guidelines.json covers SA diabetes through SNDC screening guidance (DEC-000364). Applicability is scoped to Saudi clinical comorbidity education rather than ancestry-based prediction, and no claim is clinically promoted by this crosswalk.

### `#43` — `RDI-016`: PRONAM: Diabetes tipo 2 y síndrome metabólico

- **Condition / Geography:** `diabetes` · Mexico (ISO: MX; M49: 484) (`MX`)
- **Source Category:** `national_guideline`
- **Appraisal Status:** `candidate_guideline_pending_clinical_appraisal`
- **Verified `atlas/data.js` ID(s):** `A:gov-484-001`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: `DEC-000366`; Atlas Lineage: —
- **Probed URL(s):** <https://sidofqa.segob.gob.mx/notas/docFuente/5761885> (`HTTP 200`)
- **Scope Boundary:** Neither country-guidelines.json nor atlas-lineage.json includes this 2025 PRONAM federal notice (country-guidelines.json covers MX diabetes only via DEC-000366, a Totonac FINDRISC validation study). The gazette notice links to external protocol URLs and remains a candidate national protocol pending clinical appraisal, and no claim is clinically promoted by this crosswalk.

### `#44` — `RDI-017`: Consumo de refrescos y diabetes mellitus en una comunidad Mazahua Otomí

- **Condition / Geography:** `diabetes` · Mexico (Mazahua–Otomí community; ISO: MX; M49: 484) (`MX`)
- **Source Category:** `observational_study`
- **Appraisal Status:** `covered_in_atlas_lineage_only`
- **Verified `atlas/data.js` ID(s):** `C:index:SCIELO`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: `DEC-000366`; Atlas Lineage: `DEC-000053`
- **Probed URL(s):** <https://www.scielo.org.mx/scielo.php?pid=S2007-80642024000100102&script=sci_arttext> (`HTTP 200`)
- **Scope Boundary:** Live atlas-lineage.json covers this exact SciELO URL under DEC-000053, while country-guidelines.json covers MX diabetes via a separate Totonac FINDRISC validation study (DEC-000366). As a single-community observational survey, findings cannot be generalized to all Mesoamerican Indigenous peoples, and no claim is clinically promoted by this crosswalk.

### `#45` — `RDI-018`: Diagnóstico de diabetes mellitus — Sociedade Brasileira de Diabetes

- **Condition / Geography:** `diabetes` · Brazil (ISO: BR; M49: 076) (`BR`)
- **Source Category:** `national_guideline`
- **Appraisal Status:** `covered_in_bridge_approved_scoped`
- **Verified `atlas/data.js` ID(s):** `B:B-BR-SBD`
- **Live Bridge / Lineage IDs:** Bridge exact: `SEED-BRIDGE-003`; Bridge alt same-ISO: —; Atlas Lineage: `SEED-ATLAS-003`
- **Probed URL(s):** <https://diretriz.diabetes.org.br/diagnostico-de-diabetes-mellitus/> (`HTTP 200`)
- **Scope Boundary:** Live country-guidelines.json (SEED-BRIDGE-003) and atlas-lineage.json (SEED-ATLAS-003) both cover this exact SBD 2026 URL. Scope is bounded to Brazil's clinical setting (explicitly declining ethnicity as an independent screening factor) rather than all South America, and no claim is clinically promoted by this crosswalk.

### `#46` — `RDI-019`: Diabetes Canada: Type 2 Diabetes and Indigenous Peoples (Chapter 38)

- **Condition / Geography:** `diabetes` · Canada (First Nations, Inuit and Métis; ISO CA, M49 124) (`CA`)
- **Source Category:** `Indigenous-focused clinical guidance; 2018`
- **Appraisal Status:** `same_country_different_source_in_bridge`
- **Verified `atlas/data.js` ID(s):** `B:B-CA-DC`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: `DEC-000361`; Atlas Lineage: —
- **Probed URL(s):** <https://guidelines.diabetes.ca/GuideLines/media/Docs/cpg/Ch38-Type-2-Diabetes-and-Indigenous-Peoples.pdf> (`HTTP 200`)
- **Scope Boundary:** Live country-guidelines.json covers Canada diabetes via DEC-000361 (Diabetes Canada Chapter 4 adult screening), whereas 2018 Chapter 38 on Indigenous Peoples is absent from both country-guidelines.json and atlas-lineage.json. This remains a pending candidate clinical-guidance record, and no claim is clinically promoted by this crosswalk.

### `#47` — `RDI-020`: A common Greenlandic TBC1D4 variant confers muscle insulin resistance and type 2 diabetes

- **Condition / Geography:** `diabetes` · Greenland (Greenlandic Inuit; ISO GL, M49 304) (`GL`)
- **Source Category:** `Population genetics study; 2014`
- **Appraisal Status:** `covered_in_atlas_lineage_only`
- **Verified `atlas/data.js` ID(s):** —
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: —; Atlas Lineage: `DEC-000069`
- **Probed URL(s):** <https://pubmed.ncbi.nlm.nih.gov/25043022/> (`HTTP 203`)
- **Scope Boundary:** Live atlas-lineage.json tracks this exact PMID 25043022 genetics study under DEC-000069, while country-guidelines.json has no bridge record for Greenland diabetes. As an observational population-genetics finding rather than a clinical guideline, it stays bounded to specialist review and no claim is clinically promoted by this crosswalk.

### `#48` — `RDI-021`: Samoa Ministry of Health National Diabetes Guidelines

- **Condition / Geography:** `diabetes` · Samoa (ISO WS, M49 882) (`WS`)
- **Source Category:** `Ministry of Health local guideline; 2024`
- **Appraisal Status:** `covered_in_bridge_approved_scoped`
- **Verified `atlas/data.js` ID(s):** `A:gov-882-001`, `B:B-NZ-NZSSD`
- **Live Bridge / Lineage IDs:** Bridge exact: `DEC-000032`; Bridge alt same-ISO: —; Atlas Lineage: —
- **Probed URL(s):** <https://dm-mohsamoa.nzssd.org.nz/> (`HTTP 200`)
- **Scope Boundary:** Live country-guidelines.json explicitly covers this exact URL and guideline under DEC-000032 for Samoa (while atlas-lineage.json separately records Samoa's multi-NCD primary care protocol under DEC-000295). Live coverage is strictly scoped to Samoa's healthcare jurisdiction, and no claim is clinically promoted by this crosswalk.

### `#49` — `RDI-022`: NZSSD: Screening for diabetes in asymptomatic adults (Section 1.1.2)

- **Condition / Geography:** `diabetes` · New Zealand (Māori and Pacific populations; ISO NZ, M49 554) (`NZ`)
- **Source Category:** `Professional-society screening guidance`
- **Appraisal Status:** `covered_in_bridge_approved_scoped`
- **Verified `atlas/data.js` ID(s):** `B:B-NZ-NZSSD`
- **Live Bridge / Lineage IDs:** Bridge exact: `SEED-BRIDGE-002`; Bridge alt same-ISO: —; Atlas Lineage: `SEED-ATLAS-002`
- **Probed URL(s):** <https://www.t2dm.nzssd.org.nz/Section-112-Screening-for-diabetes-in-asymptomatic-adults> (`HTTP 200`)
- **Scope Boundary:** Exact URL and NZSSD Section 1.1.2 guidance are covered in both country-guidelines.json (SEED-BRIDGE-002) and atlas-lineage.json (SEED-ATLAS-002). Coverage is bounded to New Zealand's clinical screening system rather than diaspora testing rules, and no claim is clinically promoted by this crosswalk.

### `#50` — `RDI-023`: Australian Type 2 Diabetes Risk Assessment Tool (AUSDRISK)

- **Condition / Geography:** `diabetes` · Australia (First Nations / Aboriginal and Torres Strait Islander context; ISO AU, M49 036) (`AU`)
- **Source Category:** `Government risk-assessment document; 2025`
- **Appraisal Status:** `candidate_guideline_pending_clinical_appraisal`
- **Verified `atlas/data.js` ID(s):** `A:gov-036-001`, `B:B-AU-BAKER`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: —; Atlas Lineage: `DEC-000087`
- **Probed URL(s):** <https://www.health.gov.au/sites/default/files/2025-03/the-australian-type-2-diabetes-risk-assessment-tool-ausdrisk-pdf-version.pdf> (`timeout`)
- **Scope Boundary:** Live atlas-lineage.json records the 2010 MJA AUSDRISK derivation paper (DEC-000087), whereas the 2025 health.gov.au PDF is absent from country-guidelines.json and timed out during probing. This government risk-assessment tool remains pending clinical appraisal, and no claim is clinically promoted by this crosswalk.

### `#51` — `RHT-001`: The Japanese Society of Hypertension Guidelines for the management of elevated blood pressure and hypertension 2025 (JSH2025)

- **Condition / Geography:** `hypertension` · Japan (ISO JP, M49 392) (`JP`)
- **Source Category:** `National professional guideline; 2025 edition / Jan 2026 publication`
- **Appraisal Status:** `covered_in_bridge_approved_scoped`
- **Verified `atlas/data.js` ID(s):** `B:B-JP-JSH`
- **Live Bridge / Lineage IDs:** Bridge exact: `SEED-BRIDGE-004`; Bridge alt same-ISO: —; Atlas Lineage: `SEED-ATLAS-004`
- **Probed URL(s):** <https://doi.org/10.1038/s41440-025-02462-y> (`HTTP 503`)
- **Scope Boundary:** Although the DOI target at nature.com returned HTTP 503 during probing, JSH2025 is explicitly covered via its resolved URL in country-guidelines.json (SEED-BRIDGE-004) and atlas-lineage.json (SEED-ATLAS-004). Coverage applies only to Japanese clinical practice thresholds, and no claim is clinically promoted by this crosswalk.

### `#52` — `RHT-002`: Indonesian Ministry of Health national hypertension guideline (PNPK Tata Laksana Hipertensi Dewasa 2026)

- **Condition / Geography:** `hypertension` · Indonesia (ISO ID, M49 360) (`ID`)
- **Source Category:** `National clinical protocol (PNPK); 2026`
- **Appraisal Status:** `candidate_guideline_pending_clinical_appraisal`
- **Verified `atlas/data.js` ID(s):** `A:gov-360-001`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: —; Atlas Lineage: —
- **Probed URL(s):** <https://www.kemkes.go.id/eng/pnpk-hipertensi-dewasa-kemenkes-2026> (`ssl_error`)
- **Scope Boundary:** Indonesia adult hypertension guidance (kemkes.go.id 2026 PNPK) is absent from both country-guidelines.json and atlas-lineage.json, and its URL failed SSL verification during probing. It remains a pending national protocol candidate, and no claim is clinically promoted by this crosswalk.

### `#53` — `RHT-003`: 2026 ISH guidelines for the management of hypertension in Africa: ISH African Regional Advisory Group & PASCAR

- **Condition / Geography:** `hypertension` · Sub-Saharan Africa (M49 202; anchored in live records to ZA and NG) (`ZA, NG`)
- **Source Category:** `Pan-African regional expert guideline; 2026`
- **Appraisal Status:** `covered_in_bridge_approved_scoped`
- **Verified `atlas/data.js` ID(s):** `D:ISH`, `D:PASCAR`
- **Live Bridge / Lineage IDs:** Bridge exact: `SEED-BRIDGE-005`; Bridge alt same-ISO: —; Atlas Lineage: `SEED-ATLAS-005`, `DEC-000047`
- **Probed URL(s):** <https://pubmed.ncbi.nlm.nih.gov/42554264/> (`HTTP 203`)
- **Scope Boundary:** Exact PMID 42554264 guidance is covered in country-guidelines.json (SEED-BRIDGE-005, ZA) and atlas-lineage.json (SEED-ATLAS-005, ZA; DEC-000047, NG). Scope is bounded to resource-adapted regional primary-care delivery rather than ancestry-specific blood pressure targets, and no claim is clinically promoted by this crosswalk.

### `#54` — `RLD-001`: Japan Atherosclerosis Society Adult Familial Hypercholesterolemia Guideline 2022 — June 2025 Focused Update

- **Condition / Geography:** `high_chol` · Japan (ISO JP, M49 392) (`JP`)
- **Source Category:** `Professional guideline (2025 focused update to 2022 FH guideline)`
- **Appraisal Status:** `covered_in_bridge_approved_scoped`
- **Verified `atlas/data.js` ID(s):** `B:B-JP-JAS`
- **Live Bridge / Lineage IDs:** Bridge exact: `DEC-000016`; Bridge alt same-ISO: `SEED-BRIDGE-006`; Atlas Lineage: `SEED-ATLAS-006`
- **Probed URL(s):** <https://www.j-athero.org/jp/publications/guideline/> (`HTTP 200`)
- **Scope Boundary:** Live country-guidelines.json explicitly covers this exact URL and 2025 focused HoFH update under DEC-000016 (alongside the broader 2022 JAS dyslipidemia guideline in SEED-BRIDGE-006 and SEED-ATLAS-006). Coverage is narrowly bounded to homozygous familial hypercholesterolemia rather than general cholesterol screening, and no claim is clinically promoted by this crosswalk.

### `#55` — `RGT-001`: 2024 Update of Chinese Guidelines for Diagnosis and Treatment of Hyperuricemia and Gout Part I: Recommendations for General Patients

- **Condition / Geography:** `gout` · China (ISO CN, M49 156) (`CN`)
- **Source Category:** `National expert guideline; 2024 update (published 2025)`
- **Appraisal Status:** `covered_in_bridge_approved_scoped`
- **Verified `atlas/data.js` ID(s):** `B:B-CN-CSE`
- **Live Bridge / Lineage IDs:** Bridge exact: `SEED-BRIDGE-008`; Bridge alt same-ISO: —; Atlas Lineage: `SEED-ATLAS-008`, `DEC-000058`
- **Probed URL(s):** <https://pmc.ncbi.nlm.nih.gov/articles/PMC12280528/> (`HTTP 200`)
- **Scope Boundary:** Exact PMC12280528 guideline is covered in country-guidelines.json (SEED-BRIDGE-008) and atlas-lineage.json (SEED-ATLAS-008, DEC-000058). Scope is restricted to clinician management of hyperuricemia and gout in China rather than ancestry-based user advice, and no claim is clinically promoted by this crosswalk.

### `#56` — `RGT-002`: Japanese Society of Gout and Uric & Nucleic Acids guideline 3rd edition

- **Condition / Geography:** `gout` · Japan (ISO JP, M49 392) (`JP`)
- **Source Category:** `National society guideline (3rd edition 2018; 2022 supplement)`
- **Appraisal Status:** `covered_in_atlas_lineage_only`
- **Verified `atlas/data.js` ID(s):** `B:B-JP-JSG`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: `DEC-000708`; Atlas Lineage: `DEC-000049`
- **Probed URL(s):** <https://www.tukaku.jp/en/guideline/> (`HTTP 200`)
- **Scope Boundary:** The exact tukaku.jp guideline index is present only in atlas-lineage.json (DEC-000049), while country-guidelines.json covers Japan gout via a secondary 2025 practitioner-attitude study referencing the 3rd edition (DEC-000708, PMC12095857). Direct primary-edition text verification remains open, and no claim is clinically promoted by this crosswalk.

### `#57` — `RLC-001`: Genetic and environmental factors associated with lactose digestion in African populations

- **Condition / Geography:** `lactose` · East Africa / pastoralist populations (M49 014; anchored in live records to KE, M49 404) (`KE`)
- **Source Category:** `Africa-focused PRISMA systematic review; 2026`
- **Appraisal Status:** `covered_in_bridge_approved_scoped`
- **Verified `atlas/data.js` ID(s):** —
- **Live Bridge / Lineage IDs:** Bridge exact: `SEED-BRIDGE-009`; Bridge alt same-ISO: —; Atlas Lineage: `SEED-ATLAS-009`
- **Probed URL(s):** <https://doi.org/10.1152/physiolgenomics.00268.2025> (`HTTP 403`)
- **Scope Boundary:** Although the publisher DOI returned HTTP 403 during probing, this exact 2026 review is covered via its PubMed record (PMID 41369576) in country-guidelines.json (SEED-BRIDGE-009) and atlas-lineage.json (SEED-ATLAS-009). It is an evidence synthesis distinguishing lactase genotype from symptomatic intolerance rather than a clinical guideline, and no claim is clinically promoted by this crosswalk.

### `#58` — `RCD-001`: Prevalence of adult celiac disease in India: regional variations and associations

- **Condition / Geography:** `celiac` · India (North, Northeast and South India; ISO IN, M49 356) (`IN`)
- **Source Category:** `Large multi-region population study; 2016`
- **Appraisal Status:** `covered_in_bridge_approved_scoped`
- **Verified `atlas/data.js` ID(s):** —
- **Live Bridge / Lineage IDs:** Bridge exact: `SEED-BRIDGE-011`; Bridge alt same-ISO: —; Atlas Lineage: `SEED-ATLAS-011`, `DEC-000050`
- **Probed URL(s):** <https://pubmed.ncbi.nlm.nih.gov/26729543/> (`HTTP 203`)
- **Scope Boundary:** Exact PMID 26729543 study is covered in country-guidelines.json (SEED-BRIDGE-011) and atlas-lineage.json (SEED-ATLAS-011, DEC-000050). It is an observational multi-region prevalence study linking celiac prevalence to regional wheat intake rather than a clinical guideline, and no claim is clinically promoted by this crosswalk.

### `#59` — `RCD-002`: Epidemiology of Celiac Disease in Western Iran during 2019–2021

- **Condition / Geography:** `celiac` · Iran (Kermanshah, Western Iran; ISO IR, M49 364) (`IR`)
- **Source Category:** `Single-province clinical-record study; 2024`
- **Appraisal Status:** `covered_in_atlas_lineage_only`
- **Verified `atlas/data.js` ID(s):** —
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: —; Atlas Lineage: `DEC-000061`
- **Probed URL(s):** <https://pubmed.ncbi.nlm.nih.gov/38665986/> (`HTTP 203`)
- **Scope Boundary:** Live atlas-lineage.json covers PMID 38665986 under DEC-000061, whereas country-guidelines.json contains no celiac record for Iran. As a single-province clinical-record study rather than national prevalence or clinical guidance, it remains unbridged, and no claim is clinically promoted by this crosswalk.

### `#60` — `RFE-001`: EASL Clinical Practice Guidelines on haemochromatosis

- **Condition / Geography:** `hemochromatosis` · Europe (ISO EU, M49 150) (`EU`)
- **Source Category:** `European multi-country clinical guideline; 2022`
- **Appraisal Status:** `covered_in_bridge_approved_scoped`
- **Verified `atlas/data.js` ID(s):** `D:EASL`
- **Live Bridge / Lineage IDs:** Bridge exact: `SEED-BRIDGE-012`; Bridge alt same-ISO: —; Atlas Lineage: `SEED-ATLAS-012`
- **Probed URL(s):** <https://pubmed.ncbi.nlm.nih.gov/35662478/> (`HTTP 203`)
- **Scope Boundary:** Exact PMID 35662478 guideline is covered in country-guidelines.json (SEED-BRIDGE-012) and atlas-lineage.json (SEED-ATLAS-012). Scope distinguishes confirmed HFE genotype and iron phenotypes from ethnic inference, and no claim is clinically promoted by this crosswalk.

### `#61` — `RFE-002`: Iron overload is not the same everywhere: Particularities of iron-metabolism gene mutations in Brazil and a proposal for the investigation and management of iron overload in this population

- **Condition / Geography:** `hemochromatosis` · Brazil (ISO BR, M49 076) (`BR`)
- **Source Category:** `Brazilian clinical genetics review/proposal; 2025`
- **Appraisal Status:** `covered_in_bridge_approved_scoped`
- **Verified `atlas/data.js` ID(s):** `C:journal:BRA_RBHH`
- **Live Bridge / Lineage IDs:** Bridge exact: `SEED-BRIDGE-013`; Bridge alt same-ISO: —; Atlas Lineage: `SEED-ATLAS-013`, `DEC-000059`
- **Probed URL(s):** <https://pubmed.ncbi.nlm.nih.gov/40378601/> (`HTTP 203`)
- **Scope Boundary:** Exact PMID 40378601 review and proposal is covered in country-guidelines.json (SEED-BRIDGE-013) and atlas-lineage.json (SEED-ATLAS-013, DEC-000059). It is a Brazilian genetics review proposing adapted diagnostic investigation rather than a formal ministry guideline, and no claim is clinically promoted by this crosswalk.

### `#62` — `RFE-003`: Hemochromatosis: Hemocromatose (Portuguese Journal of Internal Medicine)

- **Condition / Geography:** `hemochromatosis` · Portugal (ISO PT, M49 620) (`PT`)
- **Source Category:** `Local clinical review; 2024/2025`
- **Appraisal Status:** `covered_in_atlas_lineage_only`
- **Verified `atlas/data.js` ID(s):** `B:B-PT-SPMI`
- **Live Bridge / Lineage IDs:** Bridge exact: —; Bridge alt same-ISO: —; Atlas Lineage: `DEC-000060`
- **Probed URL(s):** <https://revista.spmi.pt/index.php/rpmi/article/view/2578> (`HTTP 200`)
- **Scope Boundary:** Live atlas-lineage.json covers this exact RPMI article under DEC-000060, while country-guidelines.json contains no hemochromatosis record for Portugal. As a local clinical review article rather than national society guidance, it remains outside the bridge, and no claim is clinically promoted by this crosswalk.

---

## 5. Probe & Governance Notes

- **Probe date:** `2026-12-27T00:38:01Z` (read-only polite HTTPS GET; HTTP `403`, `503` backend error on `doi.org/10.1038/s41440-025-02462-y`, TLS negotiation alert on `kemkes.go.id`, and PDF timeout on `health.gov.au` are recorded transparently without bypassing publisher controls).
- **No blanket clinical validation:** Crosswalk membership links a claim to the organization that authored, endorsed, or hosted the cited source. National or regional guidance must not be applied as ancestry-determined individual rules or substituted for clinician review.
- **Wave 11 `atlas/data.js` enrichment (`2026-12-26`):** Ten HTTP-`200`-verified external organizations from Section 3 (`B:B-FI-DUODECIM`, `B:B-ES-SEMI`, `B:B-CN-CDS`, `B:B-CN-CSE`, `B:B-IN-ICMR`, `B:B-PK-PES`, `B:B-SA-SHA`, `B:B-NZ-NZSSD`, `B:B-AU-BAKER`, `B:B-PT-SPMI`) plus `#154` `#121` (`B:B-IE-CSI`) were added to `atlas/data.js` (`674` → `685` institutions, exact 9-key schema, 100% `1,736`-cell coverage parity). The Finnish Society of Internal Medicine (`https://ssly.fi/`) returned `HTTP 202` with `x-amzn-waf-action: challenge` and empty body and was strictly skipped without bypassing anti-bot controls. Remaining journal publishers, hospitals, and consortia stay documented cleanly as `— (external)`.
- **Dataset counts synced to Wave 10/11 (`2026-12-26`):** `data/country-guidelines.json` = `275` `APPROVED_SCOPED` comparisons across `137` jurisdictions; `data/atlas-lineage.json` = `328` `APPROVED_SCOPED` entries; `atlas/data.js` = `685` institutions across `248` UN M49 areas. Note: Section 2 live IDs reflect Wave 10 exact/alt matches; `RHT-003` (`#53`) also has alt same-ISO `DEC-000340` in `country-guidelines.json`.
