import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  DEFAULT_CLUSTER_DATA_PATH,
  DEFAULT_CLUSTER_SCHEMA_PATH,
  DEFAULT_RESEARCH_SCHEMA_PATH,
  FOLKLORE_DIR_PATH,
  REQUIRED_RESEARCH_ENTITIES,
  checkFolkloreDirectoryHygiene,
  validateFolkloreClustersBundle,
  validateFolkloreResearchDossier
} from '../scripts/check-folklore.mjs';

const clusterSchema = JSON.parse(readFileSync(DEFAULT_CLUSTER_SCHEMA_PATH, 'utf8'));
const clusterBundle = JSON.parse(readFileSync(DEFAULT_CLUSTER_DATA_PATH, 'utf8'));
const researchSchema = JSON.parse(readFileSync(DEFAULT_RESEARCH_SCHEMA_PATH, 'utf8'));

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function sampleClusterItem(exportId = 'SEED-FOLKLORE-001', clusterId = 'bangungot-nocturnal-arrhythmia') {
  return {
    export_id: exportId,
    approval_status: 'APPROVED_SCOPED',
    reviewed_by: 'Dr. Jane Doe',
    reviewed_at: '2026-12-23T18:00:00Z',
    scope_note: 'CARE-cleared metadata and brief paraphrase only; non-clinical exploratory entry.',
    cluster_id: clusterId,
    title: 'Bangungot / Lai Tai Nocturnal Death Narratives',
    regions: ['Philippines', 'Thailand'],
    reported_experience: 'Reported sudden unexpected nocturnal death or waking chest-pressure episodes in separate contexts.',
    narrative_explanation: 'Regional traditions describe nocturnal spirits, nightmares, or heavy evening meals.',
    practice_or_remedy: 'Historical protective rituals and waking sleepers (descriptions only, not advice).',
    biomedical_hypothesis: 'Separately studied nocturnal ventricular arrhythmias (e.g., Brugada hypotheses) in a subset of SUNDS cases.',
    alternative_nonmedical_explanations: [
      'Nonfatal sleep paralysis traditions conflated with sudden death',
      'Reporting bias and retrospective narrative merging'
    ],
    attestations: [
      {
        label: 'Philippine bangungot medical review',
        date_or_period: '2012',
        region: 'Philippines',
        source_url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3404490/'
      },
      {
        label: 'Cross-cultural sleep paralysis review',
        date_or_period: '2016',
        region: 'Cross-regional',
        source_url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5013036/'
      }
    ],
    care_stewardship: {
      copyright_status: 'metadata_and_brief_paraphrase_only',
      indigenous_restricted: false,
      attribution_note: 'Metadata and short paraphrases only; no copyrighted full texts reproduced.'
    },
    non_clinical_disclaimer: 'Exploratory cultural and historical signal only; not medical advice.',
    negative_controls: ['Nonfatal nightmare motifs without mortality'],
    related_conditions: ['hypertension'],
    uncertainty_note: 'Narrative records cannot establish disease prevalence or cause of death.',
    source_url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3404490/'
  };
}

function sampleResearchDossier() {
  return {
    schema_version: '1.0.0',
    non_clinical_banner: 'Exploratory Cultural & Historical Signal — Not Medical Advice.',
    story_family: {
      family_id: 'nocturnal-pressure-comparison',
      title: 'Nocturnal Pressure Traditions (Non-Diagnostic Comparison)',
      summary_paraphrase: 'Grouped historical motifs describing nighttime immobility or pressure alongside literary controls.',
      regions: ['Germany', 'Cross-regional'],
      motif_tags: ['sleep_pressure', 'nightmare'],
      is_negative_control: false,
      non_genealogical_grouping_note: 'Research grouping only; does not imply shared descent or identical medical events.'
    },
    attestations: [
      {
        attestation_id: 'FOL-TEST-0001',
        family_id: 'nocturnal-pressure-comparison',
        title_as_cataloged: 'Cross-cultural sleep paralysis review',
        source_kind: 'scholarly_article',
        source_url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5013036/',
        archive_collection: null,
        archive_record_locator: 'PMC5013036',
        edition_or_recording_id: null,
        original_language: 'en',
        translation_language: null,
        translation_provenance: null,
        collector_or_editor: null,
        printed_historical_narrator_note: null,
        community_self_identification: null,
        location_as_recorded: 'Cross-regional',
        date_documented: '2016',
        date_narrative_setting: null,
        genre: 'scholarly_bridge',
        rights_status: 'link_only',
        care_stewardship: {
          copyright_status: 'metadata_and_brief_paraphrase_only',
          indigenous_restricted: false,
          attribution_note: 'Citation metadata and brief paraphrase only.'
        },
        full_text_included: false,
        living_informant_pii_included: false
      },
      {
        attestation_id: 'FOL-TEST-0002',
        family_id: 'nocturnal-pressure-comparison',
        title_as_cataloged: 'Bangungot and Brugada literature review',
        source_kind: 'scholarly_article',
        source_url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3404490/',
        archive_collection: null,
        archive_record_locator: 'PMC3404490',
        edition_or_recording_id: null,
        original_language: 'en',
        translation_language: null,
        translation_provenance: null,
        collector_or_editor: null,
        printed_historical_narrator_note: null,
        community_self_identification: null,
        location_as_recorded: 'Philippines',
        date_documented: '2012',
        date_narrative_setting: null,
        genre: 'scholarly_bridge',
        rights_status: 'link_only',
        care_stewardship: {
          copyright_status: 'metadata_and_brief_paraphrase_only',
          indigenous_restricted: false,
          attribution_note: 'Citation metadata and brief paraphrase only.'
        },
        full_text_included: false,
        living_informant_pii_included: false
      }
    ],
    relationships: [
      {
        relationship_id: 'REL-TEST-001',
        from_attestation_id: 'FOL-TEST-0001',
        to_attestation_id: 'FOL-TEST-0002',
        relationship_type: 'unknown',
        evidence_note: 'Distinct phenomena (nonfatal sleep paralysis vs sudden nocturnal death literature); kept separate.'
      }
    ],
    features: [
      {
        feature_id: 'FEAT-TEST-001',
        attestation_id: 'FOL-TEST-0001',
        literalness_category: 'described_human_experience',
        reported_experience: 'Temporary waking immobility and chest pressure.',
        narrative_explanation: 'Various regional accounts invoke spirits or nightmares.',
        practice_or_remedy: 'Historical protective sayings described as cultural context only.',
        reported_outcome: 'Typically transient and nonfatal in sleep-paralysis studies.',
        remedy_safety_note: 'Historical descriptions only; never clinical treatment advice.',
        contradictions_or_omissions: 'Cannot be equated with fatal nocturnal arrhythmias.'
      }
    ],
    hypotheses: [
      {
        hypothesis_id: 'HYP-TEST-001',
        family_id: 'nocturnal-pressure-comparison',
        supporting_feature_ids: ['FEAT-TEST-001'],
        candidate_biomedical_question: 'Do historical chest-pressure accounts overlap phenomenologically with REM sleep paralysis?',
        biomedical_hypothesis: 'Some waking immobility accounts may reflect sleep-paralysis physiology rather than fatal arrhythmia.',
        alternative_nonmedical_explanations: [
          'Shared literary tropes and translation framing',
          'Dream narratives unrelated to sleep paralysis'
        ],
        falsifiable_predictions: [
          'Independent first-person accounts should report waking immobility and rapid spontaneous recovery.'
        ],
        disconfirming_or_limiting_evidence: 'Edited folktales lack clinical confirmation and often conflate distinct events.',
        literature_citations: [
          {
            title: 'Cross-cultural sleep paralysis review',
            year: 2016,
            source_url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5013036/'
          }
        ],
        evidence_grade: 'A_observational_resemblance',
        non_clinical_disclaimer: 'Hypothesis only; not medical advice or clinical diagnosis.'
      }
    ],
    reviews: [
      {
        review_id: 'REV-TEST-001',
        target_type: 'hypothesis',
        target_id: 'HYP-TEST-001',
        stage: 'hypothesis_hygiene_gate',
        reviewer: 'Dr. Jane Doe',
        reviewed_at: '2026-12-23T18:00:00Z',
        cultural_governance_outcome: 'cleared_public_metadata_only',
        review_outcome: 'APPROVED_SCOPED',
        scope_note: 'Synthetic fixture verified for non-clinical separation and CARE compliance.'
      }
    ]
  };
}

test('live folklore directory hygiene, 6-entity research schema, and curated 343-cluster bundle pass', () => {
  const hygiene = checkFolkloreDirectoryHygiene(FOLKLORE_DIR_PATH);
  assert.equal(hygiene.ok, true, hygiene.errors.join('\n'));
  for (const entity of REQUIRED_RESEARCH_ENTITIES) {
    assert.ok(Object.hasOwn(researchSchema.$defs, entity), `Missing $defs.${entity}`);
  }
  const res = validateFolkloreClustersBundle(clusterBundle, clusterSchema, {
    requireCuratedClusterRange: true
  });
  assert.equal(res.ok, true, res.errors.join('\n'));
  assert.ok(res.stats.itemCount >= 250, `Expected >= 250 curated clusters, got ${res.stats.itemCount}`);
  assert.equal(res.stats.itemCount, 343);
  const totalAttestations = clusterBundle.items.reduce(
    (sum, item) => sum + item.attestations.length,
    0
  );
  assert.equal(totalAttestations, 1342);

  const requiredIds = [
    'bangungot-lai-tai-pokkuri-nocturnal-death',
    'alpdrucken-batibat-pisadeira-sleep-pressure',
    'pythagorean-mediterranean-fava-bean-g6pd',
    'pastoralist-milk-traditions-lactase-persistence',
    'polished-rice-kakke-beriberi-thiamine',
    'winter-evergreen-anneda-scurvy-ascorbate',
    'mesoamerican-nixtamal-maize-vs-pellagra',
    'southern-african-iron-brewing-ferroportin',
    'podagra-king-disease-lore-vs-urate-genetics',
    'andean-soroche-mountain-lore-hypoxia-epas1',
    'irish-falling-sickness-holy-well-lexicon',
    'literary-magical-cure-and-animal-fable-controls'
  ];
  const actualIds = clusterBundle.items.map((item) => item.cluster_id);
  for (const id of requiredIds) {
    assert.ok(actualIds.includes(id), `Missing curated cluster ${id}`);
  }
  assert.equal(new Set(actualIds).size, 343);
  const negControlCount = clusterBundle.items.filter((item) =>
    /negative[-_\s]control/i.test(`${item.cluster_id} ${item.title}`)
  ).length;
  assert.ok(negControlCount >= 50, `Expected >= 50 negative-control clusters, got ${negControlCount}`);

  for (const item of clusterBundle.items) {
    assert.ok(item.attestations.length >= 2, `${item.cluster_id} needs >= 2 dated attestations`);
    assert.ok(Array.isArray(item.negative_controls) && item.negative_controls.length >= 1);
    assert.ok(typeof item.uncertainty_note === 'string' && item.uncertainty_note.trim().length >= 15);
    assert.notEqual(
      item.reported_experience.trim().toLowerCase(),
      item.biomedical_hypothesis.trim().toLowerCase()
    );
  }
});

test('curated-bundle gate fails closed on undated attestations, conflated layers, clinical claims, missing controls, or no negative-control cluster', () => {
  const makeCuratedBundle = (mutate) => {
    const items = Array.from({ length: 10 }, (_, idx) => {
      const idNum = String(idx + 1).padStart(3, '0');
      const isControl = idx === 9;
      const item = sampleClusterItem(
        `SEED-FOLKLORE-${idNum}`,
        isControl ? `literary-negative-control-${idNum}` : `cluster-region-${idNum}`
      );
      item.regions = [`Region-${idx + 1}`];
      item.title = isControl
        ? `Negative Control Cluster ${idNum}`
        : `Curated Folklore Cluster ${idNum}`;
      return item;
    });
    const bundle = {
      schema_version: '1.0.0',
      pillar: 'folklore',
      generated_at: '2026-12-23T19:45:00Z',
      approval_policy: 'APPROVED_SCOPED_ONLY',
      approval_status: 'APPROVED_SCOPED',
      item_count: items.length,
      items
    };
    mutate(bundle);
    return bundle;
  };

  const valid = makeCuratedBundle(() => {});
  assert.equal(
    validateFolkloreClustersBundle(valid, clusterSchema, { requireCuratedClusterRange: true }).ok,
    true
  );

  const undated = makeCuratedBundle((b) => {
    b.items[0].attestations[0].date_or_period = 'recent';
  });
  assert.equal(
    validateFolkloreClustersBundle(undated, clusterSchema, { requireCuratedClusterRange: true }).ok,
    false
  );

  const conflated = makeCuratedBundle((b) => {
    b.items[0].biomedical_hypothesis = b.items[0].reported_experience;
  });
  assert.equal(
    validateFolkloreClustersBundle(conflated, clusterSchema, { requireCuratedClusterRange: true }).ok,
    false
  );

  const clinicalClaim = makeCuratedBundle((b) => {
    b.items[0].practice_or_remedy = 'Clinically proven cure for fever when taken daily.';
  });
  assert.equal(
    validateFolkloreClustersBundle(clinicalClaim, clusterSchema, { requireCuratedClusterRange: true }).ok,
    false
  );

  const missingNegativeControls = makeCuratedBundle((b) => {
    delete b.items[0].negative_controls;
  });
  assert.equal(
    validateFolkloreClustersBundle(missingNegativeControls, clusterSchema, { requireCuratedClusterRange: true }).ok,
    false
  );

  const missingUncertainty = makeCuratedBundle((b) => {
    delete b.items[0].uncertainty_note;
  });
  assert.equal(
    validateFolkloreClustersBundle(missingUncertainty, clusterSchema, { requireCuratedClusterRange: true }).ok,
    false
  );

  const noControlCluster = makeCuratedBundle((b) => {
    b.items[9].cluster_id = 'cluster-region-010';
    b.items[9].title = 'Curated Folklore Cluster 010';
  });
  assert.equal(
    validateFolkloreClustersBundle(noControlCluster, clusterSchema, { requireCuratedClusterRange: true }).ok,
    false
  );
});

test('6-entity research dossier validates cleanly and rejects CARE/privacy/alternative-explanation violations', () => {
  const valid = sampleResearchDossier();
  assert.equal(validateFolkloreResearchDossier(valid, researchSchema).ok, true);

  const fullText = clone(valid);
  fullText.attestations[0].full_text_included = true;
  assert.equal(validateFolkloreResearchDossier(fullText, researchSchema).ok, false);

  const withPii = clone(valid);
  withPii.attestations[0].living_informant_pii_included = true;
  assert.equal(validateFolkloreResearchDossier(withPii, researchSchema).ok, false);

  const restrictedRights = clone(valid);
  restrictedRights.attestations[0].rights_status = 'restricted';
  assert.equal(validateFolkloreResearchDossier(restrictedRights, researchSchema).ok, false);

  const restrictedIndigenous = clone(valid);
  restrictedIndigenous.attestations[0].care_stewardship.indigenous_restricted = true;
  assert.equal(validateFolkloreResearchDossier(restrictedIndigenous, researchSchema).ok, false);

  const noAlternatives = clone(valid);
  noAlternatives.hypotheses[0].alternative_nonmedical_explanations = [];
  assert.equal(validateFolkloreResearchDossier(noAlternatives, researchSchema).ok, false);

  const botReviewer = clone(valid);
  botReviewer.reviews[0].reviewer = 'qwen';
  assert.equal(validateFolkloreResearchDossier(botReviewer, researchSchema).ok, false);
});

test('folklore-clusters bundle accepts SEED/DEC items and fails closed on invalid CARE, count, URL, reviewer, or status fields', () => {
  const validBundle = {
    schema_version: '1.0.0',
    pillar: 'folklore',
    generated_at: '2026-12-23T18:00:00Z',
    approval_policy: 'APPROVED_SCOPED_ONLY',
    approval_status: 'APPROVED_SCOPED',
    item_count: 2,
    items: [
      sampleClusterItem('SEED-FOLKLORE-001', 'bangungot-nocturnal-arrhythmia'),
      sampleClusterItem('DEC-000007', 'fava-bean-g6pd-cluster')
    ]
  };
  assert.equal(validateFolkloreClustersBundle(validBundle, clusterSchema).ok, true);
  assert.equal(
    validateFolkloreClustersBundle(validBundle, clusterSchema, { requireCuratedClusterRange: true }).ok,
    false
  );

  const oneAttestation = clone(validBundle);
  oneAttestation.items[0].attestations = [oneAttestation.items[0].attestations[0]];
  assert.equal(validateFolkloreClustersBundle(oneAttestation, clusterSchema).ok, false);

  const dupAttestation = clone(validBundle);
  dupAttestation.items[0].attestations[1] = clone(dupAttestation.items[0].attestations[0]);
  assert.equal(validateFolkloreClustersBundle(dupAttestation, clusterSchema).ok, false);

  const indigenousTrue = clone(validBundle);
  indigenousTrue.items[0].care_stewardship.indigenous_restricted = true;
  assert.equal(validateFolkloreClustersBundle(indigenousTrue, clusterSchema).ok, false);

  const badCopyright = clone(validBundle);
  badCopyright.items[0].care_stewardship.copyright_status = 'full_text_copied';
  assert.equal(validateFolkloreClustersBundle(badCopyright, clusterSchema).ok, false);

  const badCond = clone(validBundle);
  badCond.items[0].related_conditions = ['influenza'];
  assert.equal(validateFolkloreClustersBundle(badCond, clusterSchema).ok, false);

  const httpUrl = clone(validBundle);
  httpUrl.items[0].source_url = 'http://example.org/folklore';
  assert.equal(validateFolkloreClustersBundle(httpUrl, clusterSchema).ok, false);

  const localhostUrl = clone(validBundle);
  localhostUrl.items[0].attestations[0].source_url = 'https://localhost:8443/internal';
  assert.equal(validateFolkloreClustersBundle(localhostUrl, clusterSchema).ok, false);

  const botReviewer = clone(validBundle);
  botReviewer.items[0].reviewed_by = 'qwen';
  assert.equal(validateFolkloreClustersBundle(botReviewer, clusterSchema).ok, false);

  const extraKey = clone(validBundle);
  extraKey.items[0].internal_note = 'not allowed';
  assert.equal(validateFolkloreClustersBundle(extraKey, clusterSchema).ok, false);

  const mismatchCount = clone(validBundle);
  mismatchCount.item_count = 99;
  assert.equal(validateFolkloreClustersBundle(mismatchCount, clusterSchema).ok, false);

  const badStatus = clone(validBundle);
  badStatus.items[0].approval_status = 'PROVI' + 'SIONAL';
  assert.equal(validateFolkloreClustersBundle(badStatus, clusterSchema).ok, false);
});
