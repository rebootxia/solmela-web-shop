/* =========================================================
   Solmela Celestial Hero Engine (celestial.js)
   Luxury astronomical / Ziwei Twelve-Palace astrolabe +
   real-time Canvas starfield, constellations, tilted orbits,
   shooting stars, rising stardust, and cursor aspect lines.
   Zero dependencies, DPR-crisp, IntersectionObserver-paused,
   and honors prefers-reduced-motion.
   ========================================================= */
(function () {
  'use strict';

  const ROMANS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

  function polar(r, deg) {
    const rad = (deg - 90) * (Math.PI / 180);
    return [+(Math.cos(rad) * r).toFixed(2), +(Math.sin(rad) * r).toFixed(2)];
  }

  function moonGlyph(cx, cy, r, idx) {
    // 8 lunar phases around the ring: 0 New, 1 Waxing Crescent, 2 First Quarter,
    // 3 Waxing Gibbous, 4 Full, 5 Waning Gibbous, 6 Last Quarter, 7 Waning Crescent
    const base = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(16,14,26,0.92)" stroke="rgba(229,195,122,0.52)" stroke-width="0.9"/>`;
    if (idx === 0) {
      return `${base}<circle cx="${cx}" cy="${cy}" r="${(r * 0.72).toFixed(2)}" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="0.5" stroke-dasharray="1.6 1.6"/>`;
    }
    if (idx === 4) {
      return `<circle cx="${cx}" cy="${cy}" r="${(r * 1.38).toFixed(2)}" fill="url(#moonGlow)" opacity="0.58"/>
              <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#pearlGrad)" stroke="rgba(245,232,196,0.88)" stroke-width="0.9"/>`;
    }
    if (idx === 2) {
      return `${base}<path d="M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} Z" fill="url(#pearlGrad)" opacity="0.92"/>`;
    }
    if (idx === 6) {
      return `${base}<path d="M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} Z" fill="url(#pearlGrad)" opacity="0.92"/>`;
    }
    const rx = (r * 0.56).toFixed(2);
    if (idx === 1) {
      return `${base}<path d="M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${rx} ${r} 0 0 0 ${cx} ${cy - r} Z" fill="url(#pearlGrad)" opacity="0.9"/>`;
    }
    if (idx === 7) {
      return `${base}<path d="M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} A ${rx} ${r} 0 0 1 ${cx} ${cy - r} Z" fill="url(#pearlGrad)" opacity="0.9"/>`;
    }
    if (idx === 3) {
      return `${base}<path d="M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${rx} ${r} 0 0 1 ${cx} ${cy - r} Z" fill="url(#pearlGrad)" opacity="0.92"/>`;
    }
    return `${base}<path d="M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} A ${rx} ${r} 0 0 0 ${cx} ${cy - r} Z" fill="url(#pearlGrad)" opacity="0.92"/>`;
  }

  function star4(cx, cy, outer, inner, fill, opacity) {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i * 45 - 90) * (Math.PI / 180);
      const rad = i % 2 === 0 ? outer : inner;
      pts.push(`${(cx + Math.cos(a) * rad).toFixed(2)},${(cy + Math.sin(a) * rad).toFixed(2)}`);
    }
    return `<polygon points="${pts.join(' ')}" fill="${fill}" opacity="${opacity}"/>`;
  }

  function buildAstrolabeSvg() {
    // 1. Outer degree caliper ticks (72 ticks, every 5 deg)
    let ticks = '';
    for (let i = 0; i < 72; i++) {
      const deg = i * 5;
      const isCardinal = i % 18 === 0;
      const isMajor = i % 6 === 0;
      const isMid = i % 3 === 0;
      const rIn = isCardinal ? 430 : isMajor ? 436 : isMid ? 441 : 445;
      const rOut = isCardinal ? 464 : isMajor ? 458 : 454;
      const [x1, y1] = polar(rIn, deg);
      const [x2, y2] = polar(rOut, deg);
      const stroke = isCardinal ? 'rgba(229,195,122,0.82)' : isMajor ? 'rgba(229,195,122,0.48)' : isMid ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.11)';
      const w = isCardinal ? '1.35' : isMajor ? '1.0' : '0.65';
      ticks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"/>`;
      if (isCardinal) {
        const [dx, dy] = polar(472, deg);
        ticks += star4(dx, dy, 7, 2.1, '#E5C37A', '0.88');
      }
    }

    // 2. Twelve-Palace / Zodiac dividers + Roman numerals
    let zodiac = '';
    for (let i = 0; i < 12; i++) {
      const divDeg = i * 30;
      const midDeg = divDeg + 15;
      const [dx1, dy1] = polar(362, divDeg);
      const [dx2, dy2] = polar(422, divDeg);
      zodiac += `<line x1="${dx1}" y1="${dy1}" x2="${dx2}" y2="${dy2}" stroke="${i % 3 === 0 ? 'rgba(229,195,122,0.52)' : 'rgba(182,139,245,0.28)'}" stroke-width="${i % 3 === 0 ? '1.1' : '0.7'}"/>`;
      const [tx, ty] = polar(392, midDeg);
      const color = i % 3 === 0 ? 'rgba(245,222,168,0.82)' : 'rgba(226,220,248,0.55)';
      zodiac += `<text x="${tx}" y="${ty}" transform="rotate(${midDeg} ${tx} ${ty})" fill="${color}" font-family="'Bricolage Grotesque', Georgia, serif" font-size="13.5" font-weight="500" letter-spacing="0.14em" text-anchor="middle" dominant-baseline="central">${ROMANS[i]}</text>`;
      const [sx, sy] = polar(368, midDeg);
      zodiac += `<circle cx="${sx}" cy="${sy}" r="${i % 3 === 0 ? 2.1 : 1.35}" fill="${i % 3 === 0 ? '#E5C37A' : 'rgba(140,224,240,0.65)'}"/>`;
    }

    // 3. Eight moon phases ring (r = 312)
    let moons = '';
    for (let i = 0; i < 8; i++) {
      const deg = i * 45;
      const [mx, my] = polar(312, deg);
      moons += moonGlyph(mx, my, 9.2, i);
      const [d1x, d1y] = polar(312, deg + 22.5);
      moons += star4(d1x, d1y, 4.2, 1.3, 'rgba(182,139,245,0.68)', '0.75');
    }

    // 4. Sacred geometry hexagram + trine/opposition aspect chords (r = 258)
    const triA = [0, 120, 240].map((d) => polar(256, d).join(',')).join(' ');
    const triB = [60, 180, 300].map((d) => polar(256, d).join(',')).join(' ');
    const sqA = [0, 90, 180, 270].map((d) => polar(256, d).join(',')).join(' ');
    const sqB = [45, 135, 225, 315].map((d) => polar(256, d).join(',')).join(' ');
    let aspectNodes = '';
    for (let i = 0; i < 12; i++) {
      const [ax, ay] = polar(256, i * 30);
      aspectNodes += `<circle cx="${ax}" cy="${ay}" r="${i % 2 === 0 ? 3.2 : 2.1}" fill="${i % 2 === 0 ? '#E5C37A' : '#8CE0F0'}" opacity="${i % 2 === 0 ? '0.88' : '0.7'}"/>`;
    }

    // 5. Inner compass rose ticks (24 fine rays)
    let innerRays = '';
    for (let i = 0; i < 24; i++) {
      const deg = i * 15;
      const [r1x, r1y] = polar(i % 2 === 0 ? 148 : 164, deg);
      const [r2x, r2y] = polar(i % 6 === 0 ? 210 : i % 2 === 0 ? 196 : 186, deg);
      innerRays += `<line x1="${r1x}" y1="${r1y}" x2="${r2x}" y2="${r2y}" stroke="${i % 6 === 0 ? 'rgba(229,195,122,0.58)' : 'rgba(255,255,255,0.18)'}" stroke-width="${i % 6 === 0 ? '1' : '0.6'}"/>`;
    }

    return `
      <div class="celestial-astrolabe" aria-hidden="true">
        <svg class="ast-layer ast-halo" viewBox="-490 -490 980 980" fill="none">
          <defs>
            <radialGradient id="eclipseHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="rgba(229,195,122,0.26)"/>
              <stop offset="28%" stop-color="rgba(182,139,245,0.24)"/>
              <stop offset="56%" stop-color="rgba(116,80,204,0.10)"/>
              <stop offset="100%" stop-color="rgba(20,16,34,0)"/>
            </radialGradient>
            <linearGradient id="armillaryGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="rgba(140,224,240,0.08)"/>
              <stop offset="32%" stop-color="rgba(229,195,122,0.52)"/>
              <stop offset="68%" stop-color="rgba(182,139,245,0.46)"/>
              <stop offset="100%" stop-color="rgba(140,224,240,0.08)"/>
            </linearGradient>
          </defs>
          <circle cx="0" cy="0" r="415" fill="url(#eclipseHalo)"/>
          <g opacity="0.78">
            <ellipse cx="0" cy="0" rx="454" ry="152" transform="rotate(-24)" stroke="url(#armillaryGrad)" stroke-width="1" stroke-dasharray="6 8"/>
            <ellipse cx="0" cy="0" rx="418" ry="126" transform="rotate(28)" stroke="rgba(140,224,240,0.26)" stroke-width="0.8" stroke-dasharray="3 9"/>
          </g>
        </svg>

        <!-- Ring 1: Outer Degree Caliper (CW 150s) -->
        <svg class="ast-layer ast-ring ast-slow-cw" viewBox="-490 -490 980 980" fill="none">
          <defs>
            <linearGradient id="goldHair1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#F6E2AE" stop-opacity="0.88"/>
              <stop offset="48%" stop-color="#E5C37A" stop-opacity="0.38"/>
              <stop offset="100%" stop-color="#9E7DF0" stop-opacity="0.62"/>
            </linearGradient>
          </defs>
          <circle cx="0" cy="0" r="466" stroke="rgba(229,195,122,0.20)" stroke-width="0.7" stroke-dasharray="2 10"/>
          <circle cx="0" cy="0" r="454" stroke="url(#goldHair1)" stroke-width="1.05"/>
          <circle cx="0" cy="0" r="434" stroke="rgba(255,255,255,0.16)" stroke-width="0.65"/>
          ${ticks}
        </svg>

        <!-- Ring 2: Twelve-Palace Roman Zodiac Band (CCW 190s) -->
        <svg class="ast-layer ast-ring ast-zodiac-ccw" viewBox="-490 -490 980 980" fill="none">
          <circle cx="0" cy="0" r="422" stroke="rgba(182,139,245,0.38)" stroke-width="0.9"/>
          <circle cx="0" cy="0" r="362" stroke="rgba(229,195,122,0.32)" stroke-width="0.9"/>
          ${zodiac}
        </svg>

        <!-- Ring 3: Eight Lunar Phases Ring (CW 116s) -->
        <svg class="ast-layer ast-ring ast-moon-cw" viewBox="-490 -490 980 980" fill="none">
          <defs>
            <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="rgba(245,235,205,0.82)"/>
              <stop offset="100%" stop-color="rgba(182,139,245,0)"/>
            </radialGradient>
            <linearGradient id="pearlGrad" x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="55%" stop-color="#E8DCBE"/>
              <stop offset="100%" stop-color="#B9B0D8"/>
            </linearGradient>
          </defs>
          <circle cx="0" cy="0" r="312" stroke="rgba(229,195,122,0.28)" stroke-width="0.75" stroke-dasharray="4 6"/>
          ${moons}
        </svg>

        <!-- Ring 4: Sacred Geometry Aspect Star (CCW 92s, breathing) -->
        <svg class="ast-layer ast-ring ast-aspect-ccw" viewBox="-490 -490 980 980" fill="none">
          <circle cx="0" cy="0" r="256" stroke="rgba(140,224,240,0.30)" stroke-width="0.85"/>
          <polygon points="${triA}" stroke="rgba(229,195,122,0.52)" stroke-width="1.05"/>
          <polygon points="${triB}" stroke="rgba(182,139,245,0.46)" stroke-width="0.95"/>
          <polygon points="${sqA}" stroke="rgba(140,224,240,0.22)" stroke-width="0.7" stroke-dasharray="3 5"/>
          <polygon points="${sqB}" stroke="rgba(255,255,255,0.16)" stroke-width="0.65" stroke-dasharray="2 6"/>
          ${aspectNodes}
        </svg>

        <!-- Ring 5: Inner Vernier & Compass Star (CW 68s) -->
        <svg class="ast-layer ast-ring ast-inner-cw" viewBox="-490 -490 980 980" fill="none">
          <defs>
            <linearGradient id="goldHair" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#F6E2AE" stop-opacity="0.88"/>
              <stop offset="48%" stop-color="#E5C37A" stop-opacity="0.38"/>
              <stop offset="100%" stop-color="#9E7DF0" stop-opacity="0.62"/>
            </linearGradient>
          </defs>
          <circle cx="0" cy="0" r="196" stroke="rgba(229,195,122,0.34)" stroke-width="0.85"/>
          <circle cx="0" cy="0" r="168" stroke="rgba(182,139,245,0.28)" stroke-width="0.7" stroke-dasharray="2 5"/>
          ${innerRays}
          ${star4(0, 0, 56, 8.5, 'url(#goldHair)', '0.58')}
          <circle cx="0" cy="0" r="34" stroke="rgba(229,195,122,0.58)" stroke-width="0.95"/>
        </svg>

        <!-- Static breathing focal crescent core -->
        <svg class="ast-layer ast-core" viewBox="-490 -490 980 980" fill="none">
          <circle cx="0" cy="0" r="118" stroke="rgba(255,255,255,0.10)" stroke-width="0.65"/>
          <path d="M -4 -22 A 22 22 0 1 0 18 14 A 17 17 0 1 1 -4 -22 Z" fill="rgba(245,226,174,0.52)"/>
          <circle cx="0" cy="0" r="3.5" fill="#F6E2AE" opacity="0.92"/>
        </svg>
      </div>
    `;
  }

  function renderStageMarkup() {
    return `
      <div class="celestial-stage" aria-hidden="true">
        <div class="celestial-aurora"></div>
        <div class="celestial-aurora-2"></div>
        <canvas class="celestial-canvas" id="celestial-canvas"></canvas>
        <div class="celestial-astrolabe-wrap" id="celestial-astrolabe-wrap">
          <div class="celestial-astrolabe-tilt" id="celestial-astrolabe-tilt">
            ${buildAstrolabeSvg()}
          </div>
        </div>
        <div class="celestial-vignette"></div>
      </div>
    `;
  }

  // Constellation definitions in normalized [0..1] hero coordinates
  const CONSTELLATIONS = [
    // Northern Dipper / 北斗七星 (Ziwei Doushu heritage — floats cleanly above left headline)
    {
      hue: 'gold',
      nodes: [
        [0.055, 0.145], [0.105, 0.118], [0.156, 0.146], [0.205, 0.188],
        [0.242, 0.242], [0.305, 0.228], [0.288, 0.168]
      ],
      edges: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]],
      speed: 0.16,
      offset: 0.0
    },
    // Subtle lower-left astral bridge curving gently toward scroll cue
    {
      hue: 'cyan',
      nodes: [
        [0.11, 0.785], [0.175, 0.742], [0.245, 0.798], [0.315, 0.76], [0.382, 0.822]
      ],
      edges: [[0,1],[1,2],[2,3],[3,4]],
      speed: 0.12,
      offset: 0.48
    },
    // Right-top crown constellation hugging the astrolabe horizon
    {
      hue: 'violet',
      nodes: [
        [0.525, 0.135], [0.578, 0.088], [0.642, 0.105], [0.708, 0.072],
        [0.775, 0.112], [0.858, 0.095], [0.922, 0.175]
      ],
      edges: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6]],
      speed: 0.14,
      offset: 0.26
    },
    // Far-right evening diamond arc
    {
      hue: 'gold',
      nodes: [
        [0.885, 0.425], [0.945, 0.505], [0.915, 0.635], [0.835, 0.715], [0.768, 0.792]
      ],
      edges: [[0,1],[1,2],[2,3],[3,4]],
      speed: 0.11,
      offset: 0.72
    }
  ];

  // Deterministic pseudo-random so resize never produces jittering layouts
  function mulberry32(a) {
    return function () {
      let t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  let activeCleanup = null;

  function unmount() {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
  }

  function mount(heroEl) {
    unmount();
    if (!heroEl) return;
    const stage = heroEl.querySelector('.celestial-stage');
    const canvas = heroEl.querySelector('#celestial-canvas');
    const astroWrap = heroEl.querySelector('#celestial-astrolabe-wrap');
    const mosaic = heroEl.querySelector('.shop-hero-mosaic');
    const soonCard = heroEl.querySelector('.soon-card');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

    let W = 0, H = 0, DPR = 1;
    let focalX = 0, focalY = 0, focalScale = 1;
    let stars = [];
    let dust = [];
    let shooting = [];
    let nextShootAt = 1.25;
    let rafId = 0;
    let running = true;
    let inView = true;
    let startTime = performance.now();
    let lastTime = startTime;

    // Smooth cursor parallax state (normalized -1..1 + raw px inside hero)
    const ptr = { active: false, tx: 0, ty: 0, x: 0, y: 0, px: -9999, py: -9999 };

    function paletteColor(kind, alpha) {
      if (kind === 'gold') return `rgba(239,205,134,${alpha})`;
      if (kind === 'cyan') return `rgba(140,224,240,${alpha})`;
      if (kind === 'violet') return `rgba(198,162,255,${alpha})`;
      return `rgba(244,245,252,${alpha})`;
    }

    function updateFocalCenter() {
      if (!astroWrap) {
        focalX = W * 0.72;
        focalY = H * 0.46;
        focalScale = Math.min(W, H) / 760;
        return;
      }
      const stageTop = stage.getBoundingClientRect().top;
      const announce = document.querySelector('.shop-announce');
      const barBottom = announce ? announce.getBoundingClientRect().bottom : stageTop;
      if (mosaic) {
        const grid = mosaic.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, window.scrollY / H));
        const centerX = grid.left + grid.width / 2;
        const centerY = grid.top + grid.height / 2 + window.scrollY - stageTop;
        focalX = centerX + (W / 2 - centerX) * progress;
        focalY = centerY + (H / 2 - centerY) * progress;
        astroWrap.style.opacity = 'calc(var(--dial-opacity, 0.92) * ' + (1 - progress * 0.48) + ')';
        astroWrap.style.left = focalX + 'px';
        astroWrap.style.top = focalY + 'px';
      } else if (soonCard) {
        const card = soonCard.getBoundingClientRect();
        focalX = card.left + card.width / 2;
        focalY = card.top + card.height / 2 - stageTop;
        astroWrap.style.opacity = 'var(--dial-opacity, 0.88)';
        astroWrap.style.left = focalX + 'px';
        astroWrap.style.top = focalY + 'px';
      } else {
        focalX = astroWrap.offsetLeft + astroWrap.offsetWidth / 2;
        focalY = astroWrap.offsetTop + astroWrap.offsetHeight / 2;
      }
      // Keep the astrolabe clear of the frosted announcement bar
      const clipTop = Math.max(0, barBottom + 18 - stageTop - (focalY - astroWrap.offsetHeight / 2));
      astroWrap.style.clipPath = clipTop > 0 ? `inset(${clipTop.toFixed(1)}px 0 0 0)` : 'none';
      focalScale = astroWrap.offsetWidth / 980;
    }

    function buildScene() {
      const rand = mulberry32(20261225);
      const isNarrow = W < 760;
      const starCount = isNarrow ? 76 : 152;
      const dustCount = isNarrow ? 12 : 28;

      stars = [];
      for (let i = 0; i < starCount; i++) {
        const layer = i % 10 === 0 ? 3 : i % 3 === 0 ? 2 : 1;
        const rPick = rand();
        const hue = rPick < 0.19 ? 'gold' : rPick < 0.34 ? 'cyan' : rPick < 0.52 ? 'violet' : 'white';
        stars.push({
          x: rand() * W,
          y: rand() * H,
          r: layer === 3 ? 1.55 + rand() * 1.4 : layer === 2 ? 0.9 + rand() * 0.9 : 0.48 + rand() * 0.72,
          depth: layer === 3 ? 0.92 : layer === 2 ? 0.52 : 0.22,
          hue,
          baseAlpha: layer === 3 ? 0.72 : layer === 2 ? 0.52 : 0.34,
          phase: rand() * Math.PI * 2,
          speed: 0.45 + rand() * 1.4,
          flare: layer === 3 || (layer === 2 && rand() > 0.72)
        });
      }

      dust = [];
      for (let i = 0; i < dustCount; i++) {
        dust.push({
          x: rand() * W,
          y: rand() * H,
          r: 0.8 + rand() * 1.65,
          vy: 7 + rand() * 14,
          swayAmp: 8 + rand() * 18,
          swayFreq: 0.35 + rand() * 0.65,
          phase: rand() * Math.PI * 2,
          hue: rand() > 0.38 ? 'gold' : 'cyan',
          alpha: 0.16 + rand() * 0.28
        });
      }
    }

    function resize() {
      const rect = stage.getBoundingClientRect();
      W = Math.max(1, Math.round(rect.width));
      H = Math.max(1, Math.round(rect.height));
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      buildScene();
      updateFocalCenter();
    }

    function drawFourPointStar(x, y, size, alpha, hue) {
      ctx.save();
      ctx.translate(x, y);
      // Soft halo glow
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 2.2);
      g.addColorStop(0, paletteColor(hue, alpha * 0.72));
      g.addColorStop(0.42, paletteColor(hue, alpha * 0.18));
      g.addColorStop(1, paletteColor(hue, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, size * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Slender 4-point tarot flare
      const inner = size * 0.16;
      ctx.fillStyle = paletteColor(hue, Math.min(1, alpha * 1.15));
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(inner, -inner, size, 0);
      ctx.quadraticCurveTo(inner, inner, 0, size);
      ctx.quadraticCurveTo(-inner, inner, -size, 0);
      ctx.quadraticCurveTo(-inner, -inner, 0, -size);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawTiltedOrbits(t, backPass) {
      const cx = focalX;
      const cy = focalY;
      const tracks = [
        { rx: 410 * focalScale, ry: 138 * focalScale, tilt: -0.40, speed: 0.22, p0: 0.4, hue: 'gold', size: 3.1, tail: 0.65 },
        { rx: 356 * focalScale, ry: 112 * focalScale, tilt: 0.49, speed: -0.29, p0: 2.3, hue: 'cyan', size: 2.5, tail: 0.56 },
        { rx: 278 * focalScale, ry: 96 * focalScale, tilt: -0.14, speed: 0.37, p0: 4.1, hue: 'violet', size: 2.2, tail: 0.48 }
      ];

      tracks.forEach((tr) => {
        const cosT = Math.cos(tr.tilt);
        const sinT = Math.sin(tr.tilt);
        const pt = (ang) => {
          const lx = Math.cos(ang) * tr.rx;
          const ly = Math.sin(ang) * tr.ry;
          return { x: cx + lx * cosT - ly * sinT, y: cy + lx * sinT + ly * cosT, depth: Math.sin(ang) };
        };

        // Draw faint orbital curve segment on matching depth pass
        ctx.save();
        ctx.beginPath();
        const segs = 40;
        const startA = backPass ? Math.PI : 0;
        for (let i = 0; i <= segs; i++) {
          const p = pt(startA + (i / segs) * Math.PI);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = paletteColor(tr.hue, backPass ? 0.11 : 0.26);
        ctx.lineWidth = backPass ? 0.75 : 1.05;
        ctx.stroke();

        // Orbiting body + smooth curved starlight tail
        const headAng = tr.p0 + t * tr.speed;
        const head = pt(headAng);
        const isBack = head.depth < 0;
        if (isBack === backPass) {
          const dir = tr.speed > 0 ? -1 : 1;
          const tailSteps = 22;
          for (let i = 0; i < tailSteps; i++) {
            const a0 = headAng + dir * (i / tailSteps) * tr.tail;
            const a1 = headAng + dir * ((i + 1) / tailSteps) * tr.tail;
            const p0 = pt(a0);
            const p1 = pt(a1);
            const f = 1 - i / tailSteps;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = paletteColor(tr.hue, f * f * (backPass ? 0.28 : 0.65));
            ctx.lineWidth = Math.max(0.5, tr.size * 0.9 * f);
            ctx.lineCap = 'round';
            ctx.stroke();
          }
          drawFourPointStar(head.x, head.y, tr.size * (backPass ? 2.4 : 3.4), backPass ? 0.45 : 0.92, tr.hue);
        }
        ctx.restore();
      });
    }

    function drawConstellations(t, pxShift, pyShift) {
      const nodeScreen = [];
      CONSTELLATIONS.forEach((con) => {
        if (W < 760 && con.nodes[0][0] > 0.75) return; // keep small screens airy
        const ox = pxShift * 14;
        const oy = pyShift * 14;
        const pts = con.nodes.map(([nx, ny]) => ({ x: nx * W + ox, y: ny * H + oy }));
        const pulsePos = (t * con.speed + con.offset) % 1;
        const edgeCount = con.edges.length;

        ctx.save();
        con.edges.forEach(([a, b], idx) => {
          const pa = pts[a], pb = pts[b];
          const edgeMid = (idx + 0.5) / edgeCount;
          const dist = Math.abs(pulsePos - edgeMid);
          const wrapDist = Math.min(dist, 1 - dist);
          const energy = Math.max(0, 1 - wrapDist * 4.4);
          const baseA = W < 760 ? 0.10 : 0.14;

          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.strokeStyle = paletteColor(con.hue, baseA + energy * 0.34);
          ctx.lineWidth = 0.75 + energy * 0.65;
          ctx.stroke();

          // Traveling spark along the active edge
          const edgeStart = idx / edgeCount;
          const edgeEnd = (idx + 1) / edgeCount;
          if (pulsePos >= edgeStart && pulsePos <= edgeEnd) {
            const u = (pulsePos - edgeStart) / (edgeEnd - edgeStart);
            const sx = pa.x + (pb.x - pa.x) * u;
            const sy = pa.y + (pb.y - pa.y) * u;
            drawFourPointStar(sx, sy, 4.2, 0.78, con.hue);
          }
        });

        pts.forEach((p, idx) => {
          const twinkle = 0.5 + 0.5 * Math.sin(t * 1.15 + idx * 1.7 + con.offset * 6);
          const r = idx === 0 || idx === 3 ? 5.2 : 3.8;
          drawFourPointStar(p.x, p.y, r + twinkle * 1.6, 0.36 + twinkle * 0.36, con.hue);
          nodeScreen.push({ x: p.x, y: p.y, hue: con.hue });
        });
        ctx.restore();
      });
      return nodeScreen;
    }

    function drawCursorThreads(t, nodes) {
      if (!finePointer || !ptr.active || W < 760) return;
      const maxD = 185;
      ctx.save();
      nodes.forEach((n) => {
        const dx = n.x - ptr.px;
        const dy = n.y - ptr.py;
        const d = Math.hypot(dx, dy);
        if (d < maxD) {
          const a = (1 - d / maxD) * 0.32;
          ctx.beginPath();
          ctx.moveTo(ptr.px, ptr.py);
          ctx.lineTo(n.x, n.y);
          ctx.strokeStyle = paletteColor(n.hue, a);
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      });

      // Delicate rotating compass reticle at cursor
      const r = 16 + Math.sin(t * 2.4) * 1.8;
      const g = ctx.createRadialGradient(ptr.px, ptr.py, 0, ptr.px, ptr.py, 68);
      g.addColorStop(0, 'rgba(229,195,122,0.12)');
      g.addColorStop(0.45, 'rgba(182,139,245,0.06)');
      g.addColorStop(1, 'rgba(182,139,245,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(ptr.px, ptr.py, 68, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(229,195,122,0.22)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.arc(ptr.px, ptr.py, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    function spawnShootingStar(nowSec) {
      const startX = W * (0.15 + Math.random() * 0.58);
      const startY = H * (0.04 + Math.random() * 0.28);
      const speed = 340 + Math.random() * 190;
      const angle = (18 + Math.random() * 18) * (Math.PI / 180);
      shooting.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 120 + Math.random() * 95,
        born: nowSec,
        life: 0.78 + Math.random() * 0.42,
        hue: Math.random() > 0.35 ? 'gold' : 'cyan'
      });
    }

    function drawFrame(nowMs) {
      const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastTime) / 1000));
      lastTime = nowMs;
      const t = (nowMs - startTime) / 1000;

      // Smooth pointer damping
      ptr.x += (ptr.tx - ptr.x) * Math.min(1, dt * 4.2);
      ptr.y += (ptr.ty - ptr.y) * Math.min(1, dt * 4.2);

      // Gentle 3D tilt & parallax on SVG astrolabe


      ctx.clearRect(0, 0, W, H);

      // 1. Back-half of 3D tilted armillary orbits
      drawTiltedOrbits(t, true);

      // 2. Parallax Starfield (3 depth planes)
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const sx = s.x + ptr.x * s.depth * -22;
        const sy = s.y + ptr.y * s.depth * -16;
        const tw = 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
        const a = s.baseAlpha * (0.45 + 0.55 * tw);
        if (s.flare) {
          drawFourPointStar(sx, sy, s.r * (2.6 + tw * 1.45), a, s.hue);
        } else {
          ctx.fillStyle = paletteColor(s.hue, a);
          ctx.beginPath();
          ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3. Signature Constellations + traveling energy pulses
      const conNodes = drawConstellations(t, ptr.x * -1, ptr.y * -1);

      // 4. Front-half of 3D tilted armillary orbits
      drawTiltedOrbits(t, false);

      // 5. Rising ritual stardust embers (星尘)
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        if (!reducedMotion) {
          d.y -= d.vy * dt;
          if (d.y < -12) {
            d.y = H + 12;
            d.x = Math.random() * W;
          }
        }
        const dx = Math.sin(t * d.swayFreq + d.phase) * d.swayAmp + ptr.x * -10;
        const fadeEdge = Math.min(1, d.y / 90) * Math.min(1, (H - d.y) / 90);
        const pulse = 0.55 + 0.45 * Math.sin(t * 1.8 + d.phase);
        const alpha = d.alpha * fadeEdge * pulse;
        if (alpha > 0.01) {
          const g = ctx.createRadialGradient(d.x + dx, d.y, 0, d.x + dx, d.y, d.r * 3.4);
          g.addColorStop(0, paletteColor(d.hue, alpha));
          g.addColorStop(1, paletteColor(d.hue, 0));
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(d.x + dx, d.y, d.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 6. Shooting ephemeris comets
      if (!reducedMotion && t >= nextShootAt) {
        spawnShootingStar(t);
        nextShootAt = t + 3.8 + Math.random() * 3.6;
      }
      for (let i = shooting.length - 1; i >= 0; i--) {
        const st = shooting[i];
        const age = t - st.born;
        if (age >= st.life) { shooting.splice(i, 1); continue; }
        const p = age / st.life;
        const fade = Math.sin(p * Math.PI);
        const hx = st.x + st.vx * age;
        const hy = st.y + st.vy * age;
        const sp = Math.hypot(st.vx, st.vy) || 1;
        const tx = hx - (st.vx / sp) * st.len * (0.65 + 0.35 * fade);
        const ty = hy - (st.vy / sp) * st.len * (0.65 + 0.35 * fade);

        const grad = ctx.createLinearGradient(hx, hy, tx, ty);
        grad.addColorStop(0, paletteColor(st.hue, fade * 0.92));
        grad.addColorStop(0.28, paletteColor('white', fade * 0.45));
        grad.addColorStop(1, paletteColor('violet', 0));
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        drawFourPointStar(hx, hy, 5.8 * fade + 1.5, fade * 0.95, st.hue);
      }

      // 7. Interactive cursor aspect threads
      drawCursorThreads(t, conNodes);
    }

    function loop(nowMs) {
      if (!running || !inView || document.hidden) {
        rafId = 0;
        return;
      }
      drawFrame(nowMs);
      rafId = requestAnimationFrame(loop);
    }

    function ensureLoop() {
      if (reducedMotion || rafId || !running || !inView || document.hidden) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(loop);
    }

    function onMove(e) {
      const r = heroEl.getBoundingClientRect();
      ptr.px = e.clientX - r.left;
      ptr.py = e.clientY - r.top;
      ptr.tx = Math.max(-1, Math.min(1, ((ptr.px / Math.max(1, r.width)) - 0.5) * 2));
      ptr.ty = Math.max(-1, Math.min(1, ((ptr.py / Math.max(1, r.height)) - 0.5) * 2));
      ptr.active = true;
    }
    function onLeave() {
      ptr.active = false;
      ptr.tx = 0;
      ptr.ty = 0;
    }
    function onResize() {
      resize();
      if (reducedMotion) drawFrame(performance.now());
    }
    function onScroll() {
      updateFocalCenter();
      if (reducedMotion) drawFrame(startTime + 2400);
    }
    function onVis() {
      if (document.hidden && rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      else ensureLoop();
    }

    let io = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((entries) => {
        inView = entries.some((en) => en.isIntersecting);
        if (inView) ensureLoop();
        else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      }, { threshold: 0.01 });
      io.observe(stage);
    }

    resize();
    const observer = new ResizeObserver(onResize);
    observer.observe(stage);
    observer.observe(heroEl);
    const innerEl = heroEl.querySelector('.shop-nebula-inner') || soonCard;
    if (innerEl) observer.observe(innerEl);
    if (mosaic) observer.observe(mosaic);
    if (finePointer && !reducedMotion) {
      heroEl.addEventListener('pointermove', onMove, { passive: true });
      heroEl.addEventListener('pointerleave', onLeave, { passive: true });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVis);

    if (reducedMotion) {
      drawFrame(startTime + 2400);
    } else {
      ensureLoop();
    }

    activeCleanup = function () {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      if (io) io.disconnect();
      heroEl.removeEventListener('pointermove', onMove);
      heroEl.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }

  window.Celestial = {
    renderStage: renderStageMarkup,
    mount,
    unmount
  };
})();
