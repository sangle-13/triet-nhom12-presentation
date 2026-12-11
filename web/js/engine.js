/* ==========================================================================
   Spatial Mind-Map Presentation Engine — Nhóm 12
   - Full-bleed 16:9 Compact Overview (~1780x900 native) -> HUGE Focused Slides
   - Dynamic Spatial Breathing: spread 0 (compact overview) <-> 1 (spacious focus)
   - Calm Tree-Edge Camera Flight: Smoothly reverses along parent Bézier curve
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { NODES, STEPS } = window.MINDMAP_DATA;

  // DOM References
  const bgCanvas = document.getElementById('bg-canvas');
  const viewport = document.getElementById('viewport');
  const world = document.getElementById('world');
  const edgesLayer = document.getElementById('edges-layer');
  const nodesLayer = document.getElementById('nodes-layer');

  const stepCounterEl = document.getElementById('step-counter');
  const progressFillEl = document.getElementById('progress-fill');

  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnOverview = document.getElementById('btn-overview');
  const btnDetail = document.getElementById('btn-detail');
  const btnTheme = document.getElementById('btn-theme');
  const btnFullscreen = document.getElementById('btn-fullscreen');

  const detailDrawer = document.getElementById('detail-drawer');
  const drawerTag = document.getElementById('drawer-tag');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerBody = document.getElementById('drawer-body');
  const btnCloseDrawer = document.getElementById('btn-close-drawer');

  const freeExplorePill = document.getElementById('free-explore-pill');
  const btnResumeTour = document.getElementById('btn-resume-tour');

  const slideIntro = document.getElementById('slide-intro');
  const slideOutro = document.getElementById('slide-outro');
  const btnStartPres = document.getElementById('btn-start-pres');
  const btnBackMap = document.getElementById('btn-back-map');
  const btnRestartPres = document.getElementById('btn-restart-pres');

  // Lookup Maps
  const nodeMap = new Map();
  const nodeEls = new Map();
  const edgeEls = new Map();

  NODES.forEach((n) => nodeMap.set(n.id, n));

  const SVG_OFFSET_X = 3200;
  const SVG_OFFSET_Y = 2200;

  // Camera & Spatial Layout State
  const cam = { x: 0, y: -15, zoom: 0.6 };
  let layoutSpread = 0;        // 0 = full-bleed compact overview, 1 = spacious expanded focus
  let anim = null;
  let currentStepIdx = 0;
  let activeNodeId = null;
  let lastAnchorNodeId = null;
  let isFreeExplore = false;
  let visitedNodes = new Set(['root']);

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function getNodePos(node, spread = layoutSpread) {
    const cx = node.cx !== undefined ? node.cx : node.x;
    const cy = node.cy !== undefined ? node.cy : node.y;
    return {
      x: lerp(cx, node.x, spread),
      y: lerp(cy, node.y, spread)
    };
  }

  function getBranchColor(branch) {
    const style = getComputedStyle(document.documentElement);
    const map = {
      root: '--accent-root',
      b1: '--accent-b1',
      b2: '--accent-b2',
      b3: '--accent-b3',
      b4: '--accent-b4'
    };
    return style.getPropertyValue(map[branch] || '--accent-root').trim();
  }

  // Full-bleed 16:9 Classic Radial Overview zoom
  function getOverviewZoom() {
    const availW = window.innerWidth - 20;
    const availH = window.innerHeight - 54;
    const compactW = 1915;
    const compactH = 825;
    return Math.max(0.32, Math.min(availW / compactW, availH / compactH, 1.45));
  }

  // Near-fullscreen 16:9 widescreen focus zoom (fills ~82-97% of projector viewport with zero clipping!)
  function getNodeFocusZoom(node) {
    const availW = window.innerWidth - 32;
    const availH = window.innerHeight - 96;
    const el = nodeEls.get(node.id);
    const expandedW = 1240;
    let expandedH = 600;
    if (el) {
      const col = el.querySelector('.node-collapsible');
      const wasExpanded = el.classList.contains('is-expanded');
      if (!wasExpanded) {
        const prevElTrans = el.style.transition;
        const prevColTrans = col ? col.style.transition : '';
        el.style.transition = 'none';
        if (col) col.style.transition = 'none';
        el.classList.add('is-expanded');
        expandedH = el.offsetHeight || 600;
        el.classList.remove('is-expanded');
        void el.offsetHeight;
        el.style.transition = prevElTrans;
        if (col) col.style.transition = prevColTrans;
      } else {
        expandedH = el.offsetHeight || 600;
      }
    }
    const fitZoom = Math.min(availW / (expandedW + 12), availH / (expandedH + 12));
    return Math.max(0.55, Math.min(node.zoom || 1.6, fitZoom, 1.85));
  }

  /* ===================== RENDER NODES & EDGES ===================== */
  function renderNodes() {
    nodesLayer.innerHTML = '';
    NODES.forEach((n) => {
      const pos = getNodePos(n, layoutSpread);
      const card = document.createElement('article');
      card.className = `mm-node mm-node--${n.level}${n.wide ? ' mm-node--wide' : ''}`;
      card.dataset.id = n.id;
      card.dataset.branch = n.branch;
      card.style.left = `${pos.x}px`;
      card.style.top = `${pos.y}px`;

      card.innerHTML = `
        <div class="node-overview-head">
          ${n.mapBadge ? `<div class="ov-badge">${n.mapBadge}</div>` : ''}
          <h2 class="ov-title">${n.mapTitle || n.title}</h2>
        </div>
        <div class="node-collapsible">
          <div class="node-collapsible-inner">
            <div class="slide-grid">
              <div class="slide-main">
                <div class="exp-eyebrow"><span class="dot"></span><span>${n.eyebrow}</span></div>
                <h2 class="exp-title">${n.title}</h2>
                ${n.subtitle ? `<p class="node-subtitle">${n.subtitle}</p>` : ''}
                <div class="node-body">${n.bodyHtml || ''}</div>
                <div class="node-footer">
                  <span>${n.footerHint || ''}</span>
                  <button type="button" class="node-detail-trigger" data-detail-id="${n.id}">
                    Chi tiết &amp; Dẫn chứng ›
                  </button>
                </div>
              </div>
              <div class="slide-art">
                <img src="${n.image || 'assets/illus-theory.jpg'}" alt="${n.imageCaption || n.title}" loading="lazy" />
                ${n.imageCaption ? `<div class="slide-art-caption">${n.imageCaption}</div>` : ''}
              </div>
            </div>
          </div>
        </div>
      `;

      card.addEventListener('click', (e) => {
        if (e.target.closest('.node-detail-trigger')) {
          e.stopPropagation();
          openDetailForNode(n.id);
          return;
        }
        if (wasDragging) return;
        const matchedStepIdx = STEPS.findIndex((s) => s.type === 'node' && s.target === n.id);
        if (matchedStepIdx !== -1) {
          goToStep(matchedStepIdx);
        } else {
          flyToNodeDirect(n.id);
        }
      });

      nodesLayer.appendChild(card);
      nodeEls.set(n.id, card);
    });
  }

  // Build sibling index map for nested concentric leaf arrows in Overview
  const childIndexMap = new Map();
  const siblingCounts = new Map();
  NODES.forEach((n) => {
    if (!n.parentId) return;
    const idx = siblingCounts.get(n.parentId) || 0;
    childIndexMap.set(n.id, idx);
    siblingCounts.set(n.parentId, idx + 1);
  });

  function getCompactEdgeBezier(parent, child) {
    const pPos = getNodePos(parent, 0);
    const cPos = getNodePos(child, 0);

    // 1. Branch -> Outward Fanning Leaves (classic Tony Buzan mind-map curves!)
    if (parent.level === 'branch' && child.level === 'leaf') {
      const isLeft = pPos.x < 0;
      const dir = isLeft ? -1 : 1; // radiate outward away from center
      const branchHalfW = 175;     // half of 350px branch pill
      const leafHalfW = 178;       // half of 355px leaf card
      const dy = cPos.y - pPos.y;

      // Top leaf (above branch) or Bottom leaf (below branch)
      if (Math.abs(dy) > 95) {
        const vDir = dy < 0 ? -1 : 1;
        const startX = pPos.x + dir * 75;
        const startY = pPos.y + vDir * 44;
        const endX = cPos.x - dir * (leafHalfW + 8);
        const endY = cPos.y;
        return {
          p0: { x: startX, y: startY },
          p1: { x: startX + dir * 24, y: lerp(startY, endY, 0.72) },
          p2: { x: lerp(startX, endX, 0.55), y: endY },
          p3: { x: endX, y: endY }
        };
      }

      // Middle leaf(s) extending horizontally/gently from outer side of branch pill
      const startX = pPos.x + dir * (branchHalfW + 2);
      const startY = pPos.y + dy * 0.25;
      const endX = cPos.x - dir * (leafHalfW + 8);
      const endY = cPos.y;
      return {
        p0: { x: startX, y: startY },
        p1: { x: lerp(startX, endX, 0.45), y: startY },
        p2: { x: lerp(startX, endX, 0.55), y: endY },
        p3: { x: endX, y: endY }
      };
    }

    // 2. Root -> 4 Main Branches (short, crisp diagonal mind-map branches close to center)
    const isLeft = cPos.x < 0;
    const isTop = cPos.y < pPos.y;
    const dir = isLeft ? -1 : 1;
    const vDir = isTop ? -1 : 1;
    const startX = pPos.x + dir * 115;
    const startY = pPos.y + vDir * 68;
    const endX = cPos.x - dir * 183;
    const endY = cPos.y - vDir * 12;

    return {
      p0: { x: startX, y: startY },
      p1: { x: lerp(startX, endX, 0.45), y: lerp(startY, endY, 0.28) },
      p2: { x: lerp(startX, endX, 0.65), y: endY },
      p3: { x: endX, y: endY }
    };
  }

  function getSpaciousEdgeBezier(parent, child) {
    const pPos = getNodePos(parent, 1);
    const cPos = getNodePos(child, 1);
    const dx = cPos.x - pPos.x;
    const dy = cPos.y - pPos.y;
    return {
      p0: { x: pPos.x, y: pPos.y },
      p1: { x: pPos.x + dx * 0.45, y: pPos.y + dy * 0.08 },
      p2: { x: cPos.x - dx * 0.45, y: cPos.y - dy * 0.08 },
      p3: { x: cPos.x, y: cPos.y }
    };
  }

  function getEdgeBezier(parent, child, spread = layoutSpread) {
    const b0 = getCompactEdgeBezier(parent, child);
    const b1 = getSpaciousEdgeBezier(parent, child);
    return {
      p0: { x: lerp(b0.p0.x, b1.p0.x, spread), y: lerp(b0.p0.y, b1.p0.y, spread) },
      p1: { x: lerp(b0.p1.x, b1.p1.x, spread), y: lerp(b0.p1.y, b1.p1.y, spread) },
      p2: { x: lerp(b0.p2.x, b1.p2.x, spread), y: lerp(b0.p2.y, b1.p2.y, spread) },
      p3: { x: lerp(b0.p3.x, b1.p3.x, spread), y: lerp(b0.p3.y, b1.p3.y, spread) }
    };
  }

  function evalCubicBezier(b, t) {
    const mt = 1 - t;
    const mt2 = mt * mt;
    const t2 = t * t;
    return {
      x: mt2 * mt * b.p0.x + 3 * mt2 * t * b.p1.x + 3 * mt * t2 * b.p2.x + t2 * t * b.p3.x,
      y: mt2 * mt * b.p0.y + 3 * mt2 * t * b.p1.y + 3 * mt * t2 * b.p2.y + t2 * t * b.p3.y
    };
  }

  function buildBezierPathSvg(parent, child, spread = layoutSpread) {
    const b = getEdgeBezier(parent, child, spread);
    const ox = SVG_OFFSET_X;
    const oy = SVG_OFFSET_Y;
    return `M ${b.p0.x + ox} ${b.p0.y + oy} C ${b.p1.x + ox} ${b.p1.y + oy}, ${b.p2.x + ox} ${b.p2.y + oy}, ${b.p3.x + ox} ${b.p3.y + oy}`;
  }

  function renderEdges() {
    edgesLayer.innerHTML = '';
    edgeEls.clear();
    const ns = 'http://www.w3.org/2000/svg';

    // Arrowhead markers colored per branch
    const defs = document.createElementNS(ns, 'defs');
    ['b1', 'b2', 'b3', 'b4'].forEach((br) => {
      const marker = document.createElementNS(ns, 'marker');
      marker.setAttribute('id', `arrow-${br}`);
      marker.setAttribute('viewBox', '0 0 12 12');
      marker.setAttribute('refX', '9.5');
      marker.setAttribute('refY', '6');
      marker.setAttribute('markerWidth', '7.5');
      marker.setAttribute('markerHeight', '7.5');
      marker.setAttribute('orient', 'auto-start-reverse');
      const tip = document.createElementNS(ns, 'path');
      tip.setAttribute('d', 'M 1.5 1.8 L 10.5 6 L 1.5 10.2 L 3.4 6 Z');
      tip.setAttribute('fill', getBranchColor(br));
      tip.dataset.branchMarker = br;
      marker.appendChild(tip);
      defs.appendChild(marker);
    });
    edgesLayer.appendChild(defs);

    NODES.forEach((n) => {
      if (!n.parentId) return;
      const parent = nodeMap.get(n.parentId);
      if (!parent) return;

      const d = buildBezierPathSvg(parent, n, layoutSpread);
      const color = getBranchColor(n.branch);

      const g = document.createElementNS(ns, 'g');
      g.setAttribute('class', 'edge-group');
      g.dataset.child = n.id;
      g.dataset.branch = n.branch;

      const basePath = document.createElementNS(ns, 'path');
      basePath.setAttribute('class', 'edge-path-base');
      basePath.setAttribute('d', d);
      basePath.style.stroke = color;
      basePath.setAttribute('marker-end', `url(#arrow-${n.branch})`);

      const glowPath = document.createElementNS(ns, 'path');
      glowPath.setAttribute('class', 'edge-path-glow');
      glowPath.setAttribute('d', d);
      glowPath.style.stroke = color;
      glowPath.style.color = color;

      const dot = document.createElementNS(ns, 'circle');
      dot.setAttribute('class', 'edge-pulse-dot');
      dot.setAttribute('r', '5.5');
      dot.setAttribute('fill', color);

      const animMotion = document.createElementNS(ns, 'animateMotion');
      animMotion.setAttribute('dur', '3.2s');
      animMotion.setAttribute('repeatCount', 'indefinite');
      animMotion.setAttribute('path', d);
      dot.appendChild(animMotion);

      g.appendChild(basePath);
      g.appendChild(glowPath);
      g.appendChild(dot);
      edgesLayer.appendChild(g);

      const len = glowPath.getTotalLength();
      glowPath.style.strokeDasharray = `${len}`;
      glowPath.style.strokeDashoffset = `${len}`;

      edgeEls.set(n.id, { g, basePath, glowPath, dot, animMotion, len });
    });
  }

  function applyLayoutSpread(spread) {
    layoutSpread = spread;
    NODES.forEach((n) => {
      const el = nodeEls.get(n.id);
      if (!el) return;
      const pos = getNodePos(n, spread);
      el.style.left = `${pos.x}px`;
      el.style.top = `${pos.y}px`;
    });

    NODES.forEach((n) => {
      if (!n.parentId) return;
      const parent = nodeMap.get(n.parentId);
      const edge = edgeEls.get(n.id);
      if (!parent || !edge) return;
      const d = buildBezierPathSvg(parent, n, spread);
      edge.basePath.setAttribute('d', d);
      edge.glowPath.setAttribute('d', d);
      edge.animMotion.setAttribute('path', d);
      const len = edge.glowPath.getTotalLength();
      edge.len = len;
      edge.glowPath.style.strokeDasharray = `${len}`;
      if (!edge.g.classList.contains('is-active')) {
        edge.glowPath.style.strokeDashoffset = `${len}`;
      }
    });
  }

  function refreshEdgeColors() {
    edgesLayer.querySelectorAll('[data-branch-marker]').forEach((tip) => {
      tip.setAttribute('fill', getBranchColor(tip.dataset.branchMarker));
    });
    NODES.forEach((n) => {
      if (!n.parentId) return;
      const edge = edgeEls.get(n.id);
      if (!edge) return;
      const color = getBranchColor(n.branch);
      edge.basePath.style.stroke = color;
      edge.glowPath.style.stroke = color;
      edge.glowPath.style.color = color;
      edge.dot.setAttribute('fill', color);
    });
  }

  /* ===================== TREE PATHFINDING (LCA EDGE ROUTING) ===================== */
  function getAncestors(nodeId) {
    const list = [];
    let cur = nodeMap.get(nodeId);
    while (cur) {
      list.unshift(cur.id);
      cur = cur.parentId ? nodeMap.get(cur.parentId) : null;
    }
    return list;
  }

  function findTreePath(fromId, toId) {
    if (!fromId || !toId || fromId === toId) return toId ? [toId] : [];
    const ancA = getAncestors(fromId);
    const ancB = getAncestors(toId);
    let lcaIdx = 0;
    while (lcaIdx < ancA.length && lcaIdx < ancB.length && ancA[lcaIdx] === ancB[lcaIdx]) {
      lcaIdx++;
    }
    lcaIdx = Math.max(0, lcaIdx - 1);

    const up = ancA.slice(lcaIdx).reverse();
    const down = ancB.slice(lcaIdx + 1);
    return [...up, ...down];
  }

  function buildTreeFlightSamples(treePath, spread) {
    const rawPts = [];
    const traversedEdges = [];

    for (let i = 0; i < treePath.length - 1; i++) {
      const u = nodeMap.get(treePath[i]);
      const v = nodeMap.get(treePath[i + 1]);
      if (!u || !v) continue;

      const isForward = v.parentId === u.id;
      const parent = isForward ? u : v;
      const child = isForward ? v : u;
      const bez = getEdgeBezier(parent, child, spread);
      traversedEdges.push(child.id);

      const STEPS_PER_SEG = 32;
      for (let s = 0; s <= STEPS_PER_SEG; s++) {
        if (i > 0 && s === 0) continue;
        const uParam = s / STEPS_PER_SEG;
        const tBez = isForward ? uParam : (1 - uParam);
        const pt = evalCubicBezier(bez, tBez);
        rawPts.push({
          x: pt.x,
          y: pt.y,
          nearNodeId: uParam < 0.2 ? u.id : (uParam > 0.8 ? v.id : null)
        });
      }
    }

    if (rawPts.length < 2) return null;

    // Anchor exact node centers at start & end so camera ALWAYS lands dead-center on target node
    // (e.g. returning to Root lands at exact (0, 0), never offset at the edge connector!)
    const startCenter = getNodePos(nodeMap.get(treePath[0]), spread);
    const endCenter = getNodePos(nodeMap.get(treePath[treePath.length - 1]), spread);
    rawPts.unshift({ x: startCenter.x, y: startCenter.y, nearNodeId: treePath[0] });
    rawPts.push({ x: endCenter.x, y: endCenter.y, nearNodeId: treePath[treePath.length - 1] });

    const smoothPts = rawPts.map((p) => ({ ...p }));
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 1; i < smoothPts.length - 1; i++) {
        smoothPts[i].x = smoothPts[i - 1].x * 0.25 + smoothPts[i].x * 0.5 + smoothPts[i + 1].x * 0.25;
        smoothPts[i].y = smoothPts[i - 1].y * 0.25 + smoothPts[i].y * 0.5 + smoothPts[i + 1].y * 0.25;
      }
    }
    // Guarantee exact start & end coordinates after smoothing
    smoothPts[0].x = startCenter.x;
    smoothPts[0].y = startCenter.y;
    smoothPts[smoothPts.length - 1].x = endCenter.x;
    smoothPts[smoothPts.length - 1].y = endCenter.y;

    let totalLen = 0;
    smoothPts[0].s = 0;
    for (let i = 1; i < smoothPts.length; i++) {
      totalLen += Math.hypot(smoothPts[i].x - smoothPts[i - 1].x, smoothPts[i].y - smoothPts[i - 1].y);
      smoothPts[i].s = totalLen;
    }

    return { pts: smoothPts, totalLen, traversedEdges };
  }

  function sampleAlongPath(flight, progress) {
    const targetS = Math.max(0, Math.min(1, progress)) * flight.totalLen;
    const pts = flight.pts;
    let lo = 0;
    let hi = pts.length - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (pts[mid].s <= targetS) lo = mid;
      else hi = mid;
    }
    const p0 = pts[lo];
    const p1 = pts[hi];
    const segLen = p1.s - p0.s || 1;
    const f = (targetS - p0.s) / segLen;
    return {
      x: p0.x + (p1.x - p0.x) * f,
      y: p0.y + (p1.y - p0.y) * f,
      nearNodeId: f < 0.5 ? p0.nearNodeId : p1.nearNodeId
    };
  }

  /* ===================== CAMERA TRANSFORM & CALM FLIGHT ===================== */
  function applyCamera() {
    const offsetY = -6;
    world.style.transform = `translate3d(0px, ${offsetY}px, 0) scale(${cam.zoom}) translate3d(${-cam.x}px, ${-cam.y}px, 0)`;
    if (window.BgAtmosphere) {
      window.BgAtmosphere.setCamera(cam.x, cam.y, cam.zoom);
    }
  }

  function easeInOutSine(t) {
    return -(Math.cos(Math.PI * t) - 1) / 2;
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function easeCalmTwoHop(t) {
    if (t < 0.5) return 0.5 * easeInOutSine(t * 2);
    return 0.5 + 0.5 * easeInOutSine((t - 0.5) * 2);
  }

  function clearPassingHighlights() {
    nodeEls.forEach((el) => el.classList.remove('is-passing'));
  }

  function collapseAllNodes() {
    nodeEls.forEach((el) => el.classList.remove('is-expanded'));
  }

  function expandNode(nodeId) {
    nodeEls.forEach((el, id) => {
      el.classList.toggle('is-expanded', id === nodeId);
    });
  }

  function animateCameraDirect(targetX, targetY, targetZoom, targetSpread, duration = 1200, onAlmostDone = null) {
    const startX = cam.x;
    const startY = cam.y;
    const startZ = cam.zoom;
    const startSpread = layoutSpread;
    const startTime = performance.now();
    let firedAlmost = false;

    anim = {
      step(now) {
        const rawT = Math.min(1, (now - startTime) / duration);
        const t = easeInOutCubic(rawT);

        if (Math.abs(targetSpread - startSpread) > 0.001) {
          applyLayoutSpread(lerp(startSpread, targetSpread, t));
        }

        cam.x = lerp(startX, targetX, t);
        cam.y = lerp(startY, targetY, t);
        cam.zoom = lerp(startZ, targetZoom, t);

        applyCamera();

        if (!firedAlmost && rawT >= 0.78 && onAlmostDone) {
          firedAlmost = true;
          onAlmostDone();
        }

        if (rawT < 1) {
          requestAnimationFrame(runAnim);
        } else {
          anim = null;
          if (!firedAlmost && onAlmostDone) onAlmostDone();
        }
      }
    };
    requestAnimationFrame(runAnim);
  }

  function animateCameraAlongTree(fromId, toId, targetZoom, targetSpread = 1, onAlmostDone = null) {
    const treePath = findTreePath(fromId, toId);
    const startSpread = layoutSpread;
    const targetNode = nodeMap.get(toId);
    const flight = buildTreeFlightSamples(treePath, targetSpread);

    if (!flight || !targetNode) {
      const pos = getNodePos(targetNode, targetSpread);
      animateCameraDirect(pos.x, pos.y, targetZoom, targetSpread, 1150, onAlmostDone);
      return;
    }

    const hops = treePath.length - 1;
    const duration = hops === 1 ? 1400 : (hops === 2 ? 2300 : 2500);
    const startZ = cam.zoom;
    const startTime = performance.now();
    let firedAlmost = false;

    const midZoomDip = hops >= 2
      ? Math.max(0.14, Math.min(startZ, targetZoom) * 0.24)
      : Math.max(0.08, Math.min(startZ, targetZoom) * 0.12);

    flight.traversedEdges.forEach((childId) => {
      const edge = edgeEls.get(childId);
      if (edge) {
        edge.g.classList.add('is-active');
        edge.g.classList.remove('is-dimmed');
        edge.glowPath.style.strokeDashoffset = '0';
      }
    });

    anim = {
      step(now) {
        const rawT = Math.min(1, (now - startTime) / duration);
        const pathT = hops === 2 ? easeCalmTwoHop(rawT) : easeInOutSine(rawT);
        const spreadT = easeInOutCubic(rawT);

        let activeFlight = flight;
        if (Math.abs(targetSpread - startSpread) > 0.001) {
          const curSpread = lerp(startSpread, targetSpread, spreadT);
          applyLayoutSpread(curSpread);
          activeFlight = buildTreeFlightSamples(treePath, curSpread) || flight;
        }

        const sample = sampleAlongPath(activeFlight, pathT);
        cam.x = sample.x;
        cam.y = sample.y;

        const baseZ = lerp(startZ, targetZoom, easeInOutSine(rawT));
        const dip = Math.sin(rawT * Math.PI) * midZoomDip;
        cam.zoom = Math.max(0.26, baseZ - dip);

        clearPassingHighlights();
        if (sample.nearNodeId && sample.nearNodeId !== fromId && sample.nearNodeId !== toId) {
          const passEl = nodeEls.get(sample.nearNodeId);
          if (passEl) passEl.classList.add('is-passing');
        }

        applyCamera();

        if (!firedAlmost && rawT >= 0.84 && onAlmostDone) {
          firedAlmost = true;
          onAlmostDone();
        }

        if (rawT < 1) {
          requestAnimationFrame(runAnim);
        } else {
          clearPassingHighlights();
          anim = null;
          if (!firedAlmost && onAlmostDone) onAlmostDone();
        }
      }
    };
    requestAnimationFrame(runAnim);
  }

  function runAnim(now) {
    if (anim) anim.step(now);
  }

  /* ===================== LINEAGE HIGHLIGHTING ===================== */
  function getLineage(nodeId) {
    const set = new Set();
    let cur = nodeMap.get(nodeId);
    while (cur) {
      set.add(cur.id);
      cur = cur.parentId ? nodeMap.get(cur.parentId) : null;
    }
    return set;
  }

  function updateVisualFocus(mode, focusNodeId) {
    const isAllBright = mode === 'overview' || mode === 'finale' || mode === 'return';
    const lineage = focusNodeId ? getLineage(focusNodeId) : new Set();

    NODES.forEach((n) => {
      const el = nodeEls.get(n.id);
      if (!el) return;
      el.classList.remove('is-active', 'is-dimmed');

      if (mode === 'finale') {
        el.classList.add('is-active');
      } else if (mode === 'overview' || mode === 'return') {
        if (n.id === 'root' && mode === 'return') el.classList.add('is-active');
      } else if (focusNodeId) {
        if (n.id === focusNodeId) {
          el.classList.add('is-active');
        } else if (!lineage.has(n.id) && n.parentId !== focusNodeId) {
          el.classList.add('is-dimmed');
        }
      }
    });

    edgeEls.forEach((edge, childId) => {
      edge.g.classList.remove('is-active', 'is-dimmed', 'is-visited');
      if (visitedNodes.has(childId)) {
        edge.g.classList.add('is-visited');
      }

      if (mode === 'finale') {
        edge.g.classList.add('is-active');
        edge.glowPath.style.strokeDashoffset = '0';
      } else if (isAllBright) {
        if (visitedNodes.has(childId) && mode === 'return') {
          edge.g.classList.add('is-active');
          edge.glowPath.style.strokeDashoffset = '0';
        } else {
          edge.glowPath.style.strokeDashoffset = `${edge.len}`;
        }
      } else if (focusNodeId) {
        if (lineage.has(childId)) {
          edge.g.classList.add('is-active');
          edge.glowPath.style.strokeDashoffset = '0';
        } else {
          edge.g.classList.add('is-dimmed');
          edge.glowPath.style.strokeDashoffset = `${edge.len}`;
        }
      }
    });
  }

  /* ===================== NAVIGATION & STEPS ===================== */
  function updateHUD(idx) {
    const total = STEPS.length;
    stepCounterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    progressFillEl.style.width = `${((idx + 1) / total) * 100}%`;
    btnPrev.disabled = idx === 0;
    btnNext.disabled = idx === total - 1;
  }

  function setFreeExplore(flag) {
    isFreeExplore = flag;
    freeExplorePill.classList.toggle('hidden', !flag);
  }

  function setBookendMode(mode) {
    const isIntro = mode === 'intro';
    const isOutro = mode === 'outro';
    slideIntro.classList.toggle('is-visible', isIntro);
    slideIntro.setAttribute('aria-hidden', String(!isIntro));
    slideOutro.classList.toggle('is-visible', isOutro);
    slideOutro.setAttribute('aria-hidden', String(!isOutro));
    viewport.classList.toggle('is-behind-bookend', isIntro || isOutro);
  }

  function goToStep(idx) {
    idx = Math.max(0, Math.min(STEPS.length - 1, idx));
    currentStepIdx = idx;
    setFreeExplore(false);
    clearPassingHighlights();

    const step = STEPS[idx];
    const prevAnchor = lastAnchorNodeId;
    updateHUD(idx);

    if (step.type === 'intro') {
      collapseAllNodes();
      activeNodeId = null;
      lastAnchorNodeId = null;
      updateVisualFocus('overview', null);
      animateCameraDirect(0, 0, getOverviewZoom(), 0, 900);
      setBookendMode('intro');
    } else if (step.type === 'outro') {
      collapseAllNodes();
      activeNodeId = null;
      lastAnchorNodeId = null;
      updateVisualFocus('finale', null);
      animateCameraDirect(0, 0, getOverviewZoom(), 0, 900);
      setBookendMode('outro');
    } else if (step.type === 'overview' || step.type === 'finale') {
      setBookendMode(null);
      collapseAllNodes();
      activeNodeId = null;
      lastAnchorNodeId = null;
      updateVisualFocus(step.type, null);
      animateCameraDirect(0, 0, getOverviewZoom(), 0, 1250);
    } else if (step.type === 'return') {
      setBookendMode(null);
      collapseAllNodes();
      activeNodeId = 'root';
      lastAnchorNodeId = 'root';
      const returnZoom = getOverviewZoom();

      if (prevAnchor && prevAnchor !== 'root') {
        animateCameraAlongTree(prevAnchor, 'root', returnZoom, 0, () => {
          updateVisualFocus('return', 'root');
        });
      } else {
        updateVisualFocus('return', 'root');
        animateCameraDirect(0, -35, returnZoom, 0, 1150);
      }
    } else if (step.type === 'node') {
      setBookendMode(null);
      const node = nodeMap.get(step.target);
      if (node) {
        collapseAllNodes();
        activeNodeId = node.id;
        lastAnchorNodeId = node.id;
        visitedNodes.add(node.id);

        const targetZoom = getNodeFocusZoom(node);
        const onArrive = () => {
          updateVisualFocus('node', node.id);
          expandNode(node.id);
        };

        if (prevAnchor && prevAnchor !== node.id) {
          animateCameraAlongTree(prevAnchor, node.id, targetZoom, 1, onArrive);
        } else {
          updateVisualFocus('node', node.id);
          animateCameraDirect(node.x, node.y, targetZoom, 1, 1200, () => expandNode(node.id));
        }
      }
    }

    if (detailDrawer.classList.contains('is-open')) {
      populateDetailDrawer(activeNodeId || 'root');
    }
  }

  function flyToNodeDirect(nodeId) {
    const node = nodeMap.get(nodeId);
    if (!node) return;
    setFreeExplore(false);
    clearPassingHighlights();
    collapseAllNodes();

    const prevAnchor = lastAnchorNodeId;
    activeNodeId = node.id;
    lastAnchorNodeId = node.id;
    visitedNodes.add(node.id);

    const targetZoom = getNodeFocusZoom(node);
    const onArrive = () => {
      updateVisualFocus('node', node.id);
      expandNode(node.id);
    };

    if (prevAnchor && prevAnchor !== node.id) {
      animateCameraAlongTree(prevAnchor, node.id, targetZoom, 1, onArrive);
    } else {
      updateVisualFocus('node', node.id);
      animateCameraDirect(node.x, node.y, targetZoom, 1, 1150, () => expandNode(node.id));
    }

    if (detailDrawer.classList.contains('is-open')) {
      populateDetailDrawer(activeNodeId);
    }
  }

  /* ===================== DETAIL DRAWER ===================== */
  function populateDetailDrawer(nodeId) {
    const node = nodeMap.get(nodeId) || nodeMap.get('root');
    drawerTag.textContent = node.detailTag || node.eyebrow;
    drawerTitle.textContent = node.detailTitle || node.title;
    drawerBody.innerHTML = node.detailHtml || '';
  }

  function openDetailForNode(nodeId) {
    populateDetailDrawer(nodeId || activeNodeId || 'root');
    detailDrawer.classList.add('is-open');
    detailDrawer.setAttribute('aria-hidden', 'false');
  }

  function toggleDetailDrawer() {
    if (detailDrawer.classList.contains('is-open')) {
      detailDrawer.classList.remove('is-open');
      detailDrawer.setAttribute('aria-hidden', 'true');
    } else {
      openDetailForNode(activeNodeId || 'root');
    }
  }

  /* ===================== FREE PAN & ZOOM INTERACTION ===================== */
  let isPointerDown = false;
  let wasDragging = false;
  let dragStart = { x: 0, y: 0, camX: 0, camY: 0 };

  viewport.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    isPointerDown = true;
    wasDragging = false;
    anim = null;
    dragStart = { x: e.clientX, y: e.clientY, camX: cam.x, camY: cam.y };
    viewport.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!isPointerDown) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    if (Math.hypot(dx, dy) > 6) {
      wasDragging = true;
      setFreeExplore(true);
    }
    cam.x = dragStart.camX - dx / cam.zoom;
    cam.y = dragStart.camY - dy / cam.zoom;
    applyCamera();
  });

  window.addEventListener('pointerup', () => {
    isPointerDown = false;
    viewport.classList.remove('is-dragging');
    setTimeout(() => { wasDragging = false; }, 30);
  });

  viewport.addEventListener('wheel', (e) => {
    e.preventDefault();
    anim = null;
    const factor = e.deltaY < 0 ? 1.1 : 0.91;
    cam.zoom = Math.max(0.2, Math.min(2.2, cam.zoom * factor));
    applyCamera();
    setFreeExplore(true);
  }, { passive: false });

  /* ===================== CONTROLS & SHORTCUTS ===================== */
  btnPrev.addEventListener('click', () => goToStep(currentStepIdx - 1));
  btnNext.addEventListener('click', () => goToStep(currentStepIdx + 1));
  btnOverview.addEventListener('click', () => goToStep(1)); // Step 1 is Mind-Map Overview
  btnResumeTour.addEventListener('click', () => goToStep(currentStepIdx));

  btnStartPres.addEventListener('click', () => goToStep(1));
  btnBackMap.addEventListener('click', () => goToStep(1));
  btnRestartPres.addEventListener('click', () => goToStep(0));

  btnDetail.addEventListener('click', toggleDetailDrawer);
  btnCloseDrawer.addEventListener('click', () => {
    detailDrawer.classList.remove('is-open');
    detailDrawer.setAttribute('aria-hidden', 'true');
  });

  function toggleTheme() {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    refreshEdgeColors();
    if (window.BgAtmosphere) window.BgAtmosphere.setTheme(next);
  }

  btnTheme.addEventListener('click', toggleTheme);

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  }

  btnFullscreen.addEventListener('click', toggleFullscreen);

  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (e.key === 'Escape') {
      detailDrawer.classList.remove('is-open');
      return;
    }

    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      goToStep(currentStepIdx + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goToStep(currentStepIdx - 1);
    } else if (e.key === 'Home') {
      goToStep(0);
    } else if (e.key === 'o' || e.key === 'O') {
      goToStep(1);
    } else if (e.key === 'End') {
      goToStep(STEPS.length - 1);
    } else if (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4') {
      const id = `b${e.key}`;
      const idx = STEPS.findIndex((s) => s.type === 'node' && s.target === id);
      if (idx !== -1) goToStep(idx);
    } else if (e.key === 'n' || e.key === 'N') {
      toggleDetailDrawer();
    } else if (e.key === 't' || e.key === 'T') {
      toggleTheme();
    } else if (e.key === 'f' || e.key === 'F') {
      toggleFullscreen();
    }
  });

  window.addEventListener('resize', () => {
    if (!isFreeExplore) {
      goToStep(currentStepIdx);
    }
  });

  /* ===================== BOOTSTRAP ===================== */
  renderNodes();
  renderEdges();
  if (window.BgAtmosphere && bgCanvas) {
    window.BgAtmosphere.init(bgCanvas);
  }

  collapseAllNodes();
  applyLayoutSpread(0);
  cam.x = 0;
  cam.y = 0;
  cam.zoom = getOverviewZoom();
  applyCamera();
  updateHUD(0);
  updateVisualFocus('overview', null);
  setBookendMode('intro');
});
