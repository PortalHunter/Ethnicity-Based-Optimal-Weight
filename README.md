# Ancestry Health: body weight range calculator

A free, browser-only calculator that estimates a healthy weight range from your height, frame size, age, and ancestry, with notes on health conditions.
It runs entirely in your browser. Nothing you type is sent anywhere.

An optional **Lab Results & Nutrition Guidance** section lets you enter values from your own laboratory report, including units and the lab's high/low/critical flag when supplied. It offers source-linked explanations, practical questions for your clinician and general food-pattern examples where supported. Reported eGFR and urine ACR receive kidney-context notes only; unsupported tests receive no invented interpretation. **Lab entries never change the weight estimate or make diagnoses.** The optional section also contains a **separate, expandable diet-research comparison** (Mediterranean, DASH, Portfolio, lower-carb, keto, plant-forward and time-restricted eating), including study findings, limitations and safety cautions. Source-linked comparisons may be shown for selected reported high lab flags **only when no safety suppression is active**; they are prompts for discussion with a doctor or dietitian, never an individually prescribed eating plan. The evidence scope and limitations are documented in [Lab Education](docs/LAB_EDUCATION.md) and the [diet-pattern review](docs/research/DIET_PATTERN_EVIDENCE_2026-11-04.md).

**[Open the calculator](https://portalhunter.github.io/Ethnicity-Based-Optimal-Weight/)** · **[Open the Guideline Bridge](https://portalhunter.github.io/Ethnicity-Based-Optimal-Weight/bridge/)** · **[Open the World Atlas](https://portalhunter.github.io/Ethnicity-Based-Optimal-Weight/atlas/)** · **[Open the Folklore Showcase](https://portalhunter.github.io/Ethnicity-Based-Optimal-Weight/folklore/)**

## Contribute research, corrections, or ideas

**Ancestry Health welcomes scientific and community scrutiny.** Clinicians, registered dietitians, researchers, pharmacists, geneticists, statisticians, software developers, students, and the public can submit relevant studies, point out limitations, challenge existing claims, improve accessibility, or propose additional educational modules. No credentials are required to submit a question or correction.

- **[Submit a scientific study or guideline](https://github.com/PortalHunter/Ethnicity-Based-Optimal-Weight/issues/new?template=01-scientific-evidence.md)** — including contrary or negative findings.
- **[Question or correct a health claim](https://github.com/PortalHunter/Ethnicity-Based-Optimal-Weight/issues/new?template=02-evidence-correction.md)** — evidence-based criticism is especially welcome.
- **[Propose a new module](https://github.com/PortalHunter/Ethnicity-Based-Optimal-Weight/issues/new?template=03-module-proposal.md)** — extensions are welcome when they support the educational mission.
- **[Share general or accessibility feedback](https://github.com/PortalHunter/Ethnicity-Based-Optimal-Weight/issues/new?template=04-general-feedback.md)** — help make the project clearer and more inclusive.
- **[Browse and discuss open issues](https://github.com/PortalHunter/Ethnicity-Based-Optimal-Weight/issues)** or contribute code/documentation through a pull request.

See the [scientific contribution and review policy](docs/SCIENTIFIC_CONTRIBUTIONS.md) and [contributor guide](CONTRIBUTING.md). Submissions are evaluated for evidence quality, uncertainty, safety, scope and copyright, not accepted automatically. Research contributions do not authorize clinical advice, medication decisions or unvalidated changes to weight calculations. **Please do not post real patient records or genomic data in public issues.**

## How it works

- **Two visually distinct bands:** The calculator clearly separates the **Guideline BMI / Waist Band** *(established WHO/NICE/ADA population screening thresholds)* from the **Frame-Adjusted Sub-Range** *(an exploratory skeletal heuristic from Grant/MetLife + classic IBW overlap — not established metabolic/energetic research)*.
- **Your ancestry sets the healthy BMI range.** Some groups get the lower cut-offs recommended by WHO and NICE. With mixed ancestry, the cut-offs follow the background you identify with.
- **Your frame size narrows it down.** Wrist size (and elbow, if you enter it) adjusts four classic ideal-weight formulas, and the suggested range is where those formulas overlap the healthy range.
- **Conditions add context.** Diabetes risk can lower the top of the range for groups where the evidence supports it, and an optional waist measurement adds the ADA 2026 waist check.

**This is an educational estimate, not medical advice.** It isn't clinically validated, and it doesn't replace a target set by your own doctor. It doesn't give a range for under-18s or during pregnancy or breastfeeding.

## Four-Pillar Roadmap

1. **Dual-Band Weight Calculator & Lab Context (`/`, live now):** Side-by-side separation of established WHO/NICE/ADA BMI and waist screening bands from the exploratory Grant/MetLife + classic IBW frame heuristic, plus optional browser-local Lab Results & Nutrition Guidance.
2. **US vs. Homogeneous-Country Clinical Guideline Bridge ([`/bridge/`](https://portalhunter.github.io/Ethnicity-Based-Optimal-Weight/bridge/), live now):** Side-by-side screening threshold comparisons across 7 core conditions (*type 2 diabetes, hypertension, dyslipidemia, gout, lactose intolerance, celiac disease, and hemochromatosis*) with plain-language clinician discussion prompts.
3. **Interactive World Map & Guideline-Lineage Network ([`/atlas/`](https://portalhunter.github.io/Ethnicity-Based-Optimal-Weight/atlas/), live now):** National health authorities, regional biomedical journals, and provenance links showing which guidelines derive from native cohorts versus borrowed US/European/WHO standards.
4. **Cultural Folklore & Historical Health Signals Showcase ([`/folklore/`](https://portalhunter.github.io/Ethnicity-Based-Optimal-Weight/folklore/), live now):** Strictly non-clinical, CARE-compliant explorer connecting multi-regional stories and oral histories to candidate biomedical hypotheses, nonmedical alternatives, and literary negative controls.

## External Public Tools We Link To (Not Rebuilt Here)

Rather than duplicating mature open resources, Ancestry Health cross-links directly to:

- [UK NHS BMI Calculator](https://www.nhs.uk/health-assessment-tools/calculate-your-body-mass-index/) (NICE lower cut-offs and waist-to-height context)
- [American Diabetes Association](https://diabetes.org/living-with-diabetes/newly-diagnosed) and [Joslin Asian American Diabetes Initiative](https://www.joslin.org/patient-care/diabetes-education/asian-american-diabetes-initiative/am-i-at-risk)
- [FAO Food-Based Dietary Guidelines](https://www.fao.org/nutrition/education/food-dietary-guidelines/en/) (100+ national food guides)
- [WHO Global Health Observatory (GHO)](https://www.who.int/data/gho) and [IHME GBD Compare](https://vizhub.healthdata.org/gbd-compare/) (epidemiology maps)
- [CPIC](https://cpicpgx.org/) and [PharmGKB](https://www.pharmgkb.org/) (pharmacogenetic allele frequencies and drug-gene guidelines)
- [D-PLACE](https://d-place.org/) (cross-cultural and ecological dataset reference)

## What's in this repository

- [`index.html`](index.html) and [`preview-assets/`](preview-assets/): the live calculator.
- [`bridge/`](bridge/index.html) and [`data/country-guidelines.json`](data/country-guidelines.json): the US vs. Country Clinical Guideline Bridge and its 275 human-reviewed comparisons across 137 jurisdictions (1986–2026).
- [`atlas/`](atlas/index.html) and [`data/atlas-lineage.json`](data/atlas-lineage.json): the interactive Global Health Atlas globe (616 nodes, 850 edges), searchable directory of 685 institutions across 248 UN M49 areas, and 328 reviewed guideline-lineage records.
- [`folklore/`](folklore/index.html) and [`data/folklore-clusters.json`](data/folklore-clusters.json): the strictly non-clinical, CARE-compliant Cultural Folklore & Historical Health Signals showcase and its 389 reviewed clusters (67 negative controls; country filters cover at least 208 of 248 UN M49 areas).
- [`optimal_body_weight_calculator-9.html`](optimal_body_weight_calculator-9.html): the classic single-file calculator, which uses the same calculation engine.
- [`research-preview.html`](research-preview.html): the public list of sources.
- [`docs/`](docs/README.md): how the calculator works, the research behind it, and maintainer notes.
- [`tests/`](tests/) and [`scripts/`](scripts/): automated checks.
- [PRIVACY.md](PRIVACY.md), [SECURITY.md](SECURITY.md), [CONTRIBUTING.md](CONTRIBUTING.md), [LICENSE](LICENSE) (MIT software) and [LICENSE-CONTENT.md](LICENSE-CONTENT.md) (CC BY 4.0 for eligible original educational content).

## Licensing

Ancestry Health uses **two clearly scoped licenses**:

- **Software — [MIT License](LICENSE):** the calculator's HTML, CSS, JavaScript, calculation engine, tests and software files remain available under the existing MIT license.
- **Original educational and research prose — [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE-CONTENT.md):** an **additional licensing option** for original research summaries, explanations and documentation where the authors own or have permission to license the content. See the notice for precise scope and [CC BY 4.0 terms](https://creativecommons.org/licenses/by/4.0/).

CC BY 4.0 permits reuse, adaptations and commercial use with appropriate attribution, a license link and indication of changes. Existing MIT permissions are not withdrawn. **External journal articles, publisher figures, third-party media and other material not owned by this project are not relicensed.** Licensing educational content does not mean it is verified medical guidance.

## Running the tests

You need Node.js 22 or newer and Chrome or Chromium.

```
npm ci --prefix tests
npm test --prefix tests
node tests/population-phase1.test.mjs
node scripts/check-evidence.mjs
node scripts/check-legacy-review-batch.mjs
node scripts/check-diet-handoffs.mjs
node scripts/check-public-boundary.mjs
node scripts/check-country-guidelines.mjs
node scripts/check-atlas-lineage.mjs
node scripts/check-folklore.mjs
node scripts/check-links.mjs
```

If Chrome isn't in a standard location, set `CHROME_PATH=/path/to/chrome`. The same checks run automatically on every push to `main` and on pull requests.
