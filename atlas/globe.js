(() => {
  'use strict';

  const data = globalThis.AtlasGlobeData;
  const atlasData = globalThis.AtlasData;
  const get = (id) => document.getElementById(id);
  const canvas = get('globe-canvas');
  const ctx = canvas.getContext('2d');
  if (!data || !ctx) {
    get('globe-count').textContent = 'Globe unavailable. Use the searchable table below.';
    return;
  }

  const layers = {
    authority: { name: 'Health authority remit', color: '#76a8ff', dash: [6, 3], cap: 12 },
    office: { name: 'Office coverage', color: '#e7e584', dash: [3, 3], cap: 20 },
    coverage: { name: 'Regional assignment', color: '#59e9f4', dash: [], cap: 38 },
    membership: { name: 'Membership', color: '#f3b869', dash: [4, 3], cap: 22 },
    research: { name: 'Shared research', color: '#fb90d7', dash: [8, 3, 2, 3], cap: 16 },
    cooperation: { name: 'Cooperation and service', color: '#9cf2a3', dash: [1.5, 3], cap: 16 },
    organization: { name: 'Organizational role', color: '#bea7ff', dash: [], cap: 18 },
  };
  const lineageMeta = {
    native_cohort: { label: 'Native cohort', color: '#34d399', shape: 'circle' },
    adapted_regional: { label: 'Adapted regional', color: '#fbbf24', shape: 'diamond' },
    borrowed_who_us_eu: { label: 'Borrowed (WHO/US/EU)', color: '#f472b6', shape: 'square' },
    unknown: { label: 'Unknown provenance', color: '#94a3b8', shape: 'hollow' },
  };
  const allowedLineageTypes = new Set(Object.keys(lineageMeta));
  const allowedPrecisions = new Set(['site', 'interpolated', 'list-only']);
  const conditionLabels = {
    diabetes: 'Diabetes',
    hypertension: 'Hypertension',
    dyslipidemia: 'Dyslipidemia / high cholesterol',
    gout: 'Gout',
    lactose: 'Lactose intolerance',
    celiac: 'Celiac disease',
    hemochromatosis: 'Hemochromatosis',
  };
  const initial = { lon: -13, lat: 26, zoom: 1 };
  const view = { ...initial };
  const focus = get('globe-focus');
  const layerGroup = get('globe-layers');
  const layersAllBtn = get('globe-layers-all');
  const indexList = get('connection-list');
  const detail = get('connection-detail');
  const endpointDetail = get('endpoint-detail');
  const previous = get('edges-prev');
  const next = get('edges-next');
  const playToggle = get('globe-play-toggle');
  const lineageButtons = [...document.querySelectorAll('#lineage-bar [data-lineage]')];
  const lineageCondition = get('globe-lineage-condition');
  const lineageStatus = get('lineage-status');
  const lineageList = get('lineage-list');
  const lineageDetail = get('lineage-detail');
  const lineagePrev = get('lineage-prev');
  const lineageNext = get('lineage-next');
  const allLayerKeys = [...Object.keys(layers), 'lineage'];
  const layerChipMeta = {
    ...layers,
    lineage: { name: 'Guideline lineage', color: '#34d399', dash: [6, 3] },
  };
  const layerChipButtons = new Map();
  const activeLayers = new Set(allLayerKeys);
  const PAGE_SIZE = 8;
  const LINEAGE_PAGE_SIZE = 6;
  const RAD = Math.PI / 180;
  const AUTO_ROTATE_DEG_PER_SEC = 4.2;
  const isHttpOrigin = location.protocol === 'http:' || location.protocol === 'https:';
  const motionQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let prefersReducedMotion = Boolean(motionQuery?.matches);
  let isPlaying = !prefersReducedMotion;
  let animTimeSec = 0;
  let lastFrameMs = 0;
  let rafTicks = 0;
  let flyAnim = null;
  let matched = [];
  let drawn = [];
  let mappableCount = 0;
  let lastDeclutterZoomBucket = -1;
  let selected = '';
  let hovered = '';
  let hoveredNode = '';
  let page = 0;
  let frame = 0;
  let hitLines = [];
  let hitNodes = [];
  let hitLineage = [];
  let lineageLoaded = false;
  let lineageFailed = false;
  let lineageItems = [];
  let lineageArcs = [];
  let activeLineage = 'all';
  let selectedLineageId = '';
  let lineagePage = 0;
  let lineageMatched = [];
  const pointers = new Map();
  let dragged = false;

  const areasByIso = new Map((atlasData?.areas || []).map((area) => [area.iso, area]));

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function isSafeHttps(url) {
    try {
      return new URL(url).protocol === 'https:';
    } catch {
      return false;
    }
  }

  function source(url, title) {
    if (!isSafeHttps(url)) return el('span', 'Unknown source', 'unknown-source-badge');
    const parsed = new URL(url);
    const anchor = el('a', title);
    anchor.href = parsed.href;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    return anchor;
  }

  function normalizedPrecision(raw) {
    if (raw === 'site') return 'site';
    if (raw === 'street' || raw === 'district' || raw === 'city' || raw === 'interpolated') {
      return 'interpolated';
    }
    return 'list-only';
  }

  function precisionBadge(raw) {
    const tier = normalizedPrecision(raw);
    return el('span', tier, 'precision-badge ' + tier);
  }

  function lineageBadge(type) {
    const meta = lineageMeta[type] || lineageMeta.unknown;
    return el('span', meta.label, 'lineage-badge ' + (lineageMeta[type] ? type : 'unknown'));
  }

  function sphere([lon, lat]) {
    const a = lon * RAD;
    const b = lat * RAD;
    return [Math.cos(b) * Math.sin(a), Math.sin(b), Math.cos(b) * Math.cos(a)];
  }

  function wrapLon(lon) {
    let wrapped = ((lon + 180) % 360 + 360) % 360 - 180;
    if (wrapped === -180 && lon > 0) wrapped = 180;
    return wrapped;
  }

  function vecToLonLat(v) {
    return [Math.atan2(v[0], v[2]) / RAD, Math.atan2(v[1], Math.hypot(v[0], v[2])) / RAD];
  }

  function slerpUnit(a, b, t) {
    const cosine = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    const theta = Math.acos(cosine);
    if (theta < .0001) return a;
    const sin = Math.sin(theta);
    if (Math.abs(sin) < .00001) return t < .5 ? a : b;
    const start = Math.sin((1 - t) * theta) / sin;
    const end = Math.sin(t * theta) / sin;
    return [a[0] * start + b[0] * end, a[1] * start + b[1] * end, a[2] * start + b[2] * end];
  }

  function easeInOutCubic(t) {
    return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function edgePhaseSeed(id) {
    let h = 2166136261;
    for (let i = 0; i < id.length; i++) {
      h ^= id.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ((h >>> 0) % 1000) / 1000;
  }

  function interpolate(a, b, t) {
    const cosine = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    const theta = Math.acos(cosine);
    if (theta < .0001) return a;
    const sin = Math.sin(theta);
    if (Math.abs(sin) < .00001) return t < .5 ? a : b;
    const start = Math.sin((1 - t) * theta) / sin;
    const end = Math.sin(t * theta) / sin;
    const lift = 1 + Math.sin(Math.PI * t) * Math.min(.35, .18 * theta + .035);
    return a.map((value, i) => (value * start + b[i] * end) * lift);
  }

  function interpolateLineage(a, b, t) {
    const cosine = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    const theta = Math.acos(cosine);
    if (theta < .0001) return a;
    const sin = Math.sin(theta);
    if (Math.abs(sin) < .00001) return t < .5 ? a : b;
    const start = Math.sin((1 - t) * theta) / sin;
    const end = Math.sin(t * theta) / sin;
    const lift = 1 + Math.sin(Math.PI * t) * Math.min(.44, .24 * theta + .075);
    return a.map((value, i) => (value * start + b[i] * end) * lift);
  }

  const points = Object.fromEntries(Object.entries(data.nodes)
    .filter(([, node]) => node.position).map(([key, node]) => [key, sphere(node.position)]));
  const officeIds = Object.keys(data.nodes).filter((key) => data.nodes[key].precision);
  const mappable = ({ left, right }) => points[left] && points[right];
  const coasts = data.coasts.map((ring) => ring.map(sphere));
  const dots = data.dots.map(sphere);
  const graticule = [];
  for (let lat = -60; lat <= 60; lat += 30) {
    graticule.push(Array.from({ length: 91 }, (_, i) => sphere([i * 4 - 180, lat])));
  }
  for (let lon = -180; lon < 180; lon += 30) {
    graticule.push(Array.from({ length: 46 }, (_, i) => sphere([lon, i * 4 - 90])));
  }
  const paths = new Map(data.edges.filter(mappable).map((edge) => [edge.id, Array.from({ length: 37 }, (_, i) =>
    interpolate(points[edge.left], points[edge.right], i / 36))]));
  const edgeSeeds = new Map(data.edges.map((edge) => [edge.id, edgePhaseSeed(edge.id)]));

  function resolveReferenceNodeId(item) {
    const issuer = String(item.borrowed_from_issuer || '');
    if (/\bISH\b|International Society of Hypertension/i.test(issuer) && points['D:ISH']) return 'D:ISH';
    if (/\bPAHO\b|Pan American Health/i.test(issuer) && points['D:PAHO']) return 'D:PAHO';
    if (/\bWHO\b|World Health Organization/i.test(issuer) && points['D:WHO']) return 'D:WHO';
    if (/\bESC\b|\bEAS\b|\bEASL\b|\bEU\b|European/i.test(issuer) && points['D:EC']) return 'D:EC';
    if (/\bIDF\b|FINDRISC/i.test(issuer) && points['D:EC']) return 'D:EC';
    if (/\bADA\b|\bAHA\b|\bACC\b|\bUSPSTF\b|\bCDC\b|\bUS\b/i.test(issuer) && points['D:WHO_AMRO']) return 'D:WHO_AMRO';
    return '';
  }

  function buildLineageArcs(items) {
    const arcs = [];
    for (const item of items) {
      if (!item.vec || item.isUnknownArea) continue;
      if (item.lineage_type !== 'borrowed_who_us_eu' && item.lineage_type !== 'adapted_regional') continue;
      const fromId = resolveReferenceNodeId(item);
      if (!fromId || !points[fromId]) continue;
      const fromVec = points[fromId];
      const vertices = Array.from({ length: 37 }, (_, i) => interpolateLineage(fromVec, item.vec, i / 36));
      arcs.push({
        id: 'lineage-arc:' + item.export_id,
        exportId: item.export_id,
        fromId,
        fromTitle: data.nodes[fromId].title,
        lineageType: item.lineage_type,
        condition: item.condition,
        color: (lineageMeta[item.lineage_type] || lineageMeta.unknown).color,
        seed: edgePhaseSeed(item.export_id),
        fromVec,
        toVec: item.vec,
        vertices,
      });
    }
    return arcs;
  }

  function validateLineageItem(item) {
    if (!item || typeof item !== 'object') return false;
    if (item.approval_status !== 'APPROVED_SCOPED') return false;
    if (!allowedLineageTypes.has(item.lineage_type)) return false;
    if (!allowedPrecisions.has(item.coordinate_precision)) return false;
    if (!isSafeHttps(item.source_url)) return false;
    const hasLat = typeof item.latitude === 'number' && Number.isFinite(item.latitude);
    const hasLon = typeof item.longitude === 'number' && Number.isFinite(item.longitude);
    if (item.coordinate_precision === 'list-only') {
      if (hasLat || hasLon) return false;
    } else if (!hasLat || !hasLon) {
      return false;
    }
    return true;
  }

  function buildUnknownEntries(condFilter) {
    const coveredIsos = new Set(
      lineageItems
        .filter((item) => (!condFilter || item.condition === condFilter) && item.lineage_type !== 'unknown')
        .map((item) => item.country_iso)
    );
    const areas = atlasData?.areas || [];
    return areas
      .filter((area) => !coveredIsos.has(area.iso))
      .map((area) => {
        const gNode = data.nodes['m49:' + area.code];
        const hasPos = Array.isArray(gNode?.position);
        return {
          export_id: 'unknown:' + area.code,
          isUnknownArea: true,
          entity_name: area.name,
          country_iso: area.iso,
          area_code: area.code,
          condition: condFilter || '',
          lineage_type: 'unknown',
          coordinate_precision: hasPos ? 'interpolated' : 'list-only',
          longitude: hasPos ? gNode.position[0] : undefined,
          latitude: hasPos ? gNode.position[1] : undefined,
          vec: hasPos ? sphere(gNode.position) : null,
          summary: 'Guideline provenance has not yet been reviewed for this area'
            + (condFilter ? ' and condition (' + (conditionLabels[condFilter] || condFilter) + ')' : '')
            + ' in this snapshot.',
          scope_note: 'Unknown provenance does not imply absence of national guidelines or clinical research.',
          source_url: atlasData?.catalog || 'https://unstats.un.org/unsd/methodology/m49/overview/',
        };
      })
      .sort((a, b) => a.entity_name.localeCompare(b.entity_name));
  }

  function drawLineageMarker(x, y, meta, active) {
    const r = active ? 6.5 : 4.8;
    ctx.save();
    ctx.strokeStyle = meta.color;
    ctx.fillStyle = meta.color;
    ctx.lineWidth = active ? 2.2 : 1.6;
    if (active) {
      ctx.shadowBlur = 12;
      ctx.shadowColor = meta.color;
    }
    if (meta.shape === 'hollow') {
      ctx.globalAlpha = active ? 1 : 0.72;
      ctx.beginPath();
      ctx.arc(x, y, active ? 4.8 : 3.2, 0, 2 * Math.PI);
      ctx.stroke();
    } else if (meta.shape === 'diamond') {
      ctx.beginPath();
      ctx.moveTo(x, y - r - 1.5);
      ctx.lineTo(x + r + 1.5, y);
      ctx.lineTo(x, y + r + 1.5);
      ctx.lineTo(x - r - 1.5, y);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#071320';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, r + 4.5, 0, 2 * Math.PI);
      ctx.strokeStyle = meta.color;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    } else if (meta.shape === 'square') {
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
      ctx.strokeStyle = '#071320';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(x - r, y - r, r * 2, r * 2);
      ctx.setLineDash([3, 2]);
      ctx.beginPath();
      ctx.arc(x, y, r + 5, 0, 2 * Math.PI);
      ctx.strokeStyle = meta.color;
      ctx.lineWidth = 1.15;
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fill();
      ctx.strokeStyle = '#071320';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, r + 4.2, 0, 2 * Math.PI);
      ctx.strokeStyle = meta.color;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }
    ctx.restore();
  }

  function render(now) {
    frame = 0;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const nowMs = typeof now === 'number' ? now : performance.now();
    if (lastFrameMs > 0) {
      const dt = Math.min(.05, Math.max(0, (nowMs - lastFrameMs) / 1000));
      if (!prefersReducedMotion && !document.hidden) {
        if (isPlaying && !flyAnim) {
          view.lon = wrapLon(view.lon + AUTO_ROTATE_DEG_PER_SEC * dt);
        }
        if (isPlaying || flyAnim) {
          animTimeSec += dt;
        }
      }
    }
    if (flyAnim) {
      const elapsed = Math.min(1, Math.max(0, (nowMs - flyAnim.startMs) / flyAnim.durationMs));
      const eased = easeInOutCubic(elapsed);
      const v = slerpUnit(flyAnim.fromVec, flyAnim.toVec, eased);
      const [lon, lat] = vecToLonLat(v);
      view.lon = lon;
      view.lat = Math.max(-87, Math.min(87, lat));
      view.zoom = flyAnim.fromZoom + (flyAnim.toZoom - flyAnim.fromZoom) * eased;
      refreshDrawnEdges(false);
      if (elapsed >= 1) flyAnim = null;
    }
    lastFrameMs = nowMs;
    rafTicks += 1;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== Math.round(width * dpr)) canvas.width = Math.round(width * dpr);
    if (canvas.height !== Math.round(height * dpr)) canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = width / 2;
    const cy = height * .47;
    const radius = Math.min(width * .42, height * .405) * view.zoom;
    const yaw = view.lon * RAD;
    const pitch = view.lat * RAD;
    const sy = Math.sin(yaw), cyaw = Math.cos(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch);
    function project([x, y, z]) {
      const rotatedDepth = sy * x + cyaw * z;
      return [cx + radius * (cyaw * x - sy * z),
        cy - radius * (cp * y - sp * rotatedDepth),
        sp * y + cp * rotatedDepth];
    }

    const background = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(width, height) * .68);
    background.addColorStop(0, '#0f3349');
    background.addColorStop(.58, '#080f20');
    background.addColorStop(1, '#050b16');
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);
    for (let i = 1; i <= 120; i++) {
      const x = ((i * 83) % 997) / 997 * width;
      const y = ((i * 151) % 991) / 991 * height;
      ctx.fillStyle = i % 5 === 0 ? '#628da4' : '#234355';
      ctx.fillRect(x, y, i % 11 === 0 ? 1.6 : 1, 1);
    }

    const globe = ctx.createRadialGradient(cx - radius * .3, cy - radius * .34, 0, cx, cy, radius);
    globe.addColorStop(0, '#123e55');
    globe.addColorStop(.73, '#09253d');
    globe.addColorStop(.92, '#0b273e');
    globe.addColorStop(1, '#0c2235');
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
    ctx.fillStyle = globe;
    ctx.fill();
    ctx.strokeStyle = '#469bb7';
    ctx.lineWidth = 1.35;
    ctx.shadowBlur = 22;
    ctx.shadowColor = '#39b2e8aa';
    ctx.stroke();
    ctx.shadowBlur = 0;

    function polyline(vertices) {
      const visible = [];
      let previousPoint = null;
      ctx.beginPath();
      for (const vertex of vertices) {
        const point = project(vertex);
        if (point[2] > .01) {
          if (previousPoint) ctx.lineTo(point[0], point[1]);
          else ctx.moveTo(point[0], point[1]);
          if (previousPoint) visible.push([previousPoint, point]);
          previousPoint = point;
        } else {
          previousPoint = null;
        }
      }
      ctx.stroke();
      return visible;
    }

    ctx.lineWidth = .7;
    ctx.strokeStyle = '#2973955c';
    for (const line of graticule) polyline(line);
    ctx.strokeStyle = '#75c5df8c';
    ctx.lineWidth = .92;
    for (const ring of coasts) polyline(ring);

    ctx.fillStyle = '#52d1db';
    for (const dot of dots) {
      const [x, y, depth] = project(dot);
      if (depth > .025) {
        ctx.globalAlpha = .21 + depth * .51;
        const size = Math.min(3, view.zoom * 1.64) * (.55 + depth * .45);
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
      }
    }
    ctx.globalAlpha = 1;

    hitLines = [];
    hitNodes = [];
    hitLineage = [];
    const showAllEdgeLayers = activeLayers.size >= allLayerKeys.length
      || Object.keys(layers).every((k) => activeLayers.has(k));
    const visibleNodes = new Set(!focus.value && showAllEdgeLayers ? officeIds : []);
    if (points[focus.value]) visibleNodes.add(focus.value);
    const selectedEdge = matched.find((edge) => edge.id === selected);
    const baseEdges = drawn.filter((edge) => edge.id !== selected);
    if (selectedEdge) {
      if (mappable(selectedEdge)) baseEdges.push(selectedEdge);
      else {
        if (points[selectedEdge.left]) visibleNodes.add(selectedEdge.left);
        if (points[selectedEdge.right]) visibleNodes.add(selectedEdge.right);
      }
    }
    for (const edge of baseEdges) {
      const layer = layers[edge.kind];
      const active = edge.id === selected || edge.id === hovered;
      ctx.globalAlpha = active ? 1 : selected ? .22 : edge.kind === 'coverage' ? .56 : .83;
      ctx.strokeStyle = layer.color;
      ctx.lineWidth = active ? 2.65 : edge.kind === 'coverage' ? 1.18 : 1.55;
      ctx.setLineDash(layer.dash);
      if (active) {
        ctx.shadowBlur = 13;
        ctx.shadowColor = layer.color;
      }
      const samePoint = data.nodes[edge.left].position.join() === data.nodes[edge.right].position.join();
      if (samePoint) {
        const p = project(points[edge.left]);
        if (p[2] > 0) {
          ctx.beginPath();
          ctx.arc(p[0], p[1], 8, 0, 2 * Math.PI);
          ctx.stroke();
          hitLines.push({ id: edge.id, segments: [[p, p]] });
        }
      } else {
        const vertices = paths.get(edge.id);
        const segments = polyline(vertices);
        if (segments.length) hitLines.push({ id: edge.id, segments });
      }
      visibleNodes.add(edge.left);
      visibleNodes.add(edge.right);
      ctx.shadowBlur = 0;
    }
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // Animated directional energy pulses along active arcs (Ingress-style packets)
    function sampleVertex(vertices, t) {
      const clamped = Math.max(0, Math.min(1, t));
      const f = clamped * (vertices.length - 1);
      const i0 = Math.floor(f);
      const i1 = Math.min(vertices.length - 1, i0 + 1);
      const frac = f - i0;
      const a = vertices[i0];
      const b = vertices[i1];
      return [a[0] + (b[0] - a[0]) * frac, a[1] + (b[1] - a[1]) * frac, a[2] + (b[2] - a[2]) * frac];
    }

    function drawPulse(vertices, color, progress, strength) {
      const tailLen = 0.14;
      const steps = 4;
      for (let s = steps; s >= 1; s--) {
        const pt = project(sampleVertex(vertices, progress - tailLen * (s / steps)));
        if (pt[2] <= .02) continue;
        ctx.globalAlpha = strength * (1 - s / (steps + 1)) * 0.45;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 1.8 - s * 0.22, 0, 2 * Math.PI);
        ctx.fill();
      }
      const head = project(sampleVertex(vertices, progress));
      if (head[2] <= .02) return;
      ctx.globalAlpha = strength * 0.34;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(head[0], head[1], 4.8, 0, 2 * Math.PI);
      ctx.fill();
      ctx.globalAlpha = strength * 0.96;
      ctx.fillStyle = '#f2fdff';
      ctx.beginPath();
      ctx.arc(head[0], head[1], 1.95, 0, 2 * Math.PI);
      ctx.fill();
    }

    const activePulseTime = prefersReducedMotion ? 0.35 : animTimeSec;
    for (const edge of baseEdges) {
      if (data.nodes[edge.left].position.join() === data.nodes[edge.right].position.join()) continue;
      const active = edge.id === selected || edge.id === hovered;
      if (selected && !active) continue;
      const layer = layers[edge.kind];
      const seed = edgeSeeds.get(edge.id) || 0;
      const speed = active ? 0.38 : edge.kind === 'coverage' ? 0.16 : 0.22;
      const progress = (activePulseTime * speed + seed) % 1;
      drawPulse(paths.get(edge.id), layer.color, progress, active ? 1 : 0.72);
    }
    ctx.globalAlpha = 1;

    // Curved guideline-lineage arcs from reference centers to adopting countries
    const showLineageLayer = activeLayers.has('lineage');
    const visibleLineageIds = showLineageLayer
      ? new Set(lineageMatched.map((item) => item.export_id))
      : new Set();
    if (showLineageLayer) {
      for (const arc of lineageArcs) {
        if (!visibleLineageIds.has(arc.exportId)) continue;
        const isSelected = selectedLineageId === arc.exportId;
        ctx.save();
        ctx.setLineDash(arc.lineageType === 'borrowed_who_us_eu' ? [7, 4] : [4, 4]);
        ctx.strokeStyle = arc.color;
        ctx.lineWidth = isSelected ? 2.6 : 1.7;
        ctx.globalAlpha = isSelected ? 0.98 : selectedLineageId ? 0.3 : 0.78;
        polyline(arc.vertices);
        ctx.setLineDash([]);
        const progress = (activePulseTime * (isSelected ? 0.34 : 0.24) + arc.seed) % 1;
        drawPulse(arc.vertices, arc.color, progress, isSelected ? 1 : 0.85);
        const originPt = project(arc.fromVec);
        if (originPt[2] > .025 && originPt[0] >= 0 && originPt[0] <= width && originPt[1] >= 0 && originPt[1] <= height) {
          ctx.globalAlpha = isSelected ? 0.92 : 0.65;
          ctx.strokeStyle = arc.color;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.arc(originPt[0], originPt[1], 7.5, 0, 2 * Math.PI);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    const labels = [];
    for (const id of visibleNodes) {
      const [x, y, depth] = project(points[id]);
      if (depth <= .025 || x < 0 || x > width || y < 0 || y > height) continue;
      const hub = Boolean(data.nodes[id].precision);
      hitNodes.push({ id, x, y, hub, radius: hub ? 10 : 7.5 });
      const active = focus.value === id || selectedEdge?.left === id || selectedEdge?.right === id;
      const isHovered = hoveredNode === id;
      if (active || hub || isHovered) {
        const pulsePhase = prefersReducedMotion ? 0.35 : ((animTimeSec * 0.55 + (edgePhaseSeed(id))) % 1);
        const beaconR = (active ? 7.5 : 5.5) + pulsePhase * (active ? 11 : 7.5);
        ctx.globalAlpha = (1 - pulsePhase) * (active ? 0.62 : isHovered ? 0.55 : 0.34);
        ctx.strokeStyle = active || isHovered ? '#f7d891' : '#59e9f4';
        ctx.lineWidth = active || isHovered ? 1.5 : 1.05;
        ctx.beginPath();
        ctx.arc(x, y, beaconR, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.beginPath();
      ctx.arc(x, y, active ? 4.8 : isHovered ? 4 : hub ? 3.25 : 2.3, 0, 2 * Math.PI);
      ctx.fillStyle = active ? '#fff4d0' : isHovered ? '#ffeaa7' : hub ? '#9bf5ff' : '#bde5ee';
      ctx.fill();
      if (active || hub || isHovered) {
        ctx.beginPath();
        ctx.arc(x, y, active ? 8 : isHovered ? 7.2 : 6.5, 0, 2 * Math.PI);
        ctx.strokeStyle = active || isHovered ? '#f7d891' : '#70c7df';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      if (active || isHovered) labels.push({ id, x, y });
    }

    // Draw guideline provenance overlay markers
    const markersToDraw = showLineageLayer ? lineageMatched.filter((item) => item.vec) : [];
    const seenCoordCounts = new Map();
    for (const item of markersToDraw) {
      const coordKey = item.longitude + ',' + item.latitude;
      const offsetIdx = seenCoordCounts.get(coordKey) || 0;
      seenCoordCounts.set(coordKey, offsetIdx + 1);
      const [bx, by, depth] = project(item.vec);
      if (depth <= .025 || bx < 0 || bx > width || by < 0 || by > height) continue;
      const x = bx + (offsetIdx ? offsetIdx * 9 : 0);
      const y = by - (offsetIdx ? offsetIdx * 7 : 0);
      const meta = lineageMeta[item.lineage_type] || lineageMeta.unknown;
      const isSelected = selectedLineageId === item.export_id;
      drawLineageMarker(x, y, meta, isSelected);
      hitLineage.push({ id: item.export_id, x, y, radius: item.isUnknownArea ? 7 : 10 });
    }

    labels.sort((a, b) => Number(b.id === focus.value) - Number(a.id === focus.value));
    const placed = [];
    ctx.font = '600 12px system-ui, sans-serif';
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#05111d';
    ctx.fillStyle = '#f4faff';
    for (const { id, x, y } of labels) {
      const title = data.nodes[id].title;
      const textWidth = Math.min(ctx.measureText(title).width, width - 24);
      const left = Math.max(6, Math.min(x + 10, width - textWidth - 6));
      const baseline = [y - 9, y + 21].find((bottom) => bottom >= 15 && bottom <= height - 55 &&
        placed.every((label) => Math.abs(bottom - label.bottom) >= 16 ||
          left + textWidth < label.left || left > label.right));
      if (baseline === undefined) continue;
      placed.push({ bottom: baseline, left, right: left + textWidth });
      ctx.strokeText(title, left, baseline, textWidth);
      ctx.fillText(title, left, baseline, textWidth);
    }
    if (placed.length >= 0) {
      // Continue animation loop when playing or during an active fly-to transition
      if ((isPlaying || flyAnim) && !prefersReducedMotion && !document.hidden) {
        schedule();
      } else {
        lastFrameMs = 0;
      }
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function updatePlayToggle() {
    if (!playToggle) return;
    playToggle.setAttribute('aria-pressed', String(isPlaying));
    playToggle.textContent = isPlaying ? 'Pause' : 'Play';
    playToggle.setAttribute('aria-label', isPlaying ? 'Pause globe rotation' : 'Play globe rotation');
  }

  function setPlaying(next) {
    const allowed = Boolean(next) && !prefersReducedMotion;
    if (isPlaying === allowed && playToggle?.getAttribute('aria-pressed') === String(allowed)) return;
    isPlaying = allowed;
    updatePlayToggle();
    if (isPlaying && !document.hidden) {
      lastFrameMs = performance.now();
      schedule();
    } else if (!flyAnim) {
      lastFrameMs = 0;
    }
  }

  function cancelFly() {
    flyAnim = null;
  }

  function flyTo(targetLon, targetLat, targetZoom = view.zoom) {
    const clampedLat = Math.max(-87, Math.min(87, targetLat));
    const wrappedLon = wrapLon(targetLon);
    const clampedZoom = Math.max(.65, Math.min(32, targetZoom));
    if (prefersReducedMotion || document.hidden) {
      cancelFly();
      view.lon = wrappedLon;
      view.lat = clampedLat;
      view.zoom = clampedZoom;
      schedule();
      return;
    }
    const fromVec = sphere([view.lon, view.lat]);
    const toVec = sphere([wrappedLon, clampedLat]);
    const cos = Math.max(-1, Math.min(1, fromVec[0] * toVec[0] + fromVec[1] * toVec[1] + fromVec[2] * toVec[2]));
    const angle = Math.acos(cos);
    if (angle < .002 && Math.abs(view.zoom - clampedZoom) < .01) {
      view.lon = wrappedLon;
      view.lat = clampedLat;
      view.zoom = clampedZoom;
      schedule();
      return;
    }
    flyAnim = {
      fromVec,
      toVec,
      fromZoom: view.zoom,
      toZoom: clampedZoom,
      startMs: performance.now(),
      durationMs: Math.round(520 + Math.min(1, angle / Math.PI) * 630),
    };
    schedule();
  }

  function center(id) {
    if (data.nodes[id]?.position) {
      const [lon, lat] = data.nodes[id].position;
      flyTo(lon, lat, view.zoom);
    }
  }

  function orientToEdge(edge) {
    const a = points[edge.left], b = points[edge.right];
    if (!a || !b) {
      center(a ? edge.left : edge.right);
      return;
    }
    const nextZoom = Math.min(view.zoom, 1.6);
    const middle = a.map((x, i) => x + b[i]);
    if (Math.hypot(...middle) < .01) {
      const [lon, lat] = data.nodes[edge.left].position;
      flyTo(lon, lat, nextZoom);
    } else {
      const [lon, lat] = vecToLonLat(middle);
      flyTo(lon, lat, nextZoom);
    }
  }

  const precisionLabels = {
    site: 'Geocoded site marker', street: 'Interpolated street address marker',
    district: 'Approximate district marker', city: 'Approximate city marker',
  };

  function showEndpoint() {
    endpointDetail.replaceChildren();
    endpointDetail.hidden = !focus.value;
    if (!focus.value) return;
    const node = data.nodes[focus.value];
    if (!node) return;
    const headRow = el('div', '', 'endpoint-detail-head');
    headRow.append(el('h3', node.title));
    const clearBtn = el('button', 'Clear focus', 'endpoint-clear-btn');
    clearBtn.type = 'button';
    clearBtn.addEventListener('click', () => {
      focus.value = '';
      updateFilters();
    });
    headRow.append(clearBtn);
    endpointDetail.append(headRow);
    const badgeRow = el('p', '', 'badge-row');
    badgeRow.append(precisionBadge(node.precision || (node.position ? 'interpolated' : 'list-only')));
    endpointDetail.append(badgeRow, el('p', node.location, 'detail-locations'));
    if (node.address) endpointDetail.append(el('p', node.address));
    if (node.precision) {
      const links = el('p', precisionLabels[node.precision] + ' · ');
      links.append(source(node.locationSource, 'Office source'));
      if (node.coordinateSource) links.append(' · ', source(node.coordinateSource, 'Coordinate source'));
      endpointDetail.append(links);
    }
  }

  function selectEndpoint(id, options = {}) {
    if (!Object.hasOwn(data.nodes, id)) return;
    focus.value = id;
    const targetZoom = Math.min(view.zoom, 1.6);
    if (options.immediate && data.nodes[id]?.position) {
      cancelFly();
      const [lon, lat] = data.nodes[id].position;
      view.lon = wrapLon(lon);
      view.lat = Math.max(-87, Math.min(87, lat));
      view.zoom = targetZoom;
    } else {
      view.zoom = targetZoom;
      center(id);
    }
    updateFilters({ skipSync: options.skipSync });
    if (!options.silentFocus) focus.focus({ preventScroll: true });
  }

  function showEdge(edge, moveGlobe) {
    selected = edge.id;
    const left = data.nodes[edge.left];
    const right = data.nodes[edge.right];
    const name = el('p');
    name.append(el('strong', left.title + ' → ' + right.title));
    const location = el('p', left.location + ' → ' + right.location, 'detail-locations');
    const precisionRow = el('p', '', 'badge-row');
    precisionRow.append(
      el('span', 'Endpoints: ', 'detail-locations'),
      precisionBadge(left.precision || (left.position ? 'interpolated' : 'list-only')),
      el('span', ' → ', 'detail-locations'),
      precisionBadge(right.precision || (right.position ? 'interpolated' : 'list-only')),
    );
    const label = el('p', edge.label + (edge.effective ? ' · Effective ' + edge.effective : '') +
      (edge.observed ? ' · Recorded ' + edge.observed : ''));
    const locationSources = [left.locationSource, right.locationSource].filter(Boolean);
    const links = el('p');
    links.append(source(edge.source, 'Open relationship source'));
    for (const url of new Set(locationSources)) {
      links.append(' · ', source(url, 'Placement source'));
    }
    detail.replaceChildren(name, precisionRow, label, location, links);
    if (edge.scope) detail.append(el('p', edge.scope, 'detail-locations'));
    if (!mappable(edge)) {
      detail.append(el('p', 'List only. A map position is unavailable for one or both endpoints.', 'detail-locations'));
    }
    const actions = el('div', '', 'endpoint-actions');
    for (const id of [edge.left, edge.right].filter((key) => key !== focus.value)) {
      const button = el('button', 'Explore ' + data.nodes[id].title);
      button.type = 'button';
      button.addEventListener('click', () => selectEndpoint(id));
      actions.append(button);
    }
    detail.append(actions);
    if (edge.kind === 'research') {
      detail.append(el('p', 'This line tracks attribution to a shared source. The research findings remain unappraised.', 'detail-locations'));
    }
    for (const button of indexList.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset.edge === selected));
    }
    if (moveGlobe) orientToEdge(edge);
    schedule();
  }

  function showLineageDetail(item, moveGlobe) {
    selectedLineageId = item.export_id;
    const heading = el('p');
    heading.append(el('strong', item.entity_name));
    const badges = el('p', '', 'badge-row');
    badges.append(lineageBadge(item.lineage_type), precisionBadge(item.coordinate_precision));
    const metaParts = [item.country_iso];
    if (item.condition) metaParts.push(conditionLabels[item.condition] || item.condition);
    if (item.guideline_year) metaParts.push(String(item.guideline_year));
    const metaLine = el('p', metaParts.join(' · '), 'detail-locations');
    const children = [heading, badges, metaLine];
    if (item.borrowed_from_issuer) {
      children.push(el('p', 'Reference / adapted from: ' + item.borrowed_from_issuer, 'detail-locations'));
    }
    if (item.journal_name) {
      children.push(el('p', 'Journal: ' + item.journal_name, 'detail-locations'));
    }
    children.push(el('p', item.summary));
    if (item.scope_note) children.push(el('p', item.scope_note, 'detail-locations'));
    const links = el('p');
    links.append(source(item.source_url, item.isUnknownArea ? 'Open UNSD M49 source' : 'Open guideline source'));
    if (!item.isUnknownArea) {
      const bridgeLink = el('a', 'Compare vs. US in Guideline Bridge');
      bridgeLink.href = '../bridge/';
      links.append(' · ', bridgeLink);
    }
    children.push(links);
    lineageDetail.replaceChildren(...children);
    for (const button of lineageList.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset.lineageId === selectedLineageId));
    }
    if (moveGlobe && item.vec) {
      flyTo(item.longitude, item.latitude, Math.min(view.zoom, 1.8));
      return;
    }
    schedule();
  }

  function renderLineageList() {
    lineageList.replaceChildren();
    const slice = lineageMatched.slice(lineagePage * LINEAGE_PAGE_SIZE, (lineagePage + 1) * LINEAGE_PAGE_SIZE);
    for (const item of slice) {
      const li = el('li', '', 'lineage-item ' + item.lineage_type);
      const btn = el('button');
      btn.type = 'button';
      btn.dataset.lineageId = item.export_id;
      btn.setAttribute('aria-pressed', String(item.export_id === selectedLineageId));
      btn.append(el('span', item.entity_name));
      const subParts = [item.country_iso];
      if (item.condition) subParts.push(conditionLabels[item.condition] || item.condition);
      subParts.push((lineageMeta[item.lineage_type] || lineageMeta.unknown).label);
      subParts.push(item.coordinate_precision);
      btn.append(el('small', subParts.join(' · ')));
      btn.addEventListener('click', () => showLineageDetail(item, true));
      li.append(btn);
      lineageList.append(li);
    }
    if (!slice.length) {
      lineageList.append(el('li', lineageFailed
        ? 'Guideline provenance data could not be loaded.'
        : 'No provenance records match this filter.'));
    }
    lineagePrev.disabled = lineagePage === 0;
    lineageNext.disabled = (lineagePage + 1) * LINEAGE_PAGE_SIZE >= lineageMatched.length;
  }

  function updateLineageView(options = {}) {
    for (const btn of lineageButtons) {
      btn.setAttribute('aria-pressed', String(btn.dataset.lineage === activeLineage));
    }
    if (!options.skipSync) syncUrlState();
    if (!lineageLoaded) {
      lineageMatched = [];
      renderLineageList();
      schedule();
      return;
    }
    const cond = lineageCondition.value;
    selectedLineageId = '';
    lineagePage = 0;

    if (activeLineage === 'unknown') {
      lineageMatched = buildUnknownEntries(cond);
      lineageStatus.textContent = lineageMatched.length + ' unknown M49 areas'
        + (cond ? ' for ' + (conditionLabels[cond] || cond) : ' (no reviewed provenance record in this snapshot)');
    } else {
      lineageMatched = lineageItems.filter((item) => (
        (!cond || item.condition === cond)
        && (activeLineage === 'all' || item.lineage_type === activeLineage)
      ));
      const mappableCount = lineageMatched.filter((item) => item.vec).length;
      const listOnlyCount = lineageMatched.length - mappableCount;
      const condText = cond ? ' for ' + (conditionLabels[cond] || cond) : ' across 7 conditions';
      const typeText = activeLineage === 'all' ? '' : ' · ' + lineageMeta[activeLineage].label;
      const unknownCount = buildUnknownEntries(cond).length;
      lineageStatus.textContent = lineageMatched.length + ' reviewed provenance records'
        + condText + typeText
        + ' (' + mappableCount + ' mapped, ' + listOnlyCount + ' list-only; '
        + unknownCount + ' M49 areas unknown)';
    }

    lineageDetail.replaceChildren(
      el('p', 'Select a provenance record or marker to inspect its lineage, coordinate precision, and source.')
    );
    renderLineageList();
    schedule();
  }

  function renderList() {
    indexList.replaceChildren();
    const slice = matched.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
    for (const edge of slice) {
      const item = el('li', '', edge.kind);
      const name = data.nodes[edge.left].title + ' → ' + data.nodes[edge.right].title;
      const button = el('button', name);
      button.type = 'button';
      button.dataset.edge = edge.id;
      button.setAttribute('aria-pressed', String(edge.id === selected));
      button.append(el('small', edge.label + (mappable(edge) ? '' : ' · List only')));
      button.addEventListener('click', () => showEdge(edge, true));
      item.append(button);
      indexList.append(item);
    }
    if (!slice.length) indexList.append(el('li', 'No mapped connections match these filters.'));
    indexList.scrollTop = 0;
    previous.disabled = page === 0;
    next.disabled = (page + 1) * PAGE_SIZE >= matched.length;
  }

  function zoomEdgeCap(baseCap, zoomLevel) {
    if (zoomLevel >= 4.5) return Infinity;
    if (zoomLevel <= 1.15) return baseCap;
    return Math.round(baseCap * Math.pow(zoomLevel / 1.1, 1.85));
  }

  function declutterZoomBucket(zoomLevel) {
    if (zoomLevel <= 1.15) return 0;
    if (zoomLevel >= 4.5) return 100;
    return Math.round(zoomLevel * 4);
  }

  function edgeDepthScore(edge) {
    const yaw = view.lon * RAD;
    const pitch = view.lat * RAD;
    const sy = Math.sin(yaw), cyaw = Math.cos(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch);
    const depthOf = (v) => {
      const rotatedDepth = sy * v[0] + cyaw * v[2];
      return sp * v[1] + cp * rotatedDepth;
    };
    const dl = points[edge.left] ? depthOf(points[edge.left]) : -1;
    const dr = points[edge.right] ? depthOf(points[edge.right]) : -1;
    return Math.max(dl, dr);
  }

  function edgePriority(edge) {
    const kindWeight = edge.kind === 'authority' ? 3 : edge.kind === 'office' ? 2 : edge.kind === 'organization' ? 2 : 1;
    const leftSite = data.nodes[edge.left]?.precision === 'site' || data.nodes[edge.left]?.precision === 'street' ? 1 : 0;
    const rightSite = data.nodes[edge.right]?.precision === 'site' || data.nodes[edge.right]?.precision === 'street' ? 1 : 0;
    return kindWeight + leftSite + rightSite;
  }

  function computeDrawnEdges(mapped) {
    const useFrontFilter = view.zoom > 1.15 && !focus.value;
    return Object.entries(layers).flatMap(([kind, layer]) => {
      const group = mapped.filter((edge) => edge.kind === kind);
      const cap = zoomEdgeCap(layer.cap, view.zoom);
      if (focus.value || group.length <= cap) return group;
      if (!useFrontFilter) {
        return Array.from({ length: cap }, (_, i) => group[Math.floor(i * group.length / cap)]);
      }
      const inView = [];
      const behind = [];
      for (const edge of group) {
        const score = edgeDepthScore(edge);
        if (score > .02) inView.push({ edge, score, prio: edgePriority(edge) });
        else behind.push(edge);
      }
      inView.sort((a, b) => (b.prio - a.prio) || (b.score - a.score));
      const picked = inView.slice(0, cap).map((entry) => entry.edge);
      if (picked.length < cap && behind.length) {
        const remaining = cap - picked.length;
        for (let i = 0; i < Math.min(remaining, behind.length); i++) {
          picked.push(behind[Math.floor(i * behind.length / remaining)]);
        }
      }
      return picked;
    });
  }

  function updateGlobeCount() {
    get('globe-count').textContent = mappableCount + ' mappable · ' +
      (matched.length - mappableCount) + ' list only' +
      (mappableCount > drawn.length
        ? ' · ' + drawn.length + ' shown at ' + view.zoom.toFixed(1) + '× zoom'
        : '');
  }

  function refreshDrawnEdges(force = false) {
    const bucket = declutterZoomBucket(view.zoom);
    if (!force && bucket === lastDeclutterZoomBucket) return;
    lastDeclutterZoomBucket = bucket;
    const mapped = matched.filter(mappable);
    mappableCount = mapped.length;
    drawn = computeDrawnEdges(mapped);
    updateGlobeCount();
  }

  function updateLayerChips() {
    for (const [key, btn] of layerChipButtons) {
      btn.setAttribute('aria-pressed', String(activeLayers.has(key)));
    }
    if (layersAllBtn) {
      const allActive = allLayerKeys.every((key) => activeLayers.has(key));
      layersAllBtn.disabled = allActive;
      layersAllBtn.setAttribute('aria-pressed', String(allActive));
    }
  }

  function toggleLayer(key) {
    if (!allLayerKeys.includes(key)) return;
    if (activeLayers.has(key)) activeLayers.delete(key);
    else activeLayers.add(key);
    updateLayerChips();
    updateFilters();
  }

  function readUrlState() {
    const params = new URLSearchParams(location.search);
    const result = {};
    const rawFocus = params.get('focus');
    if (rawFocus && Object.hasOwn(data.nodes, rawFocus)) result.focus = rawFocus;
    const rawLayers = params.get('layers');
    if (rawLayers !== null) {
      const parsed = rawLayers.split(',').map((s) => s.trim()).filter((k) => allLayerKeys.includes(k));
      if (parsed.length) result.layers = new Set(parsed);
    }
    const rawLineage = params.get('lineage');
    if (rawLineage && (rawLineage === 'all' || allowedLineageTypes.has(rawLineage))) {
      result.lineage = rawLineage;
    }
    const rawCond = params.get('condition');
    if (rawCond && Object.hasOwn(conditionLabels, rawCond)) {
      result.condition = rawCond;
    }
    return result;
  }

  function syncUrlState() {
    if (!isHttpOrigin) return;
    try {
      const params = new URLSearchParams(location.search);
      if (focus.value) params.set('focus', focus.value);
      else params.delete('focus');
      const allActive = allLayerKeys.every((k) => activeLayers.has(k));
      if (allActive) params.delete('layers');
      else params.set('layers', [...activeLayers].join(','));
      if (activeLineage && activeLineage !== 'all') params.set('lineage', activeLineage);
      else params.delete('lineage');
      if (lineageCondition.value) params.set('condition', lineageCondition.value);
      else params.delete('condition');
      const qs = params.toString();
      const nextUrl = location.pathname + (qs ? '?' + qs : '') + location.hash;
      if (nextUrl !== location.pathname + location.search + location.hash) {
        history.replaceState(null, '', nextUrl);
      }
    } catch {
      // Ignore History API restrictions (e.g. file:// origins)
    }
  }

  function applyUrlState(state) {
    if (state.layers) {
      activeLayers.clear();
      for (const k of state.layers) activeLayers.add(k);
    } else {
      activeLayers.clear();
      for (const k of allLayerKeys) activeLayers.add(k);
    }
    updateLayerChips();
    activeLineage = state.lineage || 'all';
    lineageCondition.value = state.condition || '';
    if (state.focus && Object.hasOwn(data.nodes, state.focus)) {
      selectEndpoint(state.focus, { immediate: true, skipSync: true, silentFocus: true });
    } else {
      focus.value = '';
      updateFilters({ skipSync: true });
    }
    updateLineageView({ skipSync: true });
  }

  function updateFilters(options = {}) {
    selected = '';
    hovered = '';
    page = 0;
    matched = data.edges.filter((edge) => activeLayers.has(edge.kind) &&
      (!focus.value || edge.left === focus.value || edge.right === focus.value));
    if (focus.value) {
      const rank = (edge) => edge.kind === 'organization' && edge.left === focus.value ? 0
        : ['organization', 'office', 'authority'].includes(edge.kind) ? 1 : 2;
      matched.sort((a, b) => rank(a) - rank(b));
    } else {
      matched.sort((a, b) => Number(Boolean(mappable(b))) - Number(Boolean(mappable(a))));
    }
    refreshDrawnEdges(true);
    showEndpoint();
    detail.replaceChildren(el('p', 'Select a connection to see its source.'));
    renderList();
    if (!options.skipSync) syncUrlState();
    schedule();
  }

  function canvasCoords(event) {
    const rect = canvas.getBoundingClientRect();
    return [event.clientX - rect.left, event.clientY - rect.top];
  }

  function nearest(x, y) {
    let best = 64;
    let id = '';
    for (const line of hitLines) {
      for (const [a, b] of line.segments) {
        const dx = b[0] - a[0], dy = b[1] - a[1];
        const span = dx * dx + dy * dy;
        const t = span ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / span)) : 0;
        const distance = (x - a[0] - t * dx) ** 2 + (y - a[1] - t * dy) ** 2;
        if (distance < best) {
          best = distance;
          id = line.id;
        }
      }
    }
    return id;
  }

  function nearbyNode(x, y) {
    let best = null;
    let bestScore = Infinity;
    for (const node of hitNodes) {
      const dist = Math.hypot(node.x - x, node.y - y);
      if (dist <= node.radius) {
        const score = node.hub ? dist - 2 : dist;
        if (score < bestScore) {
          bestScore = score;
          best = node;
        }
      }
    }
    return best;
  }

  function nearbyLineage(x, y) {
    return hitLineage.find((marker) => Math.hypot(marker.x - x, marker.y - y) < marker.radius);
  }

  function zoom(scale) {
    cancelFly();
    view.zoom = Math.max(.65, Math.min(32, view.zoom * scale));
    refreshDrawnEdges(false);
    schedule();
  }

  function reset() {
    flyTo(initial.lon, initial.lat, initial.zoom);
  }

  for (const [key, layer] of Object.entries(layers)) {
    const chip = el('span', '', 'legend-item ' + key);
    const swatch = el('span', '', 'legend-swatch');
    swatch.setAttribute('aria-hidden', 'true');
    chip.append(swatch, layer.name);
    get('globe-legend').append(chip);
  }

  if (layerGroup) {
    for (const key of allLayerKeys) {
      const meta = layerChipMeta[key];
      const btn = el('button', '', 'layer-chip ' + key);
      btn.type = 'button';
      btn.dataset.layer = key;
      btn.setAttribute('aria-pressed', 'true');
      const swatch = el('span', '', 'legend-swatch');
      swatch.setAttribute('aria-hidden', 'true');
      btn.append(swatch, el('span', meta.name, 'layer-chip-label'));
      btn.addEventListener('click', () => toggleLayer(key));
      layerGroup.append(btn);
      layerChipButtons.set(key, btn);
    }
  }
  if (layersAllBtn) {
    layersAllBtn.addEventListener('click', () => {
      activeLayers.clear();
      for (const k of allLayerKeys) activeLayers.add(k);
      updateLayerChips();
      updateFilters();
    });
  }

  const options = Object.entries(data.nodes).sort((a, b) => a[1].title.localeCompare(b[1].title));
  for (const [key, node] of options) focus.add(new Option(node.title, key));
  focus.addEventListener('change', () => {
    if (focus.value) {
      view.zoom = Math.min(view.zoom, 1.6);
      center(focus.value);
    }
    updateFilters();
  });
  window.addEventListener('popstate', () => {
    applyUrlState(readUrlState());
  });
  previous.addEventListener('click', () => { page -= 1; renderList(); if (previous.disabled) next.focus(); });
  next.addEventListener('click', () => { page += 1; renderList(); if (next.disabled) previous.focus(); });
  lineagePrev.addEventListener('click', () => {
    lineagePage -= 1;
    renderLineageList();
    if (lineagePrev.disabled) lineageNext.focus();
  });
  lineageNext.addEventListener('click', () => {
    lineagePage += 1;
    renderLineageList();
    if (lineageNext.disabled) lineagePrev.focus();
  });
  for (const btn of lineageButtons) {
    btn.addEventListener('click', () => {
      activeLineage = btn.dataset.lineage || 'all';
      updateLineageView();
    });
  }
  lineageCondition.addEventListener('change', updateLineageView);
  get('globe-zoom-in').addEventListener('click', () => zoom(1.23));
  get('globe-zoom-out').addEventListener('click', () => zoom(1 / 1.23));
  get('globe-reset').addEventListener('click', reset);
  if (playToggle) {
    updatePlayToggle();
    playToggle.addEventListener('click', () => {
      if (prefersReducedMotion) {
        setPlaying(false);
        return;
      }
      setPlaying(!isPlaying);
    });
  }
  if (motionQuery?.addEventListener) {
    motionQuery.addEventListener('change', (event) => {
      prefersReducedMotion = Boolean(event.matches);
      if (prefersReducedMotion) {
        cancelFly();
        setPlaying(false);
      } else {
        updatePlayToggle();
      }
    });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      lastFrameMs = 0;
    } else if (isPlaying && !prefersReducedMotion) {
      lastFrameMs = performance.now();
      schedule();
    }
  });
  canvas.addEventListener('focus', () => {
    if (isPlaying) setPlaying(false);
  });
  canvas.addEventListener('keydown', (event) => {
    if (['+', '='].includes(event.key)) { cancelFly(); setPlaying(false); zoom(1.23); }
    else if (event.key === '-') { cancelFly(); setPlaying(false); zoom(1 / 1.23); }
    else if (event.key === 'ArrowLeft') { cancelFly(); setPlaying(false); view.lon = wrapLon(view.lon - 10); }
    else if (event.key === 'ArrowRight') { cancelFly(); setPlaying(false); view.lon = wrapLon(view.lon + 10); }
    else if (event.key === 'ArrowUp') { cancelFly(); setPlaying(false); view.lat = Math.min(87, view.lat + 10); }
    else if (event.key === 'ArrowDown') { cancelFly(); setPlaying(false); view.lat = Math.max(-87, view.lat - 10); }
    else if (event.key === 'Home') reset();
    else return;
    event.preventDefault();
    schedule();
  });
  canvas.addEventListener('wheel', (event) => {
    if (document.activeElement !== canvas) return;
    event.preventDefault();
    setPlaying(false);
    zoom(Math.exp(-event.deltaY * .0012));
  }, { passive: false });
  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    cancelFly();
    if (!pointers.size) dragged = false;
    pointers.set(event.pointerId, [event.clientX, event.clientY, event.clientX, event.clientY]);
    try {
      canvas.setPointerCapture(event.pointerId);
    } catch {
      // Ignore synthetic pointer events without an active OS pointer ID
    }
    canvas.focus({ preventScroll: true });
  });
  canvas.addEventListener('pointermove', (event) => {
    const point = pointers.get(event.pointerId);
    if (!point) {
      const [lx, ly] = canvasCoords(event);
      const lineageHit = activeLayers.has('lineage') ? nearbyLineage(lx, ly) : null;
      const nodeHit = nearbyNode(lx, ly);
      const id = nearest(lx, ly);
      const hasHit = Boolean(lineageHit || nodeHit || id);
      canvas.style.cursor = hasHit ? 'pointer' : 'grab';
      const nextHoverNode = nodeHit ? nodeHit.id : '';
      if (hovered !== id || hoveredNode !== nextHoverNode) {
        hovered = id;
        hoveredNode = nextHoverNode;
        schedule();
      }
      return;
    }
    const x = event.clientX, y = event.clientY;
    if (pointers.size >= 2) {
      setPlaying(false);
      const other = [...pointers].find(([id]) => id !== event.pointerId)[1];
      const before = Math.hypot(point[0] - other[0], point[1] - other[1]);
      const after = Math.hypot(x - other[0], y - other[1]);
      if (before > 5 && after > 5) zoom(after / before);
      dragged = true;
    } else {
      if (Math.hypot(x - point[2], y - point[3]) > 5) {
        dragged = true;
        setPlaying(false);
      }
      if (dragged) {
        view.lon = wrapLon(view.lon - (x - point[0]) * .43 / view.zoom);
        view.lat = Math.max(-87, Math.min(87, view.lat + (y - point[1]) * .43 / view.zoom));
      }
    }
    point[0] = x;
    point[1] = y;
    schedule();
  });
  canvas.addEventListener('pointerup', (event) => {
    const held = pointers.delete(event.pointerId);
    if (held && !dragged && !pointers.size) {
      const [lx, ly] = canvasCoords(event);
      const lineageHit = activeLayers.has('lineage') ? nearbyLineage(lx, ly) : null;
      if (lineageHit) {
        const item = lineageMatched.find((entry) => entry.export_id === lineageHit.id);
        if (item) {
          showLineageDetail(item, true);
          return;
        }
      }
      const nodeHit = nearbyNode(lx, ly);
      if (nodeHit) {
        selectEndpoint(nodeHit.id);
        return;
      }
      const id = nearest(lx, ly);
      const edge = matched.find((item) => item.id === id);
      if (edge) showEdge(edge, false);
    }
  });
  canvas.addEventListener('pointercancel', (event) => pointers.delete(event.pointerId));
  canvas.addEventListener('lostpointercapture', (event) => pointers.delete(event.pointerId));
  canvas.addEventListener('pointerleave', () => {
    hovered = '';
    hoveredNode = '';
    canvas.style.cursor = '';
    schedule();
  });
  globalThis.AtlasGlobeState = () => ({
    lon: view.lon,
    lat: view.lat,
    zoom: view.zoom,
    playing: isPlaying,
    reducedMotion: prefersReducedMotion,
    transitioning: Boolean(flyAnim),
    lineageArcCount: lineageArcs.length,
    activeLayers: [...activeLayers],
    activeLineage,
    lineageCondition: lineageCondition.value,
    focus: focus.value,
    drawnEdgeCount: drawn.length,
    matchedEdgeCount: matched.length,
    mappableEdgeCount: mappableCount,
    selectedEdge: selected,
    nodeHitCount: hitNodes.length,
    rafTicks,
  });

  new ResizeObserver(schedule).observe(canvas);
  applyUrlState(readUrlState());

  if (isHttpOrigin) {
    fetch('../data/atlas-lineage.json', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then((payload) => {
        if (!payload || payload.approval_status !== 'APPROVED_SCOPED' || !Array.isArray(payload.items)) {
          throw new Error('Invalid or unapproved lineage bundle');
        }
        lineageItems = payload.items.filter(validateLineageItem).map((item) => {
          const area = areasByIso.get(item.country_iso);
          const hasPos = typeof item.latitude === 'number' && typeof item.longitude === 'number';
          return {
            ...item,
            area_code: area ? area.code : '',
            vec: hasPos ? sphere([item.longitude, item.latitude]) : null,
          };
        });
        lineageArcs = buildLineageArcs(lineageItems);
        lineageLoaded = true;
        updateLineageView({ skipSync: true });
      })
      .catch(() => {
        lineageFailed = true;
        lineageStatus.textContent = 'Guideline provenance overlay unavailable; institutional globe remains active.';
        renderLineageList();
      });
  } else {
    lineageStatus.textContent = 'Open over HTTP(S) to load the optional guideline provenance overlay.';
    renderLineageList();
  }
})();
