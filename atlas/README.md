# Global Health Atlas

Interactive 3D globe and keyboard-accessible directory exploring public-health authorities, specialist organizations, regional biomedical journals, and documented institutional networks across 248 UN M49 countries and areas.

Open `index.html` in a browser (served locally or via GitHub Pages). All datasets load locally with zero external runtime fetches and strict Content Security Policy enforcement.

## Included Static Data

- **`data.js` (`globalThis.AtlasData`):** 248 canonical UN M49 countries and areas (ISO-only non-M49 entries excluded from the canonical table), 685 sourced directory records across 9 institution types, and a complete 248 × 7 = 1,736 condition-coverage grid for the 7 tracked conditions.
- **`globe-data.js` (`globalThis.AtlasGlobeData`):** 616 network nodes, 850 documented connections (848 with coordinates on both endpoints, 2 without), 127 Natural Earth coastline rings, and 1,338 land dots.
- **`office-locations.csv`:** 325 sourced office entries (46 with a published street address) and explicit marker-precision labels (`site` 14, `street` 7, `district` 68, `city` 236).
- **`journals.json`:** 255 regional biomedical journals with publisher M49 area name, UN/WHO region, linked condition keys, ISSN/eISSN (when verified), source URLs, peer-review/retraction policy links (when verified), access model, normalized translation basis, 191 journal-to-index links, and 13 regional discovery indexes (`discovery_indexes`).
- **`../data/atlas-lineage.json`:** 328 human-approved guideline provenance records across 9 condition keys and 251 ISO areas, distinguishing `native_cohort`, `adapted_regional`, `borrowed_who_us_eu`, and explicit `unknown` areas, paired with strict coordinate-precision tags (`site`, `interpolated`, `list-only`).

## Globe Connections, Provenance Overlay & Controls

- Rotate the globe by dragging or using the arrow keys while the canvas is focused. Use `+`, `−`, pinch-zoom, or `Reset view` (or `Home`) to navigate.
- Connection lines use distinct colors and dash patterns for regional assignments, health authority remit, office coverage, institutional roles, membership, cooperation, and shared research authorship.
- Toggle the **Guideline provenance overlay** (`Native cohort`, `Adapted regional`, `Borrowed (WHO/US/EU)`, or `Unknown`) and filter by condition to inspect whether guidelines derive from local homogeneous cohorts versus borrowed external standards. Every plotted marker and `list-only` record displays its explicit coordinate-precision tag (`site`, `interpolated`, or `list-only`) and primary HTTPS source link.
- Switch the searchable directory between **Institutions**, **Area coverage** (with guideline lineage column and filter), and **Regional journals** (filterable by discovery index, UN region, condition, and search query, with editorial neutrality notes and links to all 13 regional discovery indexes).
- Shared-research links indicate matching authorship attribution to the same source publication. Evaluating scientific agreement or contradiction requires separately reviewed comparisons; none are recorded in this snapshot.
- Office cards distinguish geocoded site markers, street-address-interpolated markers, and approximate district or city markers. Every marker retains its source link, and site or street markers include a separate coordinate source.

## Attribution & Non-Sovereignty Scope

- Geographic areas follow the [UNSD M49 standard](https://unstats.un.org/unsd/methodology/m49/overview/).
- Physical land outlines and representative area points derive from [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) (public domain). The globe renders physical coastlines without political borders or sovereignty claims.
- Institutional links, WHO regional assignments, and publication authorship records support research discovery only. They do not establish clinical recommendations, national legal endorsements, or ancestry risk scores. Unknown or competing authority evidence stays visibly labeled.
