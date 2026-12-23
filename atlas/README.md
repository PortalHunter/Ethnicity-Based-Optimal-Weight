# Global Health Atlas

Interactive 3D globe and keyboard-accessible directory exploring public-health authorities, specialist organizations, regional biomedical journals, and documented institutional networks across 248 UN M49 countries and areas.

Open `index.html` in a browser (served locally or via GitHub Pages). All datasets load locally with zero external runtime fetches and strict Content Security Policy enforcement.

## Included Static Data

- **`data.js` (`globalThis.AtlasData`):** 248 canonical UN M49 countries and areas (ISO-only non-M49 entries excluded from the canonical table), 661 sourced directory records across 9 institution types, and condition-coverage dispositions for the 7 tracked conditions.
- **`globe-data.js` (`globalThis.AtlasGlobeData`):** 563 network nodes, 754 documented connections (370 mappable with coordinates for both endpoints, 384 retained as list-only), 127 Natural Earth coastline rings, and 1,338 land dots.
- **`office-locations.csv`:** 31 sourced office entries with 29 published street addresses and explicit marker-precision labels (`site`, `street`, `district`, `city`).
- **`journals.json`:** 27 regional biomedical journals with publisher M49 area, ISSN/eISSN (when verified), source URLs, peer-review/retraction policy links (when verified), access model, and normalized translation basis.

## Globe Connections & Controls

- Rotate the globe by dragging or using the arrow keys while the canvas is focused. Use `+`, `−`, pinch-zoom, or `Reset view` (or `Home`) to navigate.
- Connection lines use distinct colors and dash patterns for regional assignments, health authority remit, office coverage, institutional roles, membership, cooperation, and shared research authorship.
- Shared-research links indicate matching authorship attribution to the same source publication. Evaluating scientific agreement or contradiction requires separately reviewed comparisons; none are recorded in this snapshot.
- Office cards distinguish geocoded site markers, street-address-interpolated markers, and approximate district or city markers. Every marker retains its source link, and site or street markers include a separate coordinate source.

## Attribution & Non-Sovereignty Scope

- Geographic areas follow the [UNSD M49 standard](https://unstats.un.org/unsd/methodology/m49/overview/).
- Physical land outlines and representative area points derive from [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) (public domain). The globe renders physical coastlines without political borders or sovereignty claims.
- Institutional links, WHO regional assignments, and publication authorship records support research discovery only. They do not establish clinical recommendations, national legal endorsements, or ancestry risk scores. Unknown or competing authority evidence stays visibly labeled.
