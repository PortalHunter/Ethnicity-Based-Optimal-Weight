// Validates local/document link integrity. With --remote, probes publisher URLs;
// remote 403/429/timeout/blocking are inconclusive, not grounds for silently deleting a source.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { loadCore } from '../tests/load-core.mjs';

const root = new URL('../', import.meta.url);
const pages = ['README.md', 'CONTRIBUTING.md', 'index.html', 'bridge/index.html', 'reference/index.html', 'atlas/index.html', 'atlas/README.md', 'folklore/index.html', 'folklore/README.md', 'folklore/GOVERNANCE.md', 'research-preview.html',
  'optimal_body_weight_calculator-9.html', 'docs/EVIDENCE_INTEGRATION.md',
  'docs/research/SOURCE_INDEX.md', 'docs/README.md', 'docs/research/README.md',
  'docs/research/STRUCTURAL_CLINICAL_REFERENCE.md',
  'docs/research/evidence/README.md', 'docs/research/process-notes/README.md',
  'docs/process/README.md', 'docs/research/PHASE1_POPULATION_PROFILES.md'];
const internal = [];
const external = new Set();
for (const filename of pages) {
  const text = readFileSync(new URL(filename, root), 'utf8');
  const urls = [...text.matchAll(/(?:href=["']([^"']+)["']|\]\(([^)]+)\))/g)].map((m) => m[1] || m[2]);
  for (const target of urls) {
    if (target.startsWith('#') || target.startsWith('mailto:')) continue;
    if (/^https?:\/\//.test(target)) { external.add(target); continue; }
    if (target.startsWith('javascript:') || target.startsWith('data:')) throw Error('Unsafe link: ' + target);
    const path = target.split('#')[0];
    if (!path) continue;
    const dest = new URL(path, new URL(filename, root));
    internal.push([filename, path]);
    assert.ok(existsSync(dest), 'Broken internal link from ' + filename + ': ' + path);
  }
}
const { E } = loadCore();
for (const r of E.REFS) external.add(r[2]);
const guidelinesUrl = new URL('data/country-guidelines.json', root);
if (existsSync(guidelinesUrl)) {
  const guidelines = JSON.parse(readFileSync(guidelinesUrl, 'utf8'));
  if (guidelines.us_baselines && typeof guidelines.us_baselines === 'object') {
    for (const base of Object.values(guidelines.us_baselines)) {
      if (base && base.source_url) external.add(base.source_url);
    }
  }
  if (Array.isArray(guidelines.items)) {
    for (const item of guidelines.items) {
      if (item && item.source_url) external.add(item.source_url);
      if (Array.isArray(item && item.external_pgx_links)) {
        for (const lk of item.external_pgx_links) {
          if (lk && lk.url) external.add(lk.url);
        }
      }
    }
  }
}
const atlasLineageUrl = new URL('data/atlas-lineage.json', root);
if (existsSync(atlasLineageUrl)) {
  const lineage = JSON.parse(readFileSync(atlasLineageUrl, 'utf8'));
  if (Array.isArray(lineage.items)) {
    for (const item of lineage.items) {
      if (item && item.source_url) external.add(item.source_url);
    }
  }
}
const folkloreClustersUrl = new URL('data/folklore-clusters.json', root);
if (existsSync(folkloreClustersUrl)) {
  const folklore = JSON.parse(readFileSync(folkloreClustersUrl, 'utf8'));
  if (Array.isArray(folklore.items)) {
    for (const item of folklore.items) {
      if (item && item.source_url) external.add(item.source_url);
      if (Array.isArray(item && item.attestations)) {
        for (const att of item.attestations) {
          if (att && att.source_url) external.add(att.source_url);
        }
      }
    }
  }
}
const journalsUrl = new URL('atlas/journals.json', root);
if (existsSync(journalsUrl)) {
  const journalsPayload = JSON.parse(readFileSync(journalsUrl, 'utf8'));
  if (Array.isArray(journalsPayload.discovery_indexes)) {
    for (const idx of journalsPayload.discovery_indexes) {
      if (idx && idx.source_url) external.add(idx.source_url);
    }
  }
  if (Array.isArray(journalsPayload.journals)) {
    for (const journal of journalsPayload.journals) {
      if (journal && journal.source_url) external.add(journal.source_url);
      if (journal && journal.peer_review_policy_url) external.add(journal.peer_review_policy_url);
      if (journal && journal.retraction_policy_url) external.add(journal.retraction_policy_url);
      if (Array.isArray(journal && journal.indexes)) {
        for (const lk of journal.indexes) {
          if (lk && lk.source_url) external.add(lk.source_url);
        }
      }
    }
  }
}
const structuralRefUrl = new URL('data/structural-clinical-reference.json', root);
if (existsSync(structuralRefUrl)) {
  const refData = JSON.parse(readFileSync(structuralRefUrl, 'utf8'));
  const walkUrls = (node) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) { node.forEach(walkUrls); return; }
    for (const [k, v] of Object.entries(node)) {
      if ((k === 'url' || k.endsWith('_url')) && typeof v === 'string') external.add(v);
      else walkUrls(v);
    }
  };
  walkUrls(refData);
}
for (const url of external) assert.equal(new URL(url).protocol, 'https:', 'External citation must be HTTPS: ' + url);
console.log('Local links: ' + internal.length + '; external HTTPS references: ' + external.size);

if (process.argv.includes('--remote')) {
  const urls = [...external];
  let next = 0, uncertain = 0, dead = 0;
  async function check(url) {
    try {
      let response = await fetch(url, { method: 'HEAD', redirect: 'follow',
        signal: AbortSignal.timeout(5000), headers: { 'User-Agent': 'ResearchCitationChecker/1.0' } });
      if ([405, 501].includes(response.status)) response = await fetch(url,
        { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(5000) });
      if ([404, 410].includes(response.status)) {
        dead++;
        console.log('::warning::Citation returned HTTP ' + response.status + ': ' + url);
      } else if (!response.ok) {
        uncertain++;
        console.log('::warning::Citation uncertain (HTTP ' + response.status + '): ' + url);
      }
    } catch (err) {
      uncertain++;
      console.log('::warning::Citation not reachable from CI: ' + url + ' (' + err.name + ')');
    }
  }
  await Promise.all(Array.from({ length: 8 }, async () => {
    while (next < urls.length) await check(urls[next++]);
  }));
  console.log('Remote citation review: ' + urls.length + ' checked; ' + dead +
    ' apparent dead; ' + uncertain + ' inconclusive. Publisher responses require human review.');
}

