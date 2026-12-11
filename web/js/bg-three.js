/* ==========================================================================
   Subtle 3D Philosophical Atmosphere (Three.js + automatic Canvas 2D fallback)
   Responds smoothly to Mind-Map camera parallax without distracting from text.
   ========================================================================== */

window.BgAtmosphere = (() => {
  let canvas = null;
  let mode = 'none';
  let theme = 'dark';
  let camOffset = { x: 0, y: 0, zoom: 0.3 };

  // Three.js state
  let renderer, scene, camera, group, particles, rings = [];

  // Fallback 2D state
  let ctx2d, dots2d = [];

  function getPalette(currentTheme) {
    if (currentTheme === 'light') {
      return {
        ringColor: 0x9c6b16,
        ringOpacity: 0.13,
        dotColor: 0x7c5a20,
        dotOpacity: 0.32,
        cssDot: 'rgba(138, 100, 32, 0.24)',
        cssLine: 'rgba(138, 100, 32, 0.08)'
      };
    }
    return {
      ringColor: 0xe2b857,
      ringOpacity: 0.14,
      dotColor: 0xf3e4c0,
      dotOpacity: 0.38,
      cssDot: 'rgba(226, 184, 87, 0.28)',
      cssLine: 'rgba(226, 184, 87, 0.07)'
    };
  }

  function initThree() {
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 1, 2000);
      camera.position.z = 520;

      group = new THREE.Group();
      scene.add(group);

      const pal = getPalette(theme);

      // Subtle classical geometric armillary rings + icosahedron wireframe
      const ringRadii = [190, 290, 410];
      ringRadii.forEach((r, idx) => {
        const geo = new THREE.RingGeometry(r, r + 1.1, 96);
        const mat = new THREE.MeshBasicMaterial({
          color: pal.ringColor,
          transparent: true,
          opacity: pal.ringOpacity * (1 - idx * 0.18),
          side: THREE.DoubleSide
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.rotation.x = 0.45 + idx * 0.35;
        mesh.rotation.y = idx * 0.55;
        group.add(mesh);
        rings.push(mesh);
      });

      const icoGeo = new THREE.IcosahedronGeometry(145, 1);
      const wireGeo = new THREE.WireframeGeometry(icoGeo);
      const wireMat = new THREE.LineBasicMaterial({
        color: pal.ringColor,
        transparent: true,
        opacity: pal.ringOpacity * 0.75
      });
      const icoWire = new THREE.LineSegments(wireGeo, wireMat);
      group.add(icoWire);
      rings.push(icoWire);

      // Floating subtle dust particles
      const count = 220;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 1400;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 950;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 500;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({
        color: pal.dotColor,
        size: 2.4,
        transparent: true,
        opacity: pal.dotOpacity
      });
      particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      mode = 'three';
      return true;
    } catch (e) {
      return false;
    }
  }

  function initFallback2D() {
    ctx2d = canvas.getContext('2d');
    resize2D();
    dots2d = Array.from({ length: 70 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: 1.2 + Math.random() * 1.8
    }));
    mode = '2d';
  }

  function resize2D() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    if (ctx2d) ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function tick(t) {
    if (mode === 'three') {
      const sec = t * 0.00018;
      group.rotation.y = sec * 0.65 - camOffset.x * 0.00012;
      group.rotation.x = Math.sin(sec * 0.5) * 0.12 + camOffset.y * 0.00012;
      group.position.x += (-camOffset.x * 0.045 - group.position.x) * 0.06;
      group.position.y += (camOffset.y * 0.045 - group.position.y) * 0.06;

      particles.rotation.y = -sec * 0.18;
      particles.position.x = -camOffset.x * 0.025;
      particles.position.y = camOffset.y * 0.025;

      const targetZ = 560 - Math.min(camOffset.zoom, 1.3) * 95;
      camera.position.z += (targetZ - camera.position.z) * 0.05;
      renderer.render(scene, camera);
    } else if (mode === '2d' && ctx2d) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx2d.clearRect(0, 0, w, h);
      const pal = getPalette(theme);

      // Subtle concentric philosophical rings
      ctx2d.strokeStyle = pal.cssLine;
      ctx2d.lineWidth = 1;
      const cx = w * 0.5 - camOffset.x * 0.03;
      const cy = h * 0.5 - camOffset.y * 0.03;
      [180, 310, 460].forEach((rad) => {
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.stroke();
      });

      ctx2d.fillStyle = pal.cssDot;
      for (const d of dots2d) {
        d.x = (d.x + d.vx + w) % w;
        d.y = (d.y + d.vy + h) % h;
        ctx2d.beginPath();
        ctx2d.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
    requestAnimationFrame(tick);
  }

  function init(canvasEl) {
    canvas = canvasEl;
    if (typeof window.THREE !== 'undefined' && initThree()) {
      // Three.js ready
    } else {
      initFallback2D();
    }

    window.addEventListener('resize', () => {
      if (mode === 'three' && renderer && camera) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      } else if (mode === '2d') {
        resize2D();
      }
    });

    requestAnimationFrame(tick);
  }

  function setCamera(x, y, zoom) {
    camOffset.x = x;
    camOffset.y = y;
    camOffset.zoom = zoom;
  }

  function setTheme(newTheme) {
    theme = newTheme;
    if (mode === 'three') {
      const pal = getPalette(theme);
      rings.forEach((m, idx) => {
        m.material.color.setHex(pal.ringColor);
        m.material.opacity = idx === rings.length - 1 ? pal.ringOpacity * 0.75 : pal.ringOpacity * (1 - idx * 0.18);
      });
      if (particles) {
        particles.material.color.setHex(pal.dotColor);
        particles.material.opacity = pal.dotOpacity;
      }
    }
  }

  return { init, setCamera, setTheme };
})();
