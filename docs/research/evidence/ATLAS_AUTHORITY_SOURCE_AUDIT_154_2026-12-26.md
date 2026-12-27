# Atlas Authority & Regional Source Verification Audit (`#154`)

**Date:** 2026-12-26  
**Parent Issues:** `#154` (keeping **open** pending 24 unresolved publisher-block, imprint/issuer, and primary-source follow-ups), `#64`, `#66`  
**Scope:** Read-only verification audit of all **51** consolidated Global Atlas authority, international-network, and local-organization source items (`#76`–`#126`: 21 `TD-SRC-*` checks, 5 Team B publisher-imprint/issuer checks, and 25 Team B local-source checks) against live `main` (`atlas/data.js`: 248 UN M49 areas, 685 institutions including +11 Wave 11 external orgs; `atlas/globe-data.js`: 616 nodes, 850 edges; `data/atlas-lineage.json`: 328 `APPROVED_SCOPED` records).  
**Governance boundary:** Zero edits were made to `data/country-guidelines.json`, `data/atlas-lineage.json`, or `data/folklore-clusters.json`. No source or organization listed here receives blanket clinical validation; clinical appraisals remain separately gated under `#27`.

---

## 1. Executive Summary

| Metric | Count | Notes |
| --- | ---: | --- |
| Total audited items (`#76`–`#126`) | 51 | 21 `TD-SRC-*`, 5 imprint/issuer (`#97`–`#101`), 25 Team B local sources (`#102`–`#126`) |
| Verified or bounded with zero live repo mismatch | 27 | 21/21 `TD-SRC-*` (`#76`–`#96`) and 6/30 Team B items (`#102`, `#106`, `#107`, `#109`, `#119`, `#121`) |
| Remaining open action items | 24 | 5 imprint/issuer (`#97`–`#101`), 11 publisher-block/TLS/404/500/DNS errors, 7 unresolved source gaps, 1 attribution check (`#113`) |
| Unique primary HTTPS URLs probed (`#154` + `#153` pool) | 103 | 79 `HTTP 2xx`, 12 `403`, 5 TLS/cert, 3 `5xx`, 2 DNS/reset, 1 `404`, 1 timeout |

### Verification Outcome Breakdown

| Outcome Classification | Count | Meaning |
| --- | ---: | --- |
| `verified_public_source` | 3 | Direct first-party public document retrieved (`HTTP 2xx`) and aligned with live repo representation |
| `verified_with_bounded_scope` | 13 | Verified with explicit scope limits (date, denominator, snapshot, or role boundary) |
| `bounded_non_public_instrument` | 5 | Underlying treaty, host agreement, MoU, or accession instrument is non-public; live repo avoids asserting unverified edges |
| `bounded_secondary_or_dated_snapshot` | 2 | Secondary report or historical snapshot preserved without over-claiming current operational status |
| `open_disputed_date_or_count` | 3 | Conflicting dates or aggregate membership counts documented; live repo avoids asserting disputed numbers |
| `bounded_imprint_or_issuer_question` | 5 | Original issuer, translation colophon, or publication-country imprint requires first-party confirmation (`#97`–`#101`) |
| `bounded_publisher_block_or_error` | 13 | Remote host returned HTTP `403`, `404`, `500`, TLS hostname error, DNS failure, or connection reset during polite automated probing |
| `open_unresolved_source_gap` | 7 | JavaScript-gated shell, redirect to generic homepage, missing original PDF, or conflicting clinical claim text |

> **Disposition of `#154`:** Keeping `#154` **open**. All 21 institutional/international-network checks (`#76`–`#96`) are verified or explicitly bounded with zero live `atlas/data.js` or `globe-data.js` mismatches, and 6 Team B items (`#102`, `#106`, `#107`, `#109`, `#119`, `#121`) are verified/bounded (`#106` and `#109` return `HTTP 200`, `#102` is confirmed via PMC full text, and `#121` `B:B-IE-CSI` is now integrated into live `atlas/data.js`). Deep PDF/passive-DOM follow-ups completed `2026-12-26` on `#103`, `#104`, `#105`, `#112`, and `#113` confirmed chart denominators (`#112`), ethics-pending trial status (`#105`), unlinked/absent artifacts (`#103`/`#104`), and absent Ilisimatusarfik colophon attribution (`#113`). The remaining 24 Team B items stay open until publisher-side colophons, unlinked/absent PDFs, TLS/404/DNS-broken sources, and clinical-text/attribution conflicts are resolved.

---

## 2. Complete 51-Item Verification Table (`#76`–`#126`)

| Issue | Ref ID | Area / Network | Verified `atlas/data.js` ID(s) | Probe Status | Outcome | Repo Reconciled |
| --- | --- | --- | --- | --- | --- | --- |
| `#76` | `TD-SRC-284` | D:PAHO / BS, TC | `D:PAHO`, `D:WHO_AMRO`, `D:WHO_MCO_BAHAMAS`, `A:gov-044-001`, `A:gov-796-001` | `HTTP 200` | `open_disputed_date_or_count` | Verified / bounded |
| `#77` | `TD-SRC-112` | D:WHO / WHO_MCO_* & WHO_LIAISON_FSM | `D:WHO`, `D:WHO_LIAISON_FSM`, `D:WHO_MCO_BAHAMAS`, `D:WHO_MCO_BARBADOS`, `D:WHO_MCO_JAMAICA`, `D:WHO_MCO_MALAYSIA`, `D:WHO_MCO_SAMOA`, `D:WHO_MCO_SOUTH_PACIFIC`, `D:WHO_MCO_TRINIDAD`, `D:WHO_OFFICE_MADAGASCAR` | `HTTP 200` | `bounded_non_public_instrument` | Verified / bounded |
| `#78` | `TD-SRC-126` | D:WHO_MCO_BARBADOS / D:PAHO | `D:WHO_MCO_BARBADOS`, `D:PAHO`, `D:WHO_AMRO`, `A:gov-052-001`, `A:gov-312-001` | `HTTP 200` | `verified_with_bounded_scope` | Verified / bounded |
| `#79` | `TD-SRC-128` | D:WHO_MCO_JAMAICA / BM (m49:060) | `D:WHO_MCO_JAMAICA`, `D:PAHO`, `D:WHO_AMRO`, `A:gov-060-001` | `HTTP 200` | `verified_public_source` | Verified / bounded |
| `#80` | `TD-SRC-129` | D:WHO_MCO_JAMAICA / KY (m49:136) | `D:WHO_MCO_JAMAICA`, `D:PAHO`, `D:WHO_AMRO`, `A:gov-136-001` | `HTTP 200` | `verified_public_source` | Verified / bounded |
| `#81` | `TD-SRC-130` | D:WHO_MCO_BAHAMAS / TC (m49:796) | `D:WHO_MCO_BAHAMAS`, `D:PAHO`, `D:WHO_AMRO`, `A:gov-796-001` | `HTTP 200` | `verified_public_source` | Verified / bounded |
| `#82` | `TD-SRC-195` | D:WHO_EURO / GL (m49:304) | `D:WHO_EURO`, `D:WHO`, `A:gov-304-001` | `HTTP 200` | `bounded_non_public_instrument` | Verified / bounded |
| `#83` | `TD-SRC-293` | D:AFRICA_APPM / GH (m49:288) | `D:AFRICA_APPM`, `D:AFRICA_CDC`, `D:AU`, `A:gov-288-001` | `HTTP 200` | `bounded_non_public_instrument` | Verified / bounded |
| `#84` | `TD-SRC-294` | D:AFRICA_APPM / NA (m49:516) | `D:AFRICA_APPM`, `D:AFRICA_CDC`, `D:WHO_AFRO`, `A:gov-516-001` | `HTTP 200` | `bounded_non_public_instrument` | Verified / bounded |
| `#85` | `TD-SRC-118` | D:AFRICA_APPM / D:AFRICA_CDC | `D:AFRICA_APPM`, `D:AFRICA_CDC`, `D:AU` | `ssl_error` | `bounded_publisher_block_or_error` | Verified / bounded |
| `#86` | `TD-SRC-119` | D:AFRICA_APPM / EG (m49:818) | `D:AFRICA_APPM`, `D:AFRICA_CDC`, `A:gov-818-001` | `HTTP 200` | `bounded_non_public_instrument` | Verified / bounded |
| `#87` | `TD-SRC-295` | D:AFRICA_APPM / TN (m49:788), LY (m49:434) | `D:AFRICA_APPM`, `D:AFRICA_CDC`, `A:gov-788-001`, `A:gov-434-001` | `HTTP 403` | `bounded_publisher_block_or_error` | Verified / bounded |
| `#88` | `TD-SRC-298` | D:AFRICA_APPM / LY (m49:434) | `D:AFRICA_APPM`, `D:AFRICA_CDC`, `A:gov-434-001` | `HTTP 200` | `bounded_secondary_or_dated_snapshot` | Verified / bounded |
| `#89` | `TD-SRC-014` | D:AOECS | `D:AOECS` | `HTTP 200` | `open_disputed_date_or_count` | Verified / bounded |
| `#90` | `TD-SRC-325` | D:AOECS | `D:AOECS` | `HTTP 200` | `verified_with_bounded_scope` | Verified / bounded |
| `#91` | `TD-SRC-205` | D:IDF (North America & Caribbean) | `D:IDF` | `HTTP 200` | `open_disputed_date_or_count` | Verified / bounded |
| `#92` | `TD-SRC-332` | D:IDF / CW (m49:531) | `D:IDF`, `A:gov-531-001` | `HTTP 200` | `verified_with_bounded_scope` | Verified / bounded |
| `#93` | `TD-SRC-008` | D:HAEMO_INT | `D:HAEMO_INT` | `HTTP 200` | `verified_with_bounded_scope` | Verified / bounded |
| `#94` | `TD-SRC-024` | D:PAHO_HEARTS / D:PAHO / D:WHO_HEARTS | `D:PAHO_HEARTS`, `D:PAHO`, `D:WHO_HEARTS`, `D:WHL` | `HTTP 200` | `verified_with_bounded_scope` | Verified / bounded |
| `#95` | `TD-SRC-025` | D:PAHO_HEARTS / Americas | `D:PAHO_HEARTS`, `D:PAHO`, `D:WHO_HEARTS` | `HTTP 200` | `verified_with_bounded_scope` | Verified / bounded |
| `#96` | `TD-SRC-131` | D:WHO_MCO_TRINIDAD / AW, BQ, CW, SX | `D:WHO_MCO_TRINIDAD`, `D:PAHO`, `A:gov-531-001`, `A:gov-533-001`, `A:gov-534-001`, `A:gov-535-001`, `A:gov-780-001` | `HTTP 200` | `bounded_secondary_or_dated_snapshot` | Verified / bounded |
| `#97` | `B-PA-SPC` | PA (591) · hypertension | `D:INTER_AMERICAN`, `D:PAHO`, `D:PAHO_HEARTS`, `D:WHO_AMRO` | `HTTP 200`, `HTTP 200` | `bounded_imprint_or_issuer_question` | Open follow-up |
| `#98` | `B-PT-SPG` | PT (620) · lactose | `B:B-PT-SPG` | `HTTP 200` | `bounded_imprint_or_issuer_question` | Open follow-up |
| `#99` | `B-PT-SPGP` | PT (620) · celiac | `B:B-PT-SPGP` | `HTTP 200` | `bounded_imprint_or_issuer_question` | Open follow-up |
| `#100` | `B-SS-UJMED` | SS (728) · hypertension | `B:B-SS-UJMED` | `HTTP 200`, `HTTP 200` | `bounded_imprint_or_issuer_question` | Open follow-up |
| `#101` | `B-TD-UNDFSSH` | TD (148) · hypertension | `B:B-TD-UNDFSSH` | `HTTP 403`, `HTTP 403` | `bounded_imprint_or_issuer_question` | Open follow-up |
| `#102` | `B-RW-RDA` | RW (646) · diabetes | `B:B-RW-RDA` | `HTTP 403` | `verified_with_bounded_scope` | Verified / bounded |
| `#103` | `B-SN-SOSECAR` | SN (686) · hypertension | `B:B-SN-SOSECAR` | `HTTP 200` | `open_unresolved_source_gap` | Open follow-up |
| `#104` | `B-PT-SPD` | PT (620) · diabetes | `B:B-PT-SPD` | `HTTP 200` | `open_unresolved_source_gap` | Open follow-up |
| `#105` | `B-WS-SIMR` | WS (882) · diabetes, hypertension | — | `HTTP 200` | `open_unresolved_source_gap` | Open follow-up |
| `#106` | `B-AT-FHCHOL` | AT (040) · high_chol | `B:B-AT-FHCHOL` | `HTTP 200` | `verified_with_bounded_scope` | Verified / bounded |
| `#107` | `B-BM-BDA` | BM (060) · diabetes | `B:B-BM-BDA` | `HTTP 200` | `verified_with_bounded_scope` | Verified / bounded |
| `#108` | `B-CN-FHCHINA` | CN (156) · high_chol | `B:B-CN-FHCHINA` | `HTTP 403` | `bounded_publisher_block_or_error` | Open follow-up |
| `#109` | `B-PK-DAP` | PK (586) · diabetes | `B:B-PK-DAP` | `HTTP 200` | `verified_with_bounded_scope` | Verified / bounded |
| `#110` | `B-AR-SAR` | AR (032) · gout | `B:B-AR-SAR` | `HTTP 200`, `HTTP 500` | `open_unresolved_source_gap` | Open follow-up |
| `#111` | `B-SE-SGF` | SE (752) · hemochromatosis | — | `HTTP 200` | `open_unresolved_source_gap` | Open follow-up |
| `#112` | `B-VU-WSB` | VU (548) · hypertension | — | `HTTP 200` | `open_unresolved_source_gap` | Open follow-up |
| `#113` | `B-GL-ILISIMATUSARFIK` | GL (304) · diabetes, hypertension, high_chol | — | `HTTP 200` | `verified_with_bounded_scope` | Open follow-up |
| `#114` | `B-ST-USTPICS` | ST (678) · hypertension | — | `HTTP 200` | `bounded_publisher_block_or_error` | Open follow-up |
| `#115` | `B-SY-DAMMED` | SY (760) · celiac | — | `HTTP 200` | `bounded_publisher_block_or_error` | Open follow-up |
| `#116` | `B-TM-TDLU` | TM (795) · hypertension, high_chol | `B:B-TM-TDLU` | `HTTP 404` | `bounded_publisher_block_or_error` | Open follow-up |
| `#117` | `B-IE-CROI` | IE (372) · high_chol | `B:B-IE-CROI` | `HTTP 403` | `bounded_publisher_block_or_error` | Open follow-up |
| `#118` | `B-CL-SCHG` | CL (152) · lactose | — | `HTTP 500` | `bounded_publisher_block_or_error` | Open follow-up |
| `#119` | `B-CA-CCS` | CA (124) · high_chol | `B:B-CA-CCS` | `HTTP 200` | `verified_with_bounded_scope` | Verified / bounded |
| `#120` | `B-LT-LDA` | LT (440) · diabetes | — | `ssl_error` | `bounded_publisher_block_or_error` | Open follow-up |
| `#121` | `B-IE-CSI` | IE (372) · lactose | `B:B-IE-CSI` | `HTTP 200` | `verified_with_bounded_scope` | Verified / integrated |
| `#122` | `B-CL-SCHG` | CL (152) · hemochromatosis | — | `HTTP 200` | `open_unresolved_source_gap` | Open follow-up |
| `#123` | `B-KE-KCS` | KE (404) · hypertension | — | `network_error` | `bounded_publisher_block_or_error` | Open follow-up |
| `#124` | `B-IS-GLUTEN` | IS (352) · celiac | — | `ssl_error` | `bounded_publisher_block_or_error` | Open follow-up |
| `#125` | `B-IE-CROI` | IE (372) · hypertension | `B:B-IE-CROI` | `HTTP 403` | `bounded_publisher_block_or_error` | Open follow-up |
| `#126` | `B-PL-PTR` | PL (616) · gout | — | `network_error` | `bounded_publisher_block_or_error` | Open follow-up |

---

## 3. Institutional & International-Network Checks (`#76`–`#96`, `TD-SRC-*`)

All 21 `TD-SRC-*` checks audit WHO/PAHO host agreements, subregional technical-cooperation scope, African Pooled Procurement Mechanism (`D:AFRICA_APPM`) reporting, `D:AOECS` / `D:IDF` / Haemochromatosis International membership counts, HEARTS country totals, and historical Dutch Caribbean snapshots. Where primary intergovernmental agreements, personnel dates, or member registries are non-public or disputed, live `atlas/data.js` and `globe-data.js` deliberately avoid asserting unverified treaty or signatory edges.

### `#76` — `TD-SRC-284`: Verify Boisson appointment effective date

- **Area / Network:** D:PAHO / BS, TC
- **Outcome:** `open_disputed_date_or_count` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:PAHO`, `D:WHO_AMRO`, `D:WHO_MCO_BAHAMAS`, `A:gov-044-001`, `A:gov-796-001`
- **Live Repository Status:** D:PAHO, D:WHO_AMRO, D:WHO_MCO_BAHAMAS, A:gov-044-001, and A:gov-796-001 are live in atlas/data.js and globe-data.js; m49:044 links to D:PAHO and D:WHO_AMRO while m49:796 links to D:WHO_MCO_BAHAMAS, and neither globe-data.js nor atlas-lineage.json (DEC-000104, DEC-000269) asserts Dr. Boisson's appointment date.
- **Probed URL(s):** <https://www.paho.org/en/news/28-1-2021-new-pahowho-representative-bahamas-and-turks-caicos-islands> (`HTTP 200`)
- **Finding:** The contemporaneous PAHO news release dated 28 January 2021 (ok_2xx) confirms Dr. Eldonna Boisson took up her post as PAHO/WHO Representative for The Bahamas and Turks and Caicos Islands effective 27 January 2021. Internal PAHO personnel and assumption-of-duties records are non-public (bounded_non_public), leaving the retrospective February 2021 date reference unresolved against internal HR records.
- **Bounded Caveat / Remaining Gap:** Internal PAHO HR appointment/arrival records are bounded_non_public, so the January vs. February 2021 event distinction remains documented as an unresolved secondary discrepancy.
- **Disposition Note:** The 28 January 2021 PAHO notice is verified, internal HR records are explicitly bounded as non-public, and live atlas/globe/lineage files assert no disputed date.

### `#77` — `TD-SRC-112`: Verify WHO host-agreement footnote

- **Area / Network:** D:WHO / WHO_MCO_* & WHO_LIAISON_FSM
- **Outcome:** `bounded_non_public_instrument` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:WHO`, `D:WHO_LIAISON_FSM`, `D:WHO_MCO_BAHAMAS`, `D:WHO_MCO_BARBADOS`, `D:WHO_MCO_JAMAICA`, `D:WHO_MCO_MALAYSIA`, `D:WHO_MCO_SAMOA`, `D:WHO_MCO_SOUTH_PACIFIC`, `D:WHO_MCO_TRINIDAD`, `D:WHO_OFFICE_MADAGASCAR`
- **Live Repository Status:** All 9 matched WHO office/liaison nodes and D:WHO exist in atlas/data.js (checked 2026-11-05) and globe-data.js, with multicountry/office coverage edges explicitly dated observed: '2023' and kept separate from 2026 technical-cooperation edges; atlas-lineage.json asserts no host agreements.
- **Probed URL(s):** <https://iris.who.int/bitstream/handle/10665/367811/9789240073272-eng.pdf?sequence=1> (`HTTP 200`)
- **Finding:** The WHO presence in countries, territories and areas: 2023 report (WHA document A76/INF./3, ok_2xx at WHO IRIS) supports 2023 operational office presence and pending host-agreement footnotes. Later bilateral Basic Agreements and executed Host Agreements between WHO and host governments are intergovernmental legal instruments not consolidated in a public treaty archive (bounded_non_public).
- **Bounded Caveat / Remaining Gap:** Executed post-2023 WHO host agreements remain bounded_non_public intergovernmental instruments, so only historical operational presence is supported.
- **Disposition Note:** Live globe-data.js edges already qualify the 2023 WHO report as historical 2023 coverage without asserting legal execution of pending host agreements.

### `#78` — `TD-SRC-126`: Verify PAHO Eastern Caribbean coverage and date

- **Area / Network:** D:WHO_MCO_BARBADOS / D:PAHO
- **Outcome:** `verified_with_bounded_scope` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:WHO_MCO_BARBADOS`, `D:PAHO`, `D:WHO_AMRO`, `A:gov-052-001`, `A:gov-312-001`
- **Live Repository Status:** D:WHO_MCO_BARBADOS exists in atlas/data.js and globe-data.js with 14 technical-cooperation edges (observed: '2026-08-24') citing this notice—including French Saint Martin (m49:663) distinct from Dutch Sint Maarten (m49:534) under D:WHO_MCO_TRINIDAD—plus 12 2023 WHO-report edges; atlas-lineage.json holds DEC-000092 (BB) and DEC-000203 (MF).
- **Probed URL(s):** <https://www.paho.org/en/news/24-8-2026-dr-eva-jane-llopis-assumes-duties-pahowho-representative-barbados-and-eastern> (`HTTP 200`)
- **Finding:** The 24 August 2026 PAHO announcement (ok_2xx) confirms Dr. Eva Jané Llopis assumed duties on that date and names technical cooperation across Barbados, six independent OECS countries, three UK Overseas Territories, and French Caribbean departments including Saint Martin (m49:663). Public PAHO pages do not specify an exact transition date between the undated 13-jurisdiction overview and the 14-jurisdiction count.
- **Bounded Caveat / Remaining Gap:** Internal PAHO service-allocation records specifying when the 13-vs-14 jurisdiction roster changed remain evidence_limited / unpublished.
- **Disposition Note:** All 14 live globe-data.js edges match the dated 24 August 2026 PAHO notice with m49:663 separated from m49:534 and no invented transition date.

### `#79` — `TD-SRC-128`: Verify PAHO Bermuda technical-cooperation source

- **Area / Network:** D:WHO_MCO_JAMAICA / BM (m49:060)
- **Outcome:** `verified_public_source` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:WHO_MCO_JAMAICA`, `D:PAHO`, `D:WHO_AMRO`, `A:gov-060-001`
- **Live Repository Status:** m49:060 (A:gov-060-001, who='') is in atlas/data.js and globe-data.js via edge:fa46005cb44030459080d28e (m49:060 -> D:WHO_MCO_JAMAICA, 'Receives technical cooperation from', observed: '2026-11-05') plus a 2023 WHO-report edge; atlas-lineage.json includes DEC-000100 (BM).
- **Probed URL(s):** <https://www.paho.org/en/bermuda> (`HTTP 200`)
- **Finding:** The official PAHO Bermuda profile (ok_2xx) and PAHO Jamaica/UKOTs technical-cooperation documentation confirm Bermuda receives technical cooperation through the PAHO/WHO Country Office in Jamaica. The live atlas retains this strictly as technical-cooperation coverage without asserting local WHO premises or sovereign WHO membership.
- **Bounded Caveat / Remaining Gap:** Technical-cooperation coverage does not establish local physical PAHO premises or sovereign WHO membership in Bermuda.
- **Disposition Note:** First-party PAHO page returns 200 OK and matches the live globe-data.js technical-cooperation edge without overclaiming.

### `#80` — `TD-SRC-129`: Verify PAHO Cayman Islands technical-cooperation source

- **Area / Network:** D:WHO_MCO_JAMAICA / KY (m49:136)
- **Outcome:** `verified_public_source` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:WHO_MCO_JAMAICA`, `D:PAHO`, `D:WHO_AMRO`, `A:gov-136-001`
- **Live Repository Status:** m49:136 (A:gov-136-001, who='') is in atlas/data.js and globe-data.js via edge:9f015fcfcda902be50ddeb69 (m49:136 -> D:WHO_MCO_JAMAICA, 'Receives technical cooperation from', observed: '2026-11-05') plus a 2023 WHO-report edge; atlas-lineage.json includes DEC-000186 (KY).
- **Probed URL(s):** <https://www.paho.org/en/cayman-islands> (`HTTP 200`)
- **Finding:** The official PAHO Cayman Islands page (ok_2xx) and PAHO Jamaica/UKOTs records confirm Cayman Islands receives technical cooperation facilitated by the PAHO/WHO Country Office in Jamaica. The live graph represents this accurately as technical cooperation rather than local office premises or sovereign membership.
- **Bounded Caveat / Remaining Gap:** Technical-cooperation coverage does not establish local physical PAHO premises or constitutional membership.
- **Disposition Note:** First-party PAHO page returns 200 OK and matches the live globe-data.js technical-cooperation edge.

### `#81` — `TD-SRC-130`: Verify PAHO Turks and Caicos technical-cooperation source

- **Area / Network:** D:WHO_MCO_BAHAMAS / TC (m49:796)
- **Outcome:** `verified_public_source` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:WHO_MCO_BAHAMAS`, `D:PAHO`, `D:WHO_AMRO`, `A:gov-796-001`
- **Live Repository Status:** m49:796 (A:gov-796-001, who='') is in atlas/data.js and globe-data.js via edge:24f9a46798fc6995ce8c4f7d (m49:796 -> D:WHO_MCO_BAHAMAS, 'Receives technical cooperation from', observed: '2026-11-05') plus a 2023 WHO-report edge; atlas-lineage.json includes DEC-000269 (TC).
- **Probed URL(s):** <https://www.paho.org/en/turks-and-caicos-islands> (`HTTP 200`)
- **Finding:** The official PAHO Turks and Caicos Islands profile (ok_2xx) and PAHO Bahamas office documentation confirm technical cooperation is facilitated through the PAHO/WHO Country Office in The Bahamas. The live graph preserves this as non-resident technical cooperation without implying local WHO premises.
- **Bounded Caveat / Remaining Gap:** Shared representation from The Bahamas does not establish a physical PAHO/WHO office in Turks and Caicos.
- **Disposition Note:** First-party PAHO page returns 200 OK and matches the live globe-data.js technical-cooperation edge.

### `#82` — `TD-SRC-195`: Verify Greenland WHO cooperation MoU terms

- **Area / Network:** D:WHO_EURO / GL (m49:304)
- **Outcome:** `bounded_non_public_instrument` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:WHO_EURO`, `D:WHO`, `A:gov-304-001`
- **Live Repository Status:** D:WHO_EURO, D:WHO, and A:gov-304-001 (m49:304, who='') exist in atlas/data.js; globe-data.js omits any WHO regional or MoU edge for m49:304 (linking only A:gov-304-001 -> m49:304), and atlas-lineage.json (DEC-000069) makes no MoU claim.
- **Probed URL(s):** <https://www.who.int/europe/news-room/01-07-2024-strengthening-health-and-well-being-in-greenland--a-landmark-collaboration-agreement-with-who-europe> (`HTTP 200`)
- **Finding:** The 1 July 2024 WHO/Europe press announcement (ok_2xx) confirms signature in Copenhagen of a five-year MoU covering 10 priority areas between WHO Regional Director Dr. Hans Kluge and Greenland Minister of Health Agathe Fontain. The full executed MoU text and any separate commencement provisions are not published in WHO/Europe or Greenland public portals (bounded_non_public).
- **Bounded Caveat / Remaining Gap:** Executed MoU operative clauses remain bounded_non_public, so only the press-reported 1 July 2024 signature and five-year scope are established.
- **Disposition Note:** Live atlas/globe files assert neither WHO constitutional membership for Greenland nor uninspected MoU legal terms.

### `#83` — `TD-SRC-293`: Verify Ghana APPM reported signing

- **Area / Network:** D:AFRICA_APPM / GH (m49:288)
- **Outcome:** `bounded_non_public_instrument` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:AFRICA_APPM`, `D:AFRICA_CDC`, `D:AU`, `A:gov-288-001`
- **Live Repository Status:** D:AFRICA_APPM, D:AFRICA_CDC, D:AU, and A:gov-288-001 (m49:288) exist in atlas/data.js and globe-data.js; globe-data.js contains only D:AFRICA_APPM -> D:AFRICA_CDC ('Operated by') with zero country-level APPM edges, and atlas-lineage.json holds DEC-000150 (GH).
- **Probed URL(s):** <https://www.nvi.gov.gh/news/ghana-moves-to-become-africa-s-vaccine-and-pharmaceutical-manufacturing-hub> (`HTTP 200`)
- **Finding:** The Ghana National Vaccine Institute notice (ok_2xx) and Africa CDC updates confirm Ghana signed an APPM MoU and a Letter of Intent to host the West Africa regional hub. The underlying executed MoU text, commencement date, and binding procurement commitments are not publicly deposited (bounded_non_public).
- **Bounded Caveat / Remaining Gap:** Executed Ghana-Africa CDC APPM instrument text and legal commencement terms remain bounded_non_public.
- **Disposition Note:** Live globe-data.js adds no unverified Ghana APPM treaty edge, and the NVI notice is cleanly bounded as reported signing.

### `#84` — `TD-SRC-294`: Verify Namibia APPM reported agreement

- **Area / Network:** D:AFRICA_APPM / NA (m49:516)
- **Outcome:** `bounded_non_public_instrument` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:AFRICA_APPM`, `D:AFRICA_CDC`, `D:WHO_AFRO`, `A:gov-516-001`
- **Live Repository Status:** D:AFRICA_APPM, D:AFRICA_CDC, D:WHO_AFRO, and A:gov-516-001 (m49:516) exist in atlas/data.js and globe-data.js; globe-data.js asserts no Namibia-to-APPM edge (linking m49:516 only to D:WHO_AFRO and A:gov-516-001), and atlas-lineage.json holds DEC-000221 (NA).
- **Probed URL(s):** <https://www.afro.who.int/countries/namibia/news/dr-tedros-calls-investment-african-health-sovereignty-during-visit-namibia> (`HTTP 200`)
- **Finding:** The WHO AFRO Namibia visit notice (ok_2xx) reports Dr. Tedros witnessing an APPM agreement in Namibia, whereas Africa CDC separately describes Egypt as the first AU Member State to sign the APPM MoU in June 2026. The executed Namibia instrument is not publicly available (bounded_non_public), leaving MoA vs. MoU terminology and exact effective dates unverified.
- **Bounded Caveat / Remaining Gap:** Namibia's executed APPM instrument is bounded_non_public, so cross-issuer first-to-join terminology differences remain unresolved.
- **Disposition Note:** Live repo asserts no Namibia APPM signatory edge and preserves the witnessed-report qualification.

### `#85` — `TD-SRC-118`: Verify APPM eight signed states aggregate

- **Area / Network:** D:AFRICA_APPM / D:AFRICA_CDC
- **Outcome:** `bounded_publisher_block_or_error` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:AFRICA_APPM`, `D:AFRICA_CDC`, `D:AU`
- **Live Repository Status:** D:AFRICA_APPM, D:AFRICA_CDC, and D:AU exist in atlas/data.js and globe-data.js; edge:367552a6c2945e98201198ce links D:AFRICA_APPM -> D:AFRICA_CDC ('Operated by', effective: '2024-02', observed: '2026-10-15') citing this URL, with zero invented state-signatory edges.
- **Probed URL(s):** <https://africacdc.org/news-item/africas-pooled-procurement-mechanism-seeks-to-lower-medical-product-costs/> (`ssl_error`)
- **Finding:** The primary Africa CDC news-item URL failed TLS verification in url_probes.json due to an expired certificate (ssl_error). Public Africa CDC materials confirm AU Assembly endorsement in February 2024 and cite an eight-state aggregate milestone, but no complete dated public signatory register naming all eight states and instruments is available (bounded_non_public).
- **Bounded Caveat / Remaining Gap:** Primary URL has an expired TLS certificate and Africa CDC does not publish a complete dated register of all eight signed states.
- **Disposition Note:** Live globe-data.js only links D:AFRICA_APPM to D:AFRICA_CDC (effective 2024-02) without inventing unnamed state-signatory edges.

### `#86` — `TD-SRC-119`: Verify Egypt APPM participation instrument

- **Area / Network:** D:AFRICA_APPM / EG (m49:818)
- **Outcome:** `bounded_non_public_instrument` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:AFRICA_APPM`, `D:AFRICA_CDC`, `A:gov-818-001`
- **Live Repository Status:** D:AFRICA_APPM, D:AFRICA_CDC, and A:gov-818-001 (m49:818) exist in atlas/data.js and globe-data.js; globe-data.js has no Egypt-to-APPM edge (m49:818 links only to D:WHO_EMRO and A:gov-818-001), and atlas-lineage.json holds DEC-000135 (EG).
- **Probed URL(s):** <https://africacdc.org/news-item/egypt-joins-african-pooled-procurement-mechanism-appm/> (`HTTP 200`)
- **Finding:** Africa CDC's announcement (ok_2xx) reports Egypt became the first AU Member State to sign the APPM MoU in June 2026 at Africa Health ExCon in Cairo. The executed MoU among Africa CDC, Egypt's Ministry of Health/UPA, and related bodies is not publicly posted (bounded_non_public), leaving exact legal scope and the contrast with Namibia's agreement uninspected.
- **Bounded Caveat / Remaining Gap:** Executed Egypt APPM MoU text remains bounded_non_public, so first-state framing vs. Namibia cannot be reconciled from the primary instrument.
- **Disposition Note:** Live repo adds no unverified Egypt APPM edge and cleanly bounds the June 2026 announcement.

### `#87` — `TD-SRC-295`: Verify Tunisia and Libya APPM secondary report

- **Area / Network:** D:AFRICA_APPM / TN (m49:788), LY (m49:434)
- **Outcome:** `bounded_publisher_block_or_error` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:AFRICA_APPM`, `D:AFRICA_CDC`, `A:gov-788-001`, `A:gov-434-001`
- **Live Repository Status:** D:AFRICA_APPM, D:AFRICA_CDC, A:gov-788-001 (m49:788), and A:gov-434-001 (m49:434, Tripoli body only) exist in atlas/data.js and globe-data.js; zero APPM edges exist for Tunisia or Libya, and atlas-lineage.json holds DEC-000277 (TN) and DEC-000198 (LY).
- **Probed URL(s):** <https://apanews.net/tunisia-libya-join-african-pooled-procurement-mechanism/> (`HTTP 403`)
- **Finding:** The primary APA News URL returned HTTP 403 Forbidden (blocked_403) in url_probes.json. While secondary reporting references Tunisia and Libya signing APPM MoUs on the sidelines of a Tunis meeting in late September or October 2026, executed national MoU instruments and primary Africa CDC/ministry texts remain unverified (bounded_non_public).
- **Bounded Caveat / Remaining Gap:** APA News is blocked (403) and primary Tunisia/Libya APPM signed instruments are bounded_non_public.
- **Disposition Note:** Live repo omits unverified Tunisia/Libya APPM edges, preserves Tripoli-only scope for A:gov-434-001, and explicitly bounds the blocked secondary report.

### `#88` — `TD-SRC-298`: Verify Libya APPM and RETAC report

- **Area / Network:** D:AFRICA_APPM / LY (m49:434)
- **Outcome:** `bounded_secondary_or_dated_snapshot` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:AFRICA_APPM`, `D:AFRICA_CDC`, `A:gov-434-001`
- **Live Repository Status:** D:AFRICA_APPM, D:AFRICA_CDC, and A:gov-434-001 (m49:434, Tripoli body only) exist in atlas/data.js and globe-data.js; globe-data.js has no APPM or ReTAC edges for Libya, and atlas-lineage.json holds DEC-000198 (LY).
- **Probed URL(s):** <https://libyaherald.com/2026/10/libya-joins-african-pooled-procurement-mechanism-appm-and-assumes-retac-chairmanship/> (`HTTP 200`)
- **Finding:** The Libya Herald article (ok_2xx, October 2026) is a secondary press report stating the Tripoli Ministry of Health joined APPM and assumed ReTAC chairmanship. Primary Africa CDC, ReTAC, and Libyan ministry instruments separating APPM accession from ReTAC leadership are not publicly available (bounded_non_public).
- **Bounded Caveat / Remaining Gap:** Secondary press reporting combines APPM entry and ReTAC leadership without public primary Africa CDC/ReTAC instruments.
- **Disposition Note:** Live repo asserts neither an APPM edge nor a ReTAC role for Libya and already qualifies A:gov-434-001 as Tripoli-only.

### `#89` — `TD-SRC-014`: Verify AOECS membership classes and counts

- **Area / Network:** D:AOECS
- **Outcome:** `open_disputed_date_or_count` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:AOECS`
- **Live Repository Status:** D:AOECS exists in atlas/data.js (source: https://www.aoecs.org/about-us/members/, checked 2026-11-04, places: [], conditions.celiac), has 0 nodes/edges in globe-data.js, and is absent from atlas-lineage.json.
- **Probed URL(s):** <https://www.aoecs.org/about-us/members/> (`HTTP 200`)
- **Finding:** The AOECS members directory (ok_2xx) and AOECS overview pages display conflicting membership totals across sections (43 full + 1 associate + 3 affiliate/international vs. 41 + 6 snapshots). Public pages do not publish a dated general-assembly membership roll reconciling the transition date or statutes class definitions.
- **Bounded Caveat / Remaining Gap:** Undated public AOECS pages do not reconcile the 43+1+3 vs. 41+6 count discrepancy or provide a dated general-assembly member roll.
- **Disposition Note:** Live atlas/data.js models D:AOECS at network level with places: [] and zero globe-data.js member-class edges, so no repo mismatch exists.

### `#90` — `TD-SRC-325`: Verify AOECS Codex historical observer date

- **Area / Network:** D:AOECS
- **Outcome:** `verified_with_bounded_scope` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:AOECS`
- **Live Repository Status:** D:AOECS exists in atlas/data.js (places: [], conditions.celiac) with 0 nodes/edges in globe-data.js and no entries in atlas-lineage.json; the live repo makes no 1991 Codex admission claim.
- **Probed URL(s):** <https://www.aoecs.org/about-us/friends/governmental-bodies/understanding-codex/> (`HTTP 200`)
- **Finding:** The AOECS Codex explainer (ok_2xx) and FAO Codex Alimentarius observer materials corroborate that AOECS has held Codex observer status since 1991. The original 1991 FAO/WHO Codex Commission admission credential record itself remains uninspected (evidence_limited).
- **Bounded Caveat / Remaining Gap:** The 1991 observer year is corroborated by AOECS and FAO Codex summaries, while the original 1991 admission credential record is uninspected.
- **Disposition Note:** Live repo makes no unverified 1991 Codex credential assertion, and the historical observer year is cleanly bounded.

### `#91` — `TD-SRC-205`: Verify IDF North America/Caribbean count

- **Area / Network:** D:IDF (North America & Caribbean)
- **Outcome:** `open_disputed_date_or_count` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:IDF`
- **Live Repository Status:** D:IDF exists in atlas/data.js (source: https://idf.org/our-network/regions-and-members/, checked 2026-11-04, places: [], conditions.diabetes), has 0 nodes/edges in globe-data.js, and is absent from atlas-lineage.json.
- **Probed URL(s):** <https://idf.org/our-network/regions-and-members/north-america-and-caribbean/> (`HTTP 200`)
- **Finding:** The IDF North America and Caribbean regional page (ok_2xx) lists member countries/territories and associations, but headline totals (22 vs. 23 units) mix associations and countries/territories across snapshots without a dated reconciliation roll. Live atlas files do not assert any regional headcount.
- **Bounded Caveat / Remaining Gap:** IDF public pages do not publish a dated association-vs-territory reconciliation explaining the 22 vs. 23 count discrepancy.
- **Disposition Note:** Live atlas/data.js stores D:IDF solely at network level with places: [] and zero regional-count or society-crosswalk edges.

### `#92` — `TD-SRC-332`: Verify IDF Curacao member identity

- **Area / Network:** D:IDF / CW (m49:531)
- **Outcome:** `verified_with_bounded_scope` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:IDF`, `A:gov-531-001`
- **Live Repository Status:** D:IDF (places: []) and m49:531 (A:gov-531-001, A:gov-531-002, A:gov-531-003) exist in atlas/data.js; no Curaçao diabetes society appears in atlas/data.js or globe-data.js, and atlas-lineage.json holds DEC-000124 (CW GMN / Curaçao Medical Center).
- **Probed URL(s):** <https://idf.org/our-network/regions-and-members/north-america-and-caribbean/members/curacao/> (`HTTP 200`)
- **Finding:** The IDF Curaçao member page (ok_2xx) confirms Curaçao is listed under the IDF North America and Caribbean region with national diabetes figures (142,500 adults, 13.4% prevalence). No matching Curaçao diabetes society record is yet mapped in atlas/data.js, and the repo avoids substituting A:gov-531-001 for a civil-society member.
- **Bounded Caveat / Remaining Gap:** A verified local Curaçao diabetes society legal identity and registry crosswalk remain absent from atlas/data.js.
- **Disposition Note:** Live repo correctly avoids substituting a ministry or territory ID for an IDF member society while leaving the society crosswalk unmapped.

### `#93` — `TD-SRC-008`: Verify Haemochromatosis International member roles

- **Area / Network:** D:HAEMO_INT
- **Outcome:** `verified_with_bounded_scope` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:HAEMO_INT`
- **Live Repository Status:** D:HAEMO_INT exists in atlas/data.js (source: https://haemochromatosis-international.org/members/, checked 2026-11-04, places: [], conditions.hemochromatosis), has 0 nodes/edges in globe-data.js, and is absent from atlas-lineage.json.
- **Probed URL(s):** <https://haemochromatosis-international.org/members/> (`HTTP 200`)
- **Finding:** Haemochromatosis International's public directory (ok_2xx) confirms full membership is limited to national haemochromatosis patient associations across 15+ countries, distinct from associate individual members, scientific partners, and corporate sponsors. No dated governance member roll with admission dates is publicly posted (evidence_limited).
- **Bounded Caveat / Remaining Gap:** An authoritative dated governance membership register with admission effective periods is not publicly available.
- **Disposition Note:** Live atlas/data.js models D:HAEMO_INT at network level with places: [] and zero inferred member or partner edges in globe-data.js.

### `#94` — `TD-SRC-024`: Verify HEARTS country totals and participation scope

- **Area / Network:** D:PAHO_HEARTS / D:PAHO / D:WHO_HEARTS
- **Outcome:** `verified_with_bounded_scope` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:PAHO_HEARTS`, `D:PAHO`, `D:WHO_HEARTS`, `D:WHL`
- **Live Repository Status:** D:PAHO_HEARTS exists in atlas/data.js (checked 2026-11-04) and globe-data.js with 3 network-level edges (to D:WHL, D:PAHO, D:WHO_HEARTS) and zero country-participation edges; atlas-lineage.json includes 22 country-level HEARTS/clinical-pathway items sourced to national/PAHO documents.
- **Probed URL(s):** <https://www.paho.org/en/hearts-americas> (`HTTP 200`)
- **Finding:** The PAHO HEARTS in the Americas portal (ok_2xx) documents regional programme participation and the shift toward HEARTS 2.0 integrated cardio-reno-metabolic pathways. Programme materials distinguish national clinical pathway adoption (~29) from broader ministerial commitments (~35), without establishing statutory legal adoption in every participating country.
- **Bounded Caveat / Remaining Gap:** Aggregate PAHO programme participation counts do not constitute statutory national adoption instruments for individual countries.
- **Disposition Note:** Live globe-data.js restricts D:PAHO_HEARTS to 3 institutional edges and makes no unverified aggregate country-count or statutory-adoption claim.

### `#95` — `TD-SRC-025`: Verify HEARTS local pathway versions

- **Area / Network:** D:PAHO_HEARTS / Americas
- **Outcome:** `verified_with_bounded_scope` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:PAHO_HEARTS`, `D:PAHO`, `D:WHO_HEARTS`
- **Live Repository Status:** D:PAHO_HEARTS in atlas/data.js cites this URL under conditions.hypertension (evidence: 'programme'); globe-data.js holds only 3 network-level edges, and atlas-lineage.json links specific country pathway documents (e.g., DEC-000084 AR, DEC-000092 BB, DEC-000104 BS, DEC-000190 LC, DEC-000232 PA, DEC-000262 SR, DEC-000280 TT).
- **Probed URL(s):** <https://www.paho.org/en/hearts-americas/hypertension-clinical-pathways> (`HTTP 200`)
- **Finding:** PAHO's Hypertension Clinical Pathways inventory (ok_2xx) hosts country-specific clinical pathway PDFs and HEARTS 2.0 guidance across participating countries. Edition dates, version numbers, and national ministry adoption statuses vary by document and are not uniformly documented on the PAHO landing index.
- **Bounded Caveat / Remaining Gap:** Operative national adoption dates and current edition status across all local pathway PDFs remain evidence_limited without per-ministry verification.
- **Disposition Note:** Live atlas/data.js qualifies D:PAHO_HEARTS as programme evidence and atlas-lineage.json links country-specific documents without claiming uniform national legal adoption.

### `#96` — `TD-SRC-131`: Verify historical Dutch Caribbean service snapshot

- **Area / Network:** D:WHO_MCO_TRINIDAD / AW, BQ, CW, SX
- **Outcome:** `bounded_secondary_or_dated_snapshot` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:WHO_MCO_TRINIDAD`, `D:PAHO`, `A:gov-531-001`, `A:gov-533-001`, `A:gov-534-001`, `A:gov-535-001`, `A:gov-780-001`
- **Live Repository Status:** globe-data.js links m49:533 (AW), m49:535 (BQ BES triad as one M49 area), m49:531 (CW), and m49:534 (SX) to D:WHO_MCO_TRINIDAD with four observed: '2026-11-05' technical-cooperation edges citing this URL plus four observed: '2023' WHO edges, keeping m49:663 separate under D:WHO_MCO_BARBADOS.
- **Probed URL(s):** <https://www.paho.org/en/trinidad-and-tobago-and-dutch-caribbean-islands> (`HTTP 200`)
- **Finding:** The live PAHO Trinidad and Tobago and the Dutch Caribbean Islands page (ok_2xx) confirms Port of Spain coordinates technical cooperation for Trinidad and Tobago alongside Aruba, Curaçao, Sint Maarten, and Bonaire, Saba, and Sint Eustatius. No public PAHO annual report or archived snapshot independently authenticates the earlier 5 November 2026 observation or an allocation commencement date.
- **Bounded Caveat / Remaining Gap:** Earlier 5 November 2026 snapshot authentication and allocation commencement date remain unavailable in public PAHO archives.
- **Disposition Note:** Live globe-data.js retains the dated 2026-11-05 observation alongside the 2023 baseline, treats m49:535 as one BES area, and keeps m49:663 separate.


---

## 4. Publisher Imprint & Original-Issuer Questions (`#97`–`#101`, Team B)

Five targeted bibliographic provenance checks evaluating original issuing societies, translation colophons, and journal publication-country imprints. None of these five items are closed pending first-party colophon or publisher confirmation.

### `#97` — `B-PA-SPC`: Verify Panama acceptable HEARTS protocol original issuer

- **Area / Network:** PA (591) · hypertension
- **Outcome:** `bounded_imprint_or_issuer_question` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** `D:INTER_AMERICAN`, `D:PAHO`, `D:PAHO_HEARTS`, `D:WHO_AMRO`
- **Live Repository Status:** B-PA-SPC is absent from atlas/data.js; Panama (591) has A:gov-591-001 (MINSA) and D:PAHO/D:PAHO_HEARTS/D:WHO_AMRO/D:INTER_AMERICAN in globe-data.js, while atlas-lineage.json DEC-000232 links MINSA to the preferred HEARTS protocol rather than the acceptable template URL.
- **Probed URL(s):** <https://www.paho.org/es/documentos/hearts-protocol-plantilla-protocolo-hipertension-aceptable-panama-0> (`HTTP 200`); <https://iris.paho.org/bitstream/handle/10665.2/53146/9789275322697_spa.pdf?isAllo=&sequence=1> (`HTTP 200`)
- **Finding:** The PAHO landing page (HTTP 200) links to the one-page PDF hearts-plantilla-protocolo-hipertension-panama.pdf (dated 19/11/19, PDF created 2020-01-17), which states it is based on the WHO HEARTS protocol, approved by Panama's Ministry of Health, and endorsed by Caja de Seguro Social and Sociedad Panameña de Cardiología. The secondary IRIS bitstream link (10665.2/53146, ISBN 9789275322697) resolves to an HTML DSpace shell for an unrelated 2021 antimicrobial-resistance publication. Issue #97 retains D3 disposition because the PAHO-hosted template lacks a distinct national publisher colophon separating PAHO hosting/template origin from local issue.
- **Bounded Caveat / Remaining Gap:** No custodian colophon or edition record resolves whether the acceptable protocol PDF was issued in Panama or solely by PAHO/HEARTS.
- **Disposition Note:** Original place-of-issue and issuer attribution between PAHO and Panamanian societies remain unresolved and B-PA-SPC is not yet reconciled in atlas/data.js.

### `#98` — `B-PT-SPG`: Verify WGO Portuguese diet-and-gut translation imprint

- **Area / Network:** PT (620) · lactose
- **Outcome:** `bounded_imprint_or_issuer_question` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-PT-SPG`
- **Live Repository Status:** B:B-PT-SPG is present in atlas/data.js (status: identity, area_codes: [620]) with conditions.lactose citing Diet-and-the-Gut.pdf (evidence H); in_globe_nodes is false (0 edges) and no atlas-lineage.json entry matches.
- **Probed URL(s):** <https://www.spg.pt/wp-content/uploads/2023/03/Diet-and-the-Gut.pdf> (`HTTP 200`)
- **Finding:** Direct inspection of all 34 pages of the accessible PDF (HTTP 200) confirms it is the April 2018 World Gastroenterology Organisation (WGO) Global Guideline 'Dieta e intestino', carrying copyright '© World Gastroenterology Organisation, 2018' and PDF author metadata 'ANTON LEMAIR' (created 2019-04-05). Across all 34 pages, the international review team includes no Portuguese coauthors and the document contains zero Portuguese translator credits, edition colophon, or place-of-issue statement beyond SPG web hosting. Live atlas/data.js links this URL under B:B-PT-SPG (lactose, tier H) while the translation issuer remains unverified.
- **Bounded Caveat / Remaining Gap:** No WGO or SPG translation colophon or dated translator credit appears inside the PDF to establish Portuguese place-of-issue.
- **Disposition Note:** Translation authorship and place-of-issue remain unsupported by first-party colophon evidence.

### `#99` — `B-PT-SPGP`: Verify ESPGHAN Portuguese celiac translation and annotation

- **Area / Network:** PT (620) · celiac
- **Outcome:** `bounded_imprint_or_issuer_question` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-PT-SPGP`
- **Live Repository Status:** B:B-PT-SPGP is present in atlas/data.js (status: identity, area_codes: [620]) with conditions.celiac citing this exact PDF (evidence H); in_globe_nodes is false (0 edges) and bridge export DEC-000043 links this URL as borrowed_who_us_eu.
- **Probed URL(s):** <https://www.spgp.pt/media/1262/d-doen%C3%A7a-cel%C3%ADaca-guidelines-espghan-2020-vers%C3%A3o-portuguesa.pdf> (`HTTP 200`)
- **Finding:** Direct inspection of all 15 pages of the SPGP-hosted PDF (HTTP 200, PDFium created 2021-03-21) confirms it is a Portuguese translation of the 2020 ESPGHAN pediatric celiac diagnosis guidelines with zero named translators, editors, or legal publication imprint. Inspection of page 9 and footnote '*' on page 13 verifies the embedded local annotation advising six duodenal biopsies in Portugal (4 distal, 2 bulb) rather than ESPGHAN's >=4 distal and >=1 bulb recommendation. Live atlas/data.js and bridge item DEC-000043 include this URL under B:B-PT-SPGP without resolving translation provenance or clinical annotation review.
- **Bounded Caveat / Remaining Gap:** Translator identity, legal edition imprint, and specialist appraisal of the local six-biopsy annotation remain unverified.
- **Disposition Note:** Both the translation imprint/place-of-issue and specialist evaluation of the local biopsy modification remain open.

### `#100` — `B-SS-UJMED`: Verify PAMJ 2025 volume 51 publication-country imprint

- **Area / Network:** SS (728) · hypertension
- **Outcome:** `bounded_imprint_or_issuer_question` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-SS-UJMED`
- **Live Repository Status:** B:B-SS-UJMED is present in atlas/data.js (status: identity, area_codes: [728]) with conditions.hypertension citing the exact PAMJ 51:76 URL (evidence S1); in_globe_nodes is false (0 edges) and atlas-lineage.json only covers DEC-000263 (MoH 2026 STG).
- **Probed URL(s):** <https://www.panafrican-med-journal.com/content/article/51/76/full/> (`HTTP 200`); <https://www.panafrican-med-journal.com/view/content.php?item=about> (`HTTP 200`)
- **Finding:** Both the PAMJ full-text article (HTTP 200, Vol. 51, Article 76, published 2025-07-18, DOI 10.11604/pamj.2025.51.76.47018, PMID 41064678, eISSN 1937-8688) and the PAMJ about page (HTTP 200) were inspected, confirming University of Juba School of Medicine investigators (Kon Paul Alier et al.) and CC BY 4.0 open access. Crossref metadata records publisher 'Pan African Medical Journal' with publisher-location null, while the PAMJ about page states oversight by Kenya-registered NGO PAMJ-CEPHRI with editorial offices in Nairobi, Kenya and Cameroon, conflicting with NLM Catalog ID 101517926 (Uganda / AFENET). Live atlas/data.js includes this source as S1 hypertension evidence under B:B-SS-UJMED.
- **Bounded Caveat / Remaining Gap:** Neither Crossref nor the article header provides a dated 2025 Volume 51 issue-level publication-country imprint resolving Uganda versus Kenya/Cameroon.
- **Disposition Note:** The conflict between historical NLM/ISSN Uganda cataloging and current Kenya/Cameroon editorial oversight remains unresolved for the 2025 issue.

### `#101` — `B-TD-UNDFSSH`: Verify JHC 2024 volume 3 issue 4 publisher imprint

- **Area / Network:** TD (148) · hypertension
- **Outcome:** `bounded_imprint_or_issuer_question` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-TD-UNDFSSH`
- **Live Repository Status:** B:B-TD-UNDFSSH is present in atlas/data.js (status: identity, area_codes: [148]) with conditions.hypertension citing jhc-24-5040.pdf (evidence S1); in_globe_nodes is false (0 edges) and atlas-lineage.json holds only DEC-000270 (WHO PEN).
- **Probed URL(s):** <https://openaccesspub.org/article/2104/jhc-24-5040.pdf> (`HTTP 403`); <https://openaccesspub.org/about> (`HTTP 403`)
- **Finding:** Both direct OpenAccessPub URLs (jhc-24-5040.pdf and /about) return HTTP 403, so the publisher PDF and about page remain blocked on direct retrieval. Crossref lookup for DOI 10.14302/issn.2329-9487.jhc-24-5040 verifies exact bibliographic metadata: 'Edpidemiology, Clinical Profile and Short- Term Outcome of Hypertensive Crisis in N'Djamena (Chad)' in Journal Of Hypertension And Cardiology, Vol. 3, Issue 4, pp. 1-11, published 2024-04-23 (ISSN 2329-9487), publisher 'Open Access Pub', with lead author Naibé Dangwe Temoua affiliated with University of N'Djamena Faculty of Human Health Sciences. However, Crossref lists publisher-location as null, and live atlas/data.js includes the blocked PDF URL as S1 hypertension evidence.
- **Bounded Caveat / Remaining Gap:** Direct publisher pages return HTTP 403 and Crossref omits publisher-location, leaving the dated 2024 Vol. 3 Issue 4 publication-country imprint unverified.
- **Disposition Note:** Publisher HTTP 403 blocking and null Crossref publisher-location prevent verifying the 2024 issue-level place-of-issue.


---

## 5. National & Local Organization Source Checks (`#102`–`#126`, Team B)

Twenty-five local-organization source audits covering accessibility, primary PDF recovery, edition currency, institutional role boundaries, and conflicting text. Six Team B items (`#102`, `#106`, `#107`, `#109`, `#119`, `#121`) are verified or bounded with zero repo discrepancy; nineteen remain open due to remote HTTP `403`/`404`/`500`/TLS/DNS/reset errors, JS-gated shells, redirected URLs, or unresolved clinical/text questions.

### `#102` — `B-RW-RDA`: Verify diabetes source: EMR system evaluation for type 1 diabetes in Rwanda

- **Area / Network:** RW (646) · diabetes
- **Outcome:** `verified_with_bounded_scope` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-RW-RDA`
- **Live Repository Status:** B:B-RW-RDA is present in atlas/data.js (status: identity, area_codes: [646]) with conditions.diabetes citing PMID 34216679 rather than DOI 10.1080/16549716.2025.2457826; in_globe_nodes is false (0 edges) and atlas-lineage.json holds only DEC-000250.
- **Probed URL(s):** <https://doi.org/10.1080/16549716.2025.2457826> (`HTTP 403`)
- **Finding:** Although the Taylor & Francis DOI target returns HTTP 403, Crossref and PubMed (PMID 39898772) link to the open-access full text in PubMed Central (PMC11792143) for Global Health Action 2025 Vol. 18(1):2457826 (Informa UK Limited, ISSN 1654-9716). Direct inspection of PMC11792143 confirms the study evaluates an electronic medical record system specifically for type 1 diabetes across Rwanda Diabetes Association (RDA) Kigali clinic and 41 district hospitals, with coauthor Crispin Gishoma (RDA, Kigali) and RDA responsible for quarterly data collection and clinical follow-up rather than national guideline authorship. Live atlas/data.js already excludes this DOI and cites PMID 34216679 instead.
- **Bounded Caveat / Remaining Gap:** The primary publisher landing page at Taylor & Francis remains HTTP 403 even though the authoritative open-access full text is verified on PMC11792143.
- **Disposition Note:** Full-text inspection via official PubMed Central mirror PMC11792143 verifies exact T1D disease subtype and RDA's data-collection/coauthorship role.

### `#103` — `B-SN-SOSECAR`: Verify hypertension source: Recommandations de prise en charge de l'hypertension artérielle

- **Area / Network:** SN (686) · hypertension
- **Outcome:** `open_unresolved_source_gap` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-SN-SOSECAR`
- **Live Repository Status:** B:B-SN-SOSECAR is present in atlas/data.js (status: identity, area_codes: [686]) using https://sosecar.sn/information as identity source with conditions: {} (empty); in_globe_nodes is false (0 edges) and atlas-lineage.json holds only DEC-000260 (MSAS/DLMNT).
- **Probed URL(s):** <https://sosecar.sn/information> (`HTTP 200`)
- **Finding:** Passive read-only headless Chrome DOM inspection (`2026-12-26`, HTTP `200`, zero anti-bot challenges, `2,631` rendered characters, title `Informations Utiles - SOSECAR`) confirms the Laravel/Inertia.js shell hydrates and displays a card titled *"Recommandations de prise en charge de l'hypertension artérielle"* labeled `PDF • 2.4 MB — Télécharger` alongside a 2023 training calendar. Across all 41 rendered `<a>` elements, however, **zero actual `.pdf` `href` URLs exist** (footer resource links point to `#`). Consequently, the downloadable hypertension PDF file destination, publication date, and issuer remain unlinked/unverified. Live atlas/data.js retains the URL only for society identity with no hypertension condition link.
- **Bounded Caveat / Remaining Gap:** Although the SPA card text renders client-side, no downloadable `.pdf` URL is exposed in the rendered DOM.
- **Disposition Note:** The underlying hypertension recommendations PDF destination, edition date, and issuer remain unverified behind an unlinked `Télécharger` card.

### `#104` — `B-PT-SPD`: Verify diabetes source: Formação sobre Terapia Nutricional no Controlo Glicémico

- **Area / Network:** PT (620) · diabetes
- **Outcome:** `open_unresolved_source_gap` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-PT-SPD`
- **Live Repository Status:** B:B-PT-SPD is present in atlas/data.js (status: identity, area_codes: [620]) using https://www.spd.pt/ as identity source while conditions.diabetes cites PMID 36538030 rather than the training page; in_globe_nodes is false (0 edges) and atlas-lineage.json holds DEC-000242 (DGS).
- **Probed URL(s):** <https://www.spd.pt/> (`HTTP 200`)
- **Finding:** Passive read-only headless Chrome DOM inspection (`2026-12-26`, HTTP `200`, redirects client-side to `https://www.spd.pt/#/`, zero anti-bot challenges, `1,340` rendered characters, title `SPD | Sociedade Portuguesa de Diabetologia`) renders homepage news highlights (23rd Portuguese Diabetes Congress, ADA–EASD 2026 consensus news, Escola SPD Faro, insulin-pump webinar) plus footer links to `http://guidelines.sociedade-portuguesa-diabetologia.com/` and the `Relatório de Atividades 2022` PDF. **Zero DOM hits** appear for `Nutricional`, `Glicémico`, `Terapia`, `Formação`, or `curso` — the specific professional-education item *Formação sobre Terapia Nutricional no Controlo Glicémico* is absent from the homepage. Live atlas/data.js avoids relying on this unverified course for diabetes and instead links PMID 36538030.
- **Bounded Caveat / Remaining Gap:** The rendered homepage omits any link, date, or authoring attribution for the nutrition-therapy training course.
- **Disposition Note:** The specific training artifact remains absent/unlocated after passive SPA DOM inspection.

### `#105` — `B-WS-SIMR`: Verify diabetes, hypertension source: SIMR-MANUIA pilot RCT programme

- **Area / Network:** WS (882) · diabetes, hypertension
- **Outcome:** `open_unresolved_source_gap` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** —
- **Live Repository Status:** B-WS-SIMR is absent from atlas/data.js, globe-data.js, and atlas-lineage.json; Samoa (882) is represented only by A:gov-882-001 (Ministry of Health), DEC-000295, and DEC-000032.
- **Probed URL(s):** <https://simr.ws/research> (`HTTP 200`)
- **Finding:** Passive read-only headless Chrome DOM inspection (`2026-12-26`, HTTP `200`, zero anti-bot challenges, `7,322` rendered characters, title `Research at SIMR – Clinical & Public Health Studies`) confirms the Vite/React SPA renders full program text explicitly describing **`SIMR–MANUIA Pilot Randomized Controlled Trial`** (en-dash): a planned 12-week culturally adapted lifestyle intervention pilot RCT for adults living with hypertension and/or type 2 diabetes in Samoa (`100` participants: `50` intervention, `50` control; PI Dr. Paul Tofilau `MBBS, FRANZCOG (r)`; Co-PI Dr. Keresoma Leaupepe `PhD`). The page explicitly reports **Ethics Status: `"Submitted to SNHRC on 1 December 2025 (pending review)"`** and links `https://simr.ws/SIMR_Brochure_Final.pdf`. No ethics approval, trial registration identifier, or published outcomes appear. B-WS-SIMR remains excluded from live atlas/data.js.
- **Bounded Caveat / Remaining Gap:** Ethics approval is listed as pending (submitted 2025-12-01), with no published protocol registration or trial results.
- **Disposition Note:** Keep open as a planned/ethics-pending pilot RCT rather than completed clinical or trial evidence.

### `#106` — `B-AT-FHCHOL`: Verify high_chol source: Was ist Familiäre Hypercholesterinämie?

- **Area / Network:** AT (040) · high_chol
- **Outcome:** `verified_with_bounded_scope` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-AT-FHCHOL`
- **Live Repository Status:** B:B-AT-FHCHOL is present in atlas/data.js (status: identity, area_codes: [040]) and globe-data.js (in_globe_nodes: true, 6 coauthorship edges via PMID 31895433); conditions.high_chol cites PMID 31895433 rather than this patient-education page.
- **Probed URL(s):** <https://fhchol.at/fh-diagnose/was-ist-familiaere-hypercholesterinaemie/> (`HTTP 200`)
- **Finding:** Whereas issue #106 originally encountered HTTP 503, both the recent probe and direct inspection now return HTTP 200 with full German patient-education text published by FHchol Austria (Vienna). The page defines familial hypercholesterolemia (FH) as an inherited elevation of blood LDL-cholesterol increasing premature cardiovascular risk, confirming the issue's recorded role (patient education on genetic FH rather than a clinical guideline or general population dyslipidemia guidance). Live atlas/data.js already uses PMID 31895433 for B:B-AT-FHCHOL high_chol.
- **Bounded Caveat / Remaining Gap:** The verified page is patient education specific to genetic FH and does not constitute a national clinical lipid guideline.
- **Disposition Note:** The prior HTTP 503 retrieval blocker is resolved and direct full-text inspection confirms FHchol Austria authorship and genetic-FH patient-education scope.

### `#107` — `B-BM-BDA`: Verify diabetes source: 2025 eye health & blood sugar community screening report

- **Area / Network:** BM (060) · diabetes
- **Outcome:** `verified_with_bounded_scope` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-BM-BDA`
- **Live Repository Status:** B:B-BM-BDA is present in atlas/data.js (status: identity, area_codes: [060]) using our-mission as identity source with conditions: {} (empty); in_globe_nodes is false (0 edges) and atlas-lineage.json holds only DEC-000100 (MoH hypertension).
- **Probed URL(s):** <https://www.diabetes.bm/blog/2025-screening-report> (`HTTP 200`)
- **Finding:** Direct inspection of the Bermuda Diabetes Association blog post (HTTP 200, dated 2026-02-20) and its linked 12-page PDF ('Eye Health Screening Report 2025-compressed.pdf', created 2026-01-22) resolves the previously uninspected PDF gap. The report documents n=72 voluntary community participants (74% women, median age 69) screened on November 12-13, 2025 in collaboration with Lahey Hospital & Medical Center and Bermuda College Nursing Program (noting a '2026' typo in executive-summary body text), finding 44% (32/72) with ocular signs, 50% with HbA1c >=7%, and 79% self-reported diabetes (73% T2D, 6% T1D). Live atlas/data.js includes B:B-BM-BDA for identity without condition links.
- **Bounded Caveat / Remaining Gap:** Data represent a small voluntary convenience sample (n=72) rather than Bermuda population prevalence, and the PDF body contains a 2025/2026 date typo.
- **Disposition Note:** The linked 12-page PDF has been retrieved and inspected, establishing exact denominator (n=72), collaborators, and convenience-sample scope.

### `#108` — `B-CN-FHCHINA`: Verify high_chol source: 2026 China HoFH Patient Survival Status Survey Report

- **Area / Network:** CN (156) · high_chol
- **Outcome:** `bounded_publisher_block_or_error` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-CN-FHCHINA`
- **Live Repository Status:** B:B-CN-FHCHINA is present in atlas/data.js (status: identity, area_codes: [156]) using https://www.fhchina.org.cn/en/ as identity source with conditions: {} (empty); in_globe_nodes is false (0 edges) and atlas-lineage.json has no B-CN-FHCHINA entry.
- **Probed URL(s):** <https://www.fhchina.org.cn/en/sys-nd/117.html> (`HTTP 403`)
- **Finding:** Both the exact report announcement URL (sys-nd/117.html) and the organization English homepage return HTTP 403, preventing direct first-party retrieval of the announcement or full survey report. Indexed web search snippets corroborate release of the 'Survey Report on the Survival Status of Homozygous Familial Hypercholesterolemia (HoFH) Patients in China (2026)' by Hongmili Mutual Aid Home (FH China), citing figures such as 18-year median diagnostic delay and 3.5% LDL-C target attainment, but primary methodology and denominator remain uninspected. Live atlas/data.js excludes any high_chol condition link for B:B-CN-FHCHINA.
- **Bounded Caveat / Remaining Gap:** HTTP 403 blocks direct verification of the primary announcement and underlying survey methodology/denominators.
- **Disposition Note:** Direct publisher retrieval remains blocked at HTTP 403 and secondary search snippets cannot substitute for first-party methodology inspection.

### `#109` — `B-PK-DAP`: Verify diabetes source: Pakistan's Recommendations for Optimal Management of diabetes (PROMPT)

- **Area / Network:** PK (586) · diabetes
- **Outcome:** `verified_with_bounded_scope` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-PK-DAP`
- **Live Repository Status:** B:B-PK-DAP is present in atlas/data.js (status: identity, area_codes: [586]) and globe-data.js (in_globe_nodes: true, 3 edges); conditions.diabetes cites PMID 32366501 while atlas-lineage.json DEC-000236 links DAP & NADEP PROMPT Edition 2017 to the parent ClinicalGuidelines page.
- **Probed URL(s):** <https://www.dap.org.pk/documents/ClinicalGuidelines/PromptGuidelines.pdf> (`HTTP 200`)
- **Finding:** Whereas issue #109 previously failed TLS verification, both the URL probe and direct PDF inspection now succeed (HTTP 200) on the 74-page PromptGuidelines.pdf. Colophon pages 2-8 verify the exact artifact: 'PROMPT: Pakistan's Recommendations for Optimal Management of diabetes from Primary to Tertiary care level' (Edition 2017, revised edition of 1999 guidelines), published by the National Association of Diabetes Educators of Pakistan (NADEP) as Pakistan Journal of Medical Sciences 2017 Vol. 33 No. 2 (Supplement), edited by Prof. A. Samad Shera and Prof. Abdul Basit, endorsed by the Ministry of National Health Services, and explicitly scoped solely to type 2 diabetes. Live atlas/data.js links DAP's Publications/ClinicalGuidelines host page and DEC-000236 records the 2017 PROMPT guideline.
- **Bounded Caveat / Remaining Gap:** The guideline is dated 2017, covers type 2 diabetes only, and is published by NADEP/Pak J Med Sci while hosted on DAP's website.
- **Disposition Note:** The prior TLS blocker is resolved and direct 74-page PDF inspection verifies exact title, 2017 edition, NADEP/Pak J Med Sci imprint, editors, and T2D-only scope.

### `#110` — `B-AR-SAR`: Verify gout source: Gota

- **Area / Network:** AR (032) · gout
- **Outcome:** `open_unresolved_source_gap` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-AR-SAR`
- **Live Repository Status:** B:B-AR-SAR is present in atlas/data.js (status: identity, area_codes: [032]) using IdEnfermedad=36 as identity source while conditions excludes gout (listing only hypertension via PMID 35172961); in_globe_nodes is false and atlas-lineage.json holds only DEC-000084.
- **Probed URL(s):** <https://www.reumatologia.org.ar/enfermedades_reumaticas_detalle.php?IdEnfermedad=36> (`HTTP 200`); <https://www.reumaquiensos.org.ar/enfermedades/gota/> (`HTTP 500`)
- **Finding:** Direct inspection of the Sociedad Argentina de Reumatología page (HTTP 200) confirms the internal clinical-entity conflict noted in issue #110: the opening DESCRIPCION paragraph defines 'La Gota' as calcium pyrophosphate (PFCa / CPPD) microcrystalline synovitis with age-related CPPD epidemiology, whereas subsequent paragraphs discuss hyperuricemia and urate gout. The linked patient portal (reumaquiensos.org.ar/enfermedades/gota/) returns HTTP 500 and, per the 2026-11-18 comment, repeats the same opening conflict. Live atlas/data.js keeps gout excluded from B:B-AR-SAR's condition links pending specialist adjudication.
- **Bounded Caveat / Remaining Gap:** Independent rheumatologist review is still required to adjudicate the CPPD-versus-urate crystal text conflict before any gout tier qualification.
- **Disposition Note:** As noted in the issue follow-up, accessibility alone does not resolve the conflicting clinical entity definition awaiting specialist verification.

### `#111` — `B-SE-SGF`: Verify hemochromatosis source: Information till Dig som har Hemokromatos

- **Area / Network:** SE (752) · hemochromatosis
- **Outcome:** `open_unresolved_source_gap` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** —
- **Live Repository Status:** B-SE-SGF is absent from atlas/data.js, globe-data.js, and atlas-lineage.json; Sweden (752) includes A:gov-752-001, other other Swedish B-class societies, and celiac lineage entries DEC-000063/DEC-000065.
- **Probed URL(s):** <https://svenskgastroenterologi.se/wp-content/uploads/2022/09/information-hemokromatos-1.pdf> (`HTTP 200`)
- **Finding:** Probing and direct inspection confirm that the target PDF URL on svenskgastroenterologi.se returns HTTP 200 only by redirecting to https://qrora.com/sgf, an HTML society portal homepage for Svensk Gastroenterologisk Förening rather than a PDF leaflet. No hemochromatosis patient information document, edition date, or individual authorship is served at the redirect destination. B-SE-SGF remains excluded from live atlas/data.js.
- **Bounded Caveat / Remaining Gap:** The original PDF URL redirects to a generic Qrora portal homepage and the underlying leaflet file is unavailable.
- **Disposition Note:** The original patient leaflet PDF cannot be retrieved or verified for authorship and edition.

### `#112` — `B-VU-WSB`: Verify hypertension source: Community utilisation of the diabetes support program at Wan Smol Bag Theatre

- **Area / Network:** VU (548) · hypertension
- **Outcome:** `open_unresolved_source_gap` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** —
- **Live Repository Status:** Absent from live atlas/data.js institutions (only A:gov-548-001 exists for VU/548), globe-data.js nodes/edges (0), and bridge items; Vanuatu appears in atlas-lineage.json only via DEC-000293 (Vanuatu MoH NCD Policy 2021-2030), and the WSB PDF URL does not appear.
- **Probed URL(s):** <https://moh.gov.vu/healthsymposium/docs/2022/SEYMOUR%2C%20Jessica.pdf> (`HTTP 200`)
- **Finding:** Direct download (`HTTP 200`, `application/pdf`, 13 slides, 1.28 MB) and visual PNG inspection of image-based result charts on slides 5–8 (`2026-12-26`, `pypdfium2`) resolves the earlier text-extraction gap: total denominator is **`n = 124` participants (2019–2021)** (`2019`: 31.5%, `2020`: 49.2%, `2021`: 19.4%; Male `n = 43` / 34.68%, Female `n = 81` / 65.32%). Slide 7 *"Reason for attendance"* bar chart reports **High Blood Pressure: `20.2%`** (bar height at `25`, consistent with `25/124 = 20.16%`, though no standalone `n=` label is printed on the bar), alongside High Blood Sugar (`69.4%`), Overweight/Obese (`5.6%`), and Preventative (`4.8%`); Multi Condition `n = 21` (16.94%), Single Condition `n = 103` (83.06%). Slide 8 reports health-system engagement (subset `n = 53`) and medication use (subset `n = 62`). Slide 13 acknowledges Wan Smol Bag Theatre, Vanuatu Private Hospital (VPH), Australian Volunteers / Australian Aid, and Vanuatu MoH. B-VU-WSB and its URL remain excluded from the live atlas institution, globe, and lineage datasets.
- **Bounded Caveat / Remaining Gap:** `20.2%` (`25/124` inferred from bar height) reflects voluntary program attendance reason without a printed standalone `n=`, BP cutoff, or clinical hypertension diagnosis, and is not population hypertension prevalence.
- **Disposition Note:** Keep open because the chart records attendance reason rather than clinically verified hypertension prevalence and B-VU-WSB remains unlinked in the live atlas.

### `#113` — `B-GL-ILISIMATUSARFIK`: Verify diabetes, hypertension, high_chol source: Befolkningsundersøgelsen i Grønland 2018. Levevilkår, livsstil og helbred

- **Area / Network:** GL (304) · diabetes, hypertension, high_chol
- **Outcome:** `verified_with_bounded_scope` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** —
- **Live Repository Status:** Absent from live atlas/data.js institutions (only A:gov-304-001 exists for GL/304), globe-data.js nodes/edges (0), and bridge items; Greenland appears in atlas-lineage.json only via DEC-000069 (PMID 25043022 TBC1D4 study), and the SDU report URL does not appear.
- **Probed URL(s):** <https://www.sdu.dk/-/media/images/sif/udgivelser/2019/befolkningsundersoegelsen_i_groenland_2018_dansk.pdf> (`HTTP 200`)
- **Finding:** Direct download (`HTTP 200`, `application/pdf`, 67 PDF pages, 1.19 MB), full-text keyword search across all 67 pages, and visual PNG inspection of cover (p. 1), colophon (p. 2), and final appendix table (p. 67 / printed p. 62) (`2026-12-26`, `pypdfium2`) confirm **zero text mentions and zero logos** for *Ilisimatusarfik*, *Grønlands Universitet*, or *University of Greenland*. The colophon establishes *SIF's Grønlandsskrifter nr. 30*, `Copyright © 2019 Statens Institut for Folkesundhed, SDU` (`Studiestræde 6, 1455 København K, www.sdu.dk/sif`; print ISBN `978-87-7899-455-4`, electronic ISBN `978-87-7899-456-1`, ISSN `1601-7765`), conducted for Selvstyret (Naalakkersuisut) in collaboration with Steno Diabetes Center Copenhagen (pp. 8, 58, 60; `n = 2,539`, diabetes HbA1c/OGTT Ch. 6.3, blood pressure Ch. 6.1, measured lipids Ch. 6.2). B-GL-ILISIMATUSARFIK and the SDU report URL remain excluded from the live atlas datasets.
- **Bounded Caveat / Remaining Gap:** The PDF itself carries zero Ilisimatusarfik attribution; any external Ilisimatusarfik catalogue or researcher affiliation link remains unverified, and lipid data omit medication status and FH genotyping.
- **Disposition Note:** Keep open until external Ilisimatusarfik institutional catalogue or researcher affiliation evidence is documented.

### `#114` — `B-ST-USTPICS`: Verify hypertension source: Regional variation in incidence and mortality due to hypertension in Sao Tome and Principe

- **Area / Network:** ST (678) · hypertension
- **Outcome:** `bounded_publisher_block_or_error` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** —
- **Live Repository Status:** Absent from live atlas/data.js institutions (only A:gov-678-001 exists for ST/678), globe-data.js nodes/edges (0), and bridge items; Sao Tome and Principe appears in atlas-lineage.json only via DEC-000264 (Ministry of Health NCD strategy news), and the IPB bitstream URL does not appear.
- **Probed URL(s):** <https://bibliotecadigital.ipb.pt/bitstreams/35b2880f-80cc-4912-9ee2-12da1c9de7f8/download> (`HTTP 200`)
- **Finding:** The IPB repository download URL redirects to bibliotecadigital.unipb.pt and returns an HTML anti-bot challenge ('Making sure you're not a bot!') rather than the PDF bitstream, keeping the U-tier primary file inaccessible. Secondary bibliographic search corroborates an identically titled study analyzing 2022-2023 Sao Tome and Principe Ministry of Health district hypertension data in the European Journal of Public Health. B-ST-USTPICS and this source URL are absent from the live atlas datasets.
- **Bounded Caveat / Remaining Gap:** The exact IPB repository PDF remains gated behind an anti-bot interstitial, preventing direct verification of author affiliations and methods.
- **Disposition Note:** Keep open because the repository download is blocked by an anti-bot challenge and primary text verification could not be completed.

### `#115` — `B-SY-DAMMED`: Verify celiac source: Celiac Disease in Syrian Children and Adolescents with Type 1 Diabetes Mellitus

- **Area / Network:** SY (760) · celiac
- **Outcome:** `bounded_publisher_block_or_error` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** —
- **Live Repository Status:** Absent from live atlas/data.js institutions (SY/760 has A:gov-760-001 and B:B-SY-SPUMED only), globe-data.js nodes/edges (0), and bridge items; Syria appears in atlas-lineage.json only via DEC-000267 (WHO EMRO NCD Emergency Health Kit), and the Thieme URL does not appear.
- **Probed URL(s):** <https://www.thieme-connect.de/products/ejournals/pdf/10.1055/s-0043-1768462.pdf> (`HTTP 200`)
- **Finding:** The Thieme Connect PDF URL (DOI 10.1055/s-0043-1768462) returns an HTML anti-crawler interstitial ('Please wait') rather than the article PDF, maintaining its U-tier access block. Secondary search confirms the bibliographic imprint of a cross-sectional study of 94 Syrian children and adolescents with type 1 diabetes in a Raqqa clinic, while Crossref metadata lookup returned HTTP 429 during verification. B-SY-DAMMED and this source URL are absent from the live atlas datasets.
- **Bounded Caveat / Remaining Gap:** Direct full-text inspection of the Thieme PDF remains blocked by publisher anti-crawler protection, so exact Damascus Faculty authorship attribution cannot be corroborated from the original.
- **Disposition Note:** Keep open because the publisher interstitial blocks primary PDF access and exact affiliation text remains unverified.

### `#116` — `B-TM-TDLU`: Verify hypertension, high_chol source: Arterial gipertenziyaly nasaglarda yurek-damar kesellerinin esasy howp faktorlary

- **Area / Network:** TM (795) · hypertension, high_chol
- **Outcome:** `bounded_publisher_block_or_error` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-TM-TDLU`
- **Live Repository Status:** Present in live atlas/data.js as identity-only institution B:B-TM-TDLU (source https://tdlu.edu.tm/en/biz-barada, checked 2026-11-05) with empty conditions ({}) and 0 globe-data.js nodes/edges; absent from atlas-lineage.json and bridge items (TM has only DEC-000276 WHO/MoH assessment), and the 2025 journal PDF URL does not appear.
- **Probed URL(s):** <https://tdlu.edu.tm/storage/app/media/2-2025lukmancylykjurnal273807-1compressedcompressed.pdf> (`HTTP 404`)
- **Finding:** The Turkmen State Medical University 2025 medical journal PDF URL returns HTTP 404 Not Found, leaving the U-tier hypertension and lipid article inaccessible for inspection. While secondary search identifies related TDLU publications on cardiovascular risk factors in arterial hypertension, the specific 2025 issue PDF could not be retrieved. In the live atlas, B:B-TM-TDLU is retained solely as an identity record via tdlu.edu.tm/en/biz-barada (HTTP 200) with no linked conditions.
- **Bounded Caveat / Remaining Gap:** The exact 2025 journal PDF URL is a 404 dead link, preventing verification of sample denominator, hypertension criteria, or lipid data.
- **Disposition Note:** Keep open because the target 2025 journal PDF returns HTTP 404 and no alternative verified full-text URL is linked.

### `#117` — `B-IE-CROI`: Verify high_chol source: Familial Hypercholesterolaemia | Croi

- **Area / Network:** IE (372) · high_chol
- **Outcome:** `bounded_publisher_block_or_error` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-IE-CROI`
- **Live Repository Status:** Present in live atlas/data.js as identity-only institution B:B-IE-CROI (source https://croi.ie/about/, checked 2026-11-05) with empty conditions ({}) and 0 globe-data.js nodes/edges; absent from atlas-lineage.json and bridge items (IE has DEC-000169 hemochromatosis only), and the FH page URL does not appear.
- **Probed URL(s):** <https://croi.ie/heart/familial-hypercholesterolaemia/> (`HTTP 403`)
- **Finding:** The Croi Heart & Stroke Charity familial hypercholesterolaemia patient-education URL returns HTTP 403 Forbidden (matching the 403 block on its identity page), leaving the U-tier source unverified. Because the page content could not be retrieved without bypassing access controls, no clinical or educational claims are inferred. B:B-IE-CROI is present in live atlas/data.js only as an identity entry with empty conditions.
- **Bounded Caveat / Remaining Gap:** Automated retrieval from croi.ie receives HTTP 403 Forbidden, blocking inspection of the FH patient-education page.
- **Disposition Note:** Keep open because croi.ie returns HTTP 403 Forbidden and the FH page remains uninspected.

### `#118` — `B-CL-SCHG`: Verify lactose source: Segundo Congreso de pacientes con enfermedades digestivas 2021: lactose talk

- **Area / Network:** CL (152) · lactose
- **Outcome:** `bounded_publisher_block_or_error` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** —
- **Live Repository Status:** Absent from live atlas/data.js institutions (CL/152 has A:gov-152-001/002, 5 other other Chilean B-class orgs, and 2 Chilean C-journal entries), globe-data.js nodes/edges (0), atlas-lineage.json (DEC-000118 hypertension only), and bridge items (DEC-000737 diabetes, DEC-000751 celiac); the SCHG programme PDF URL does not appear.
- **Probed URL(s):** <https://sociedadgastro.cl/gastroweb/documentos/2021/Congreso_pacientes_programa_2.pdf> (`HTTP 500`)
- **Finding:** The 2021 Chilean Society of Gastroenterology patient congress programme PDF URL returns HTTP 500 Internal Server Error, leaving this U-tier lactose talk agenda unretrieved. Even at the recorded role level, a historical patient-congress programme agenda does not constitute a clinical guideline or research study. Neither B-CL-SCHG nor this URL appears in the live atlas datasets.
- **Bounded Caveat / Remaining Gap:** The sociedadgastro.cl legacy gastroweb PDF endpoint returns HTTP 500, preventing verification of the 2021 congress programme text.
- **Disposition Note:** Keep open because the target programme PDF returns HTTP 500 and remains inaccessible for verification.

### `#119` — `B-CA-CCS`: Verify high_chol source: CCS Guidelines and Clinical Practice Update Library — Dyslipidemia

- **Area / Network:** CA (124) · high_chol
- **Outcome:** `verified_with_bounded_scope` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-CA-CCS`
- **Live Repository Status:** Present in live atlas/data.js as B:B-CA-CCS (checked 2026-12-26) with conditions high_chol (PMID 40938233) and hypertension (PMID 35581323), plus 10 research edges in globe-data.js; atlas-lineage.json includes CCS via DEC-000110 (2021 Dyslipidemia Guidelines at https://ccs.ca/guideline/2021-lipids/), whereas the probed library index URL does not appear directly.
- **Probed URL(s):** <https://ccs.ca/guidelines-and-clinical-practice-update-library/> (`HTTP 200`)
- **Finding:** The Canadian Cardiovascular Society guideline library URL, which previously failed with TLS and 502 errors, now resolves cleanly (HTTP 200 OK) with the matching CCS Guidelines and Clinical Practice Update Library title. Live atlas records confirm B:B-CA-CCS is integrated with 10 international research edges in globe-data.js and CCS's 2021 Dyslipidemia Guidelines are captured in atlas-lineage.json (DEC-000110 at ccs.ca/guideline/2021-lipids/). Scope remains bounded because the probed URL is a guideline library index and the live B:B-CA-CCS high_chol link currently points to PMID 40938233 (2025 AACE Dyslipidemia Consensus Statement) rather than CCS's own 2021 guideline URL.
- **Bounded Caveat / Remaining Gap:** The live B:B-CA-CCS high_chol condition link points to PMID 40938233 (an AACE consensus statement) rather than the CCS 2021 dyslipidemia guideline URL recorded in DEC-000110.
- **Disposition Note:** Closeable in #154 because the ccs.ca library access blocker is resolved (HTTP 200) and CCS dyslipidemia coverage is established in DEC-000110 and B:B-CA-CCS.

### `#120` — `B-LT-LDA`: Verify diabetes source: Lietuvos diabeto asociacija — Diabetas periodical and publication index

- **Area / Network:** LT (440) · diabetes
- **Outcome:** `bounded_publisher_block_or_error` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** —
- **Live Repository Status:** Absent from live atlas/data.js institutions (LT/440 has A:gov-440-001, B:B-LT-LGD, B:B-LT-LRA, and B:B-LT-LSA only), globe-data.js nodes/edges (0), atlas-lineage.json (DEC-000195 hypertension only), and bridge items (DEC-000736 hemochromatosis only); https://www.dia.lt/ does not appear.
- **Probed URL(s):** <https://www.dia.lt/> (`ssl_error`)
- **Finding:** The Lithuanian Diabetes Association homepage (https://www.dia.lt/) fails TLS verification due to a certificate hostname mismatch, keeping this U-tier patient-association periodical index inaccessible. No magazine or patient-education content could be inspected or promoted beyond its historical metadata. B-LT-LDA and https://www.dia.lt/ are excluded from the live atlas datasets.
- **Bounded Caveat / Remaining Gap:** TLS certificate hostname mismatch on www.dia.lt continues to block retrieval of the association's publication index.
- **Disposition Note:** Keep open because the TLS hostname mismatch prevents inspecting the primary association site and periodical index.

### `#121` — `B-IE-CSI`: Verify lactose source: Other Linked Conditions — Coeliac Society of Ireland

- **Area / Network:** IE (372) · lactose
- **Outcome:** `verified_with_bounded_scope` (verified / bounded in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-IE-CSI`
- **Live Repository Status:** Added to live `atlas/data.js` in Wave 11 (`2026-12-26`) as `B:B-IE-CSI` (`Coeliac Society of Ireland`, `local: "Cumann Céiliach na hÉireann"`, `type: "specialist_society_or_organization"`, M49 `372`, `source: "https://coeliac.ie/"`, `checked: "2026-12-26"`) with `conditions.celiac` and `conditions.lactose` citing `https://coeliac.ie/about-coeliac-disease/other-linked-conditions/` (`evidence: "S2"`). Coverage parity updated: `coverage["372"].celiac` `0/limited` → `1/qualified`, `coverage["372"].lactose` `0/historical` → `1/qualified`. Absent from globe-data.js (0 edges) and atlas-lineage.json (`DEC-000169` covers Connolly Hospital hemochromatosis; Wave 10 `DEC-000861` in `country-guidelines.json` covers hemochromatosis).
- **Probed URL(s):** <https://coeliac.ie/about-coeliac-disease/other-linked-conditions/> (`HTTP 200`)
- **Finding:** The Coeliac Society of Ireland linked-conditions page, previously blocked by timeout and HTTP 403 errors, resolves cleanly (`HTTP 200 OK`) alongside homepage `https://coeliac.ie/` (`HTTP 200 OK`). The page provides bounded patient education explaining temporary secondary lactose intolerance resulting from small-intestinal villous damage in untreated coeliac disease rather than primary epidemiological data or a clinical guideline. `B:B-IE-CSI` is now live in `atlas/data.js` as `S2` organization/education provenance.
- **Bounded Caveat / Remaining Gap:** The verified page is bounded strictly to association patient education on secondary lactose intolerance (not clinical guidance or national prevalence).
- **Disposition Note:** Resolved in `#154` — access blocker cleared (`HTTP 200`), role bounded as `S2` patient education, and `B:B-IE-CSI` integrated into live `atlas/data.js`.

### `#122` — `B-CL-SCHG`: Verify hemochromatosis source: Manual de Diagnostico y Tratamiento de las Enfermedades Digestivas 2021

- **Area / Network:** CL (152) · hemochromatosis
- **Outcome:** `open_unresolved_source_gap` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** —
- **Live Repository Status:** Absent from live atlas/data.js institutions (CL/152 has other other Chilean B-class societies but not B-CL-SCHG), globe-data.js nodes/edges (0), atlas-lineage.json, and bridge items; the manual-2021 URL does not appear.
- **Probed URL(s):** <https://www.sociedadgastro.cl/gastroweb/index.php/publicaciones/e-books/manual-2021> (`HTTP 200`)
- **Finding:** Although the probe returns HTTP 200, the legacy 2021 manual URL redirects to the generic sociedadgastro.cl homepage ('Home') rather than the e-book or a haemochromatosis chapter. Secondary search confirms the Chilean Society of Gastroenterology published the 2021 Manual de Diagnostico y Tratamiento de las Enfermedades Digestivas, but the original chapter text remains unreachable at the recorded link. B-CL-SCHG and this URL are absent from the live atlas datasets.
- **Bounded Caveat / Remaining Gap:** The exact manual-2021 deep link soft-redirects to the society homepage, leaving any haemochromatosis chapter content unverified.
- **Disposition Note:** Keep open because the target URL redirects to a generic homepage and the haemochromatosis chapter remains unavailable.

### `#123` — `B-KE-KCS`: Verify hypertension source: Our Projects — Home Blood Pressure Telemonitoring Study

- **Area / Network:** KE (404) · hypertension
- **Outcome:** `bounded_publisher_block_or_error` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** —
- **Live Repository Status:** Absent from live atlas/data.js institutions (KE/404 has A:gov-404-001, B:B-KE-KDSG, and B:B-KE-PESK only), globe-data.js nodes/edges (0), atlas-lineage.json (SEED-ATLAS-009 lactose only), and bridge items (DEC-000779 hypertension STEPS survey, DEC-000784 dyslipidemia); the kenyacardiacs.org URL does not appear.
- **Probed URL(s):** <https://kenyacardiacs.org/2022-projects/> (`network_error`)
- **Finding:** The Kenya Cardiac Society 2022 projects URL fails with a network connection reset (Errno 54: Connection reset by peer), leaving this U-tier telemonitoring project page inaccessible. Because the original page could not be retrieved, the recorded planned-versus-enrolled study discrepancy remains unresolved without efficacy inference. B-KE-KCS and this URL are excluded from the live atlas datasets.
- **Bounded Caveat / Remaining Gap:** Connection reset errors on kenyacardiacs.org prevent retrieval of the 2022 telemonitoring project description and enrollment status.
- **Disposition Note:** Keep open because the source URL resets connections and the planned-versus-enrolled study discrepancy remains unresolved.

### `#124` — `B-IS-GLUTEN`: Verify celiac source: Ad bjoda upp a glutenlausan mat

- **Area / Network:** IS (352) · celiac
- **Outcome:** `bounded_publisher_block_or_error` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** —
- **Live Repository Status:** Absent from live atlas/data.js institutions (only A:gov-352-001 exists for IS/352), globe-data.js nodes/edges (0), and bridge items; Iceland appears in atlas-lineage.json only via DEC-000174 (primary healthcare hypertension guideline), and the gluten.is PDF URL does not appear.
- **Probed URL(s):** <https://gluten.is/wp-content/uploads/2018/05/mec3b0hc3b6ndlun-glc3batenlaust-fc3a6c3b0is.pdf> (`ssl_error`)
- **Finding:** The Icelandic coeliac association 2018 gluten-free food booklet PDF URL fails TLS verification due to a certificate hostname mismatch for 'gluten.is'. Retaining U-tier status, no edition details or clinical content are inferred from the WordPress upload path alone. B-IS-GLUTEN and this URL are excluded from the live atlas datasets.
- **Bounded Caveat / Remaining Gap:** TLS certificate hostname mismatch on gluten.is blocks retrieval of the 2018 PDF booklet.
- **Disposition Note:** Keep open because the TLS hostname mismatch prevents downloading and verifying the PDF booklet.

### `#125` — `B-IE-CROI`: Verify hypertension source: Blood Pressure | Croi Heart & Stroke Charity

- **Area / Network:** IE (372) · hypertension
- **Outcome:** `bounded_publisher_block_or_error` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** `B:B-IE-CROI`
- **Live Repository Status:** Present in live atlas/data.js as identity-only institution B:B-IE-CROI (source https://croi.ie/about/, checked 2026-11-05) with empty conditions ({}) and 0 globe-data.js nodes/edges; absent from atlas-lineage.json and bridge items, and the blood-pressure page URL does not appear.
- **Probed URL(s):** <https://croi.ie/heart/risk-factors/blood-pressure/> (`HTTP 403`)
- **Finding:** The Croi Heart & Stroke Charity blood pressure education page returns HTTP 403 Forbidden, consistent with sitewide 403 blocks on croi.ie URLs. Under U-tier discipline, no hypertension guidance or classification claims are inferred without direct inspection of the original page. B:B-IE-CROI is present in live atlas/data.js solely as an identity record with empty condition links.
- **Bounded Caveat / Remaining Gap:** HTTP 403 Forbidden on croi.ie blocks inspection of the blood pressure education page.
- **Disposition Note:** Keep open because croi.ie returns HTTP 403 Forbidden and the blood pressure page remains unverified.

### `#126` — `B-PL-PTR`: Verify gout source: Biuletyn Sekcji Mlodych Reumatologow PTR 12/2016 — Kolchicyna w leczeniu dny moczanowej

- **Area / Network:** PL (616) · gout
- **Outcome:** `bounded_publisher_block_or_error` (open follow-up in `#154`)
- **Verified `atlas/data.js` ID(s):** —
- **Live Repository Status:** Absent from live atlas/data.js institutions (PL/616 has A:gov-616-001 and 4 other other Polish B-class orgs, not B-PL-PTR), globe-data.js nodes/edges (0), atlas-lineage.json (DEC-000237 diabetes only), and bridge items (which include DEC-000727 Polish hyperuricemia survey); the PTR 2016 PDF URL does not appear.
- **Probed URL(s):** <https://www.reumatologia.ptr.net.pl/files/biuletyn_mr_grudzien16.pdf> (`network_error`)
- **Finding:** The Polish Society of Rheumatology (PTR) December 2016 young rheumatologists bulletin PDF URL fails with a DNS resolution error (nodename nor servname provided, or not known), keeping this U-tier gout article inaccessible. Because the original bulletin could not be retrieved, neither its historical edition metadata nor clinical text on colchicine in gout is verified. B-PL-PTR and this URL are absent from the live atlas datasets.
- **Bounded Caveat / Remaining Gap:** DNS resolution failure for www.reumatologia.ptr.net.pl leaves the December 2016 bulletin PDF unreachable.
- **Disposition Note:** Keep open because the hostname fails DNS resolution and no archived or replacement primary URL is verified.

---

## 6. Automated Probe Methodology & Limitations

- **Probe date:** `2026-12-27T00:38:01Z` (read-only polite HTTPS GET capped at 64 KB response headers/title, per-host concurrency cap of 2, 15 s timeout, no anti-bot bypass).
- **Interpretation:** HTTP `403` (WAF/bot challenge), `500`/`503` (transient server error), TLS hostname mismatch, DNS failure, and timeout reflect automated-client reachability at probe time — **not** automatic deletion grounds for legitimate institutions or citations. Sites requiring manual browser review, archived catalog verification, or publisher colophon inspection stay marked open.
- **Clinical boundary:** This audit addresses source provenance, organizational identity, and repository alignment only. It does not promote any source to clinical guidance or alter calculator formulas.
