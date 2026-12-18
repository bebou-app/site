// Lightweight lofi canvas previews for each Bebou app.
// Advances strictly by real elapsed time so 60 Hz and 120 Hz screens run at the same speed.
(() => {
  const canvases = [...document.querySelectorAll('canvas[data-preview]')];
  if (!canvases.length) return;

  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Set(canvases);

  function sizeCanvas(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return null;
    const pw = Math.round(w * dpr);
    const ph = Math.round(h * dpr);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    return { w, h, dpr };
  }

  function drawShipping(canvas, t, isDark) {
    const dim = sizeCanvas(canvas);
    if (!dim) return;
    const { w, h, dpr } = dim;
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    // Perspective floor grid
    ctx.strokeStyle = isDark ? '#32343A' : '#D5D8DE';
    ctx.lineWidth = 1;
    const horizon = h * 0.62;
    for (let i = -5; i <= 5; i++) {
      ctx.beginPath();
      ctx.moveTo(w * 0.5 + i * (w * 0.06), horizon);
      ctx.lineTo(w * 0.5 + i * (w * 0.17), h);
      ctx.stroke();
    }
    for (let j = 0; j < 4; j++) {
      const y = horizon + Math.pow(j / 3, 1.5) * (h - horizon);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const cx = w * 0.5;
    const cy = h * 0.52 + Math.sin(t * 1.8) * 4;
    const bw = Math.min(w * 0.5, 220);
    const bh = Math.min(h * 0.44, 126);

    // Soft ground shadow
    ctx.fillStyle = isDark ? 'rgba(0, 0, 0, 0.35)' : 'rgba(43, 26, 16, 0.08)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + bh * 0.68, bw * 0.56, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Inner parcel silhouette
    ctx.fillStyle = isDark ? '#6D543D' : '#D5B084';
    ctx.beginPath();
    ctx.roundRect(cx - bw * 0.34, cy - bh * 0.32, bw * 0.68, bh * 0.64, 7);
    ctx.fill();

    // Translucent film grid wrapping the parcel
    const cols = 12;
    const rows = 7;
    const pts = [];
    for (let r = 0; r <= rows; r++) {
      const row = [];
      for (let c = 0; c <= cols; c++) {
        const u = c / cols - 0.5;
        const v = r / rows - 0.5;
        const edge = Math.max(Math.abs(u), Math.abs(v));
        const flutter = edge > 0.32 ? Math.sin(t * 3.1 + c * 0.7 + r * 0.9) * 3.5 * (edge - 0.25) : 0;
        const pinch = 1 - Math.abs(v) * 0.14;
        const x = cx + u * bw * 1.12 * pinch + flutter * 0.5;
        const y = cy + v * bh * 1.1 + flutter;
        row.push([x, y]);
      }
      pts.push(row);
    }

    ctx.fillStyle = isDark ? 'rgba(241, 231, 245, 0.22)' : 'rgba(255, 255, 255, 0.68)';
    ctx.beginPath();
    pts[0].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    for (let r = 1; r <= rows; r++) ctx.lineTo(pts[r][cols][0], pts[r][cols][1]);
    for (let c = cols - 1; c >= 0; c--) ctx.lineTo(pts[rows][c][0], pts[rows][c][1]);
    for (let r = rows - 1; r >= 0; r--) ctx.lineTo(pts[r][0][0], pts[r][0][1]);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = isDark ? 'rgba(255, 126, 167, 0.55)' : 'rgba(196, 44, 97, 0.38)';
    ctx.lineWidth = 1;
    for (let r = 0; r <= rows; r++) {
      ctx.beginPath();
      pts[r].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    }
    for (let c = 0; c <= cols; c++) {
      ctx.beginPath();
      for (let r = 0; r <= rows; r++) {
        const [x, y] = pts[r][c];
        r ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
    }

    // Sun-yellow adhesive flap line
    ctx.strokeStyle = '#FFD23F';
    ctx.lineWidth = 3;
    ctx.beginPath();
    pts[1].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();

    ctx.restore();
  }

  function drawPiggy(canvas, t, isDark) {
    const dim = sizeCanvas(canvas);
    if (!dim) return;
    const { w, h, dpr } = dim;
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const padL = 26;
    const padR = 22;
    const padT = 54;
    const padB = 28;
    const cw = w - padL - padR;
    const ch = h - padT - padB;

    // Horizontal guide lines
    ctx.strokeStyle = isDark ? '#2E2A32' : '#E2DBE6';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 3; i++) {
      const y = padT + (ch * i) / 3;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(w - padR, y);
      ctx.stroke();
    }

    const n = 90;
    const progress = 0.25 + 0.75 * ((t * 0.16) % 1);
    const count = Math.max(4, Math.floor(n * progress));

    function valueAt(idx, mult, wobble) {
      const x = idx / (n - 1);
      const crash1 = Math.exp(-Math.pow((x - 0.36) / 0.055, 2)) * 0.22;
      const crash2 = Math.exp(-Math.pow((x - 0.62) / 0.04, 2)) * 0.14;
      return Math.max(0.02, Math.pow(x, 1.55) * mult - crash1 - crash2 + Math.sin(idx * 0.45 + wobble) * 0.025);
    }

    // Regular investing (blue)
    ctx.strokeStyle = isDark ? '#3987E5' : '#2A78D6';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    let lastX = padL;
    for (let i = 0; i < count; i++) {
      const x = padL + (i / (n - 1)) * cw;
      const y = padT + ch - valueAt(i, 0.88, 0) * ch;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      lastX = x;
    }
    ctx.stroke();

    // Moving average rule (green)
    ctx.strokeStyle = isDark ? '#199E70' : '#1BAF7A';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    let lastY = padT + ch;
    for (let i = 0; i < count; i++) {
      const x = padL + (i / (n - 1)) * cw;
      const y = padT + ch - valueAt(i, 0.96, 1.1) * ch;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      lastY = y;
    }
    ctx.stroke();

    // Paid-in baseline (dashed)
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDark ? '#7B6D78' : '#A1919B';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(padL, padT + ch * 0.95);
    ctx.lineTo(lastX, padT + ch * (0.95 - (count / n) * 0.38));
    ctx.stroke();
    ctx.setLineDash([]);

    // Active end point
    ctx.fillStyle = isDark ? '#199E70' : '#1BAF7A';
    ctx.beginPath();
    ctx.arc(lastX, lastY, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Live value readout
    const val = Math.round(12000 + Math.pow(count / n, 1.55) * 284000);
    ctx.fillStyle = isDark ? '#F7EEF2' : '#2B1A10';
    ctx.font = '700 20px ui-rounded, "SF Pro Rounded", system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('€' + val.toLocaleString('en-US'), w - padR, 33);

    ctx.restore();
  }

  function drawTopo(canvas, t, isDark) {
    const dim = sizeCanvas(canvas);
    if (!dim) return;
    const { w, h, dpr } = dim;
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    // Subtle dot grid
    ctx.fillStyle = isDark ? '#2B2F3A' : '#DADCE4';
    const step = 18;
    for (let gx = step; gx < w; gx += step) {
      for (let gy = step; gy < h; gy += step) {
        ctx.fillRect(gx - 0.7, gy - 0.7, 1.4, 1.4);
      }
    }

    // Dashed group container on the right half
    const gx = w * 0.36;
    const gy = h * 0.14;
    const gw = w * 0.56;
    const gh = h * 0.72;
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(30, 35, 48, 0.72)' : 'rgba(245, 245, 250, 0.85)';
    ctx.strokeStyle = isDark ? '#3B445A' : '#C5C6D2';
    ctx.lineWidth = 1.15;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.roundRect(gx, gy, gw, gh, 10);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Five gently breathing topology nodes
    const nodes = [
      { x: w * 0.18, y: h * 0.5 + Math.sin(t * 1.4) * 3.5, anchor: true, col: '#D97706' },
      { x: w * 0.50 + Math.cos(t * 1.1) * 2.5, y: h * 0.34 + Math.sin(t * 1.6) * 2.5, anchor: false, col: '#326CE5' },
      { x: w * 0.50 + Math.sin(t * 1.2) * 2.5, y: h * 0.68 + Math.cos(t * 1.3) * 2.5, anchor: false, col: '#0284C7' },
      { x: w * 0.78 + Math.cos(t * 1.5) * 2.5, y: h * 0.36 + Math.sin(t * 1.2) * 2.5, anchor: false, col: '#0F766E' },
      { x: w * 0.78 + Math.sin(t * 1.3) * 2.5, y: h * 0.68 + Math.cos(t * 1.4) * 2.5, anchor: false, col: '#7C3AED' },
    ];
    const links = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4]];

    // Crisp 90-degree step links + animated pulses
    const edgeStroke = isDark ? '#64748B' : '#52525B';
    const pulseCol = isDark ? '#FF7EA7' : '#C42C61';
    for (let i = 0; i < links.length; i++) {
      const a = nodes[links[i][0]];
      const b = nodes[links[i][1]];
      const mx = (a.x + b.x) * 0.5;
      ctx.strokeStyle = edgeStroke;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(mx, a.y);
      ctx.lineTo(mx, b.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      // Traveling signal dot along orthogonal path
      const u = (t * 0.42 + i * 0.23) % 1;
      const s1 = Math.abs(mx - a.x);
      const s2 = Math.abs(b.y - a.y);
      const s3 = Math.abs(b.x - mx);
      const tot = s1 + s2 + s3 || 1;
      const d = u * tot;
      let px, py;
      if (d <= s1) {
        px = a.x + (mx - a.x) * (d / (s1 || 1));
        py = a.y;
      } else if (d <= s1 + s2) {
        px = mx;
        py = a.y + (b.y - a.y) * ((d - s1) / (s2 || 1));
      } else {
        px = mx + (b.x - mx) * ((d - s1 - s2) / (s3 || 1));
        py = b.y;
      }
      ctx.fillStyle = pulseCol;
      ctx.beginPath();
      ctx.arc(px, py, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Bento node cards
    const nw = Math.min(54, w * 0.16);
    const nh = 24;
    for (const nd of nodes) {
      ctx.fillStyle = nd.anchor
        ? (isDark ? '#F1F5F9' : '#18181B')
        : (isDark ? '#161B26' : '#FFFFFF');
      ctx.strokeStyle = nd.anchor
        ? (isDark ? '#F1F5F9' : '#18181B')
        : (isDark ? '#323C50' : '#27272A');
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(nd.x - nw * 0.5, nd.y - nh * 0.5, nw, nh, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = nd.col;
      ctx.beginPath();
      ctx.roundRect(nd.x - nw * 0.5 + 5, nd.y - 5, 10, 10, 3);
      ctx.fill();

      ctx.fillStyle = nd.anchor
        ? (isDark ? '#334155' : '#D4D4D8')
        : (isDark ? '#94A3B8' : '#71717A');
      ctx.fillRect(nd.x - nw * 0.5 + 19, nd.y - 3, nw - 26, 2.5);
      ctx.globalAlpha = 0.55;
      ctx.fillRect(nd.x - nw * 0.5 + 19, nd.y + 2, (nw - 26) * 0.65, 2);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }

  function drawMotion(canvas, t, isDark) {
    const dim = sizeCanvas(canvas);
    if (!dim) return;
    const { w, h, dpr } = dim;
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    // Subtle dot grid
    ctx.fillStyle = isDark ? '#2B2F3A' : '#DCDCE4';
    const step = 18;
    for (let y = 14; y < h - 38; y += step) {
      for (let x = 14; x < w - 14; x += step) {
        ctx.beginPath();
        ctx.arc(x, y, 1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const cycle = (t * 0.32) % 1;
    const zoom = 1 + 0.16 * Math.sin(cycle * Math.PI);
    const padX = 24;
    const padTop = 18;
    const stageH = h - 54;
    const stageW = w - padX * 2;

    // Framed motion stage with gentle camera zoom
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(padX, padTop, stageW, stageH, 10);
    ctx.clip();

    ctx.translate(padX + stageW * 0.5, padTop + stageH * 0.5);
    ctx.scale(zoom, zoom);
    ctx.translate(-(padX + stageW * 0.5), -(padTop + stageH * 0.5));

    // Left dark anchor bento card
    const cardW = stageW * 0.46;
    const cardH = stageH * 0.72;
    const cx0 = padX + 12;
    const cy0 = padTop + (stageH - cardH) * 0.5;
    ctx.fillStyle = isDark ? '#F1F5F9' : '#18181B';
    ctx.beginPath();
    ctx.roundRect(cx0, cy0, cardW, cardH, 8);
    ctx.fill();

    // Spring curve inside dark card
    ctx.strokeStyle = '#FFD23F';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    const pts = 24;
    const prog = Math.min(1, cycle * 1.45);
    for (let i = 0; i <= pts; i++) {
      const u = i / pts;
      if (u > prog) break;
      const sx = cx0 + 10 + u * (cardW - 20);
      const springY = 1 - Math.exp(-4.5 * u) * Math.cos(10 * u);
      const sy = cy0 + cardH - 14 - springY * (cardH * 0.52);
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    // Right light bento card
    const rx0 = cx0 + cardW + 10;
    const rw = stageW - cardW - 34;
    ctx.fillStyle = isDark ? '#232734' : '#FFFFFF';
    ctx.strokeStyle = isDark ? '#383E52' : '#E2E4EC';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(rx0, cy0, rw, cardH, 8);
    ctx.fill();
    ctx.stroke();

    // Animated bars inside right card
    const barColors = ['#A1A1AA', '#C42C61', '#17754A'];
    for (let i = 0; i < 3; i++) {
      const by = cy0 + 16 + i * 20;
      const bw = Math.max(8, (rw - 24) * (0.35 + 0.55 * Math.min(1, prog * (1.2 - i * 0.18))) * (i === 2 ? 0.32 : 1 - i * 0.2));
      ctx.fillStyle = barColors[i];
      ctx.beginPath();
      ctx.roundRect(rx0 + 12, by, bw, 7, 3.5);
      ctx.fill();
    }

    // Synthetic cursor gliding across the stage
    const curX = cx0 + cardW * 0.35 + Math.sin(cycle * Math.PI) * (stageW * 0.42);
    const curY = cy0 + cardH * 0.65 - Math.sin(cycle * Math.PI * 2) * 14;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(curX, curY);
    ctx.lineTo(curX, curY + 13);
    ctx.lineTo(curX + 4, curY + 10);
    ctx.lineTo(curX + 10, curY + 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();

    // Timeline scrubber track at bottom
    const trackY = h - 20;
    ctx.fillStyle = isDark ? '#2A212C' : '#E8DCEB';
    ctx.beginPath();
    ctx.roundRect(padX, trackY, stageW, 5, 2.5);
    ctx.fill();
    ctx.fillStyle = '#D3336A';
    ctx.beginPath();
    ctx.roundRect(padX, trackY, stageW * cycle, 5, 2.5);
    ctx.fill();
    ctx.fillStyle = '#FFD23F';
    ctx.beginPath();
    ctx.arc(padX + stageW * cycle, trackY + 2.5, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  const drawers = { shipping: drawShipping, piggy: drawPiggy, diagrams: drawTopo, motion: drawMotion };

  let simTime = 4.6;
  let last = 0;
  let raf = 0;

  function drawAll(t) {
    const isDark = darkQuery.matches;
    for (const c of canvases) {
      if (!visible.has(c)) continue;
      drawers[c.dataset.preview]?.(c, t, isDark);
    }
  }

  function frame(now) {
    if (!last) last = now;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    simTime += dt;
    drawAll(simTime);
    if (!reducedQuery.matches && visible.size > 0) {
      raf = requestAnimationFrame(frame);
    } else {
      raf = 0;
    }
  }

  function start() {
    if (reducedQuery.matches) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      drawAll(simTime);
      return;
    }
    if (!raf && visible.size > 0) {
      last = 0;
      raf = requestAnimationFrame(frame);
    }
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        start();
      },
      { threshold: 0.05 },
    );
    canvases.forEach((c) => io.observe(c));
  }

  darkQuery.addEventListener('change', () => drawAll(simTime));
  reducedQuery.addEventListener('change', start);
  window.addEventListener('resize', () => drawAll(simTime));

  drawAll(simTime);
  start();
})();
