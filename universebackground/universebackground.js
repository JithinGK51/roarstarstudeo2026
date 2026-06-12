/* ROARSTAR — LIVING UNIVERSE ENGINE v4.0 — Stars & nebulae only, no galaxies or black elements */
class UniverseBackground {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.W = this.H = 0; this.scrollY = 0; this.frame = 0;
    this.stars = []; this.nebulae = [];
    this.supernovae = []; this.sparks = [];
    this.resize = this.resize.bind(this); this.animate = this.animate.bind(this); this.onScroll = this.onScroll.bind(this);
    this.init();
  }

  init() {
    this.canvas.id = 'universe-canvas';
    document.body.appendChild(this.canvas);
    document.body.style.background = 'transparent'; document.body.style.backgroundImage = 'none';
    ['about', 'universe', 'movies', 'news'].forEach(id => { const el = document.getElementById(id); if (el) { el.style.background = 'transparent'; el.style.backgroundImage = 'none'; } });

    window.addEventListener('resize', this.resize);
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.resize();
    setInterval(() => this.spawnSupernova(), this.rnd(9000, 18000));
    requestAnimationFrame(this.animate);
  }

  rnd(a, b) { return a + Math.random() * (b - a); }
  ri(a, b) { return Math.floor(this.rnd(a, b)); }

  resize() {
    this.W = this.canvas.width = window.innerWidth;
    this.H = this.canvas.height = window.innerHeight;
    this.buildAll();
  }
  onScroll() { this.scrollY = window.scrollY; }

  buildAll() {
    const W = this.W, H = this.H, D = Math.max(W, H);

    /* ── Stars — dense field ── */
    this.stars = [];
    const sc = Math.floor(W * H / 700); /* 3× denser star field */
    const sp = ['#fff', '#fff', '#fff', '#fff', '#ffeeee', '#ffdddd', 'rgba(255,180,180,.95)', 'rgba(255,220,200,.9)', 'rgba(255,255,255,1)', 'rgba(255,140,140,.9)', 'rgba(255,200,210,.85)', 'rgba(255,160,170,.8)', 'rgba(255,245,245,.95)', 'rgba(240,120,130,.75)'];
    for (let i = 0; i < sc; i++) this.stars.push({
      x: Math.random() * W, y: Math.random() * H * 4,
      s: this.rnd(.3, 2.2), op: Math.random(),
      ts: this.rnd(.005, .018), td: Math.random() > .5 ? 1 : -1,
      col: sp[this.ri(0, sp.length)], dep: this.rnd(.04, .5), giant: Math.random() < .06
    });

    /* ── Nebulae — vivid crimson palette, 10 clouds ── */
    const ncols = [
      'rgba(220,20,40,.68)',
      'rgba(185,10,30,.58)',
      'rgba(245,45,85,.52)',
      'rgba(160,8,25,.62)',
      'rgba(255,65,105,.45)',
      'rgba(200,15,35,.72)',
      'rgba(255,30,70,.48)',
      'rgba(175,5,22,.60)',
      'rgba(230,50,90,.55)',
      'rgba(150,10,28,.65)',
    ];
    this.nebulae = Array.from({ length: 10 }, (_, i) => ({
      bx: W * (i * .2 + .1), by: H * (Math.random() * .6 + .15),
      rx: D * this.rnd(.32, .62), ry: D * this.rnd(.24, .48),
      col: ncols[i], a: Math.random() * 6.28,
      sp: this.rnd(.00012, .00032), or: this.rnd(60, 150),
      ph: Math.random() * 6.28, psp: this.rnd(.0003, .0009), dep: this.rnd(.06, .22)
    }));

    // Galaxies and black holes removed
  }

  /* ── Spawn helpers ── */
  spawnSupernova() {
    const host = this.stars[this.ri(0, this.stars.length)];
    if (!host) return;
    const dy = (host.y - this.scrollY * host.dep + this.H * 4) % (this.H * 4);
    if (dy > this.H) return;
    // Crimson/pink supernova colors
    const cols = ['255,80,100', '220,20,50', '255,120,150', '255,200,200'];
    const c = cols[this.ri(0, cols.length)];
    this.supernovae.push({ x: host.x, y: dy, r: 0, maxR: this.rnd(50, 110), life: 1, dec: .009, col: c });
    for (let i = 0; i < 28; i++) {
      const a = Math.random() * 6.28, spd = this.rnd(1.5, 5.5);
      this.sparks.push({ x: host.x, y: dy, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, life: 1, dec: this.rnd(.015, .028), s: this.rnd(.5, 2.8), col: Math.random() > .5 ? '255,160,160' : '255,255,255' });
    }
    setTimeout(() => this.spawnSupernova(), this.rnd(9000, 18000));
  }

  /* ── Main loop ── */
  animate() {
    this.frame++;
    const { ctx, W, H, scrollY } = this;
    ctx.clearRect(0, 0, W, H);

    /* Base fill — deep crimson instead of near-black */
    ctx.fillStyle = '#1A0308';
    ctx.fillRect(0, 0, W, H);

    /* Ambient crimson base glow — fades to deep crimson (not black) */
    const ambG = ctx.createRadialGradient(W * .5, H * .38, 0, W * .5, H * .38, Math.max(W, H) * .85);
    ambG.addColorStop(0, 'rgba(180,10,28,0.60)');
    ambG.addColorStop(0.38, 'rgba(140,5,18,0.40)');
    ambG.addColorStop(0.70, 'rgba(90,2,12,0.20)');
    ambG.addColorStop(1, 'rgba(26,3,8,0)'); /* fades to deep crimson-transparent, not black */
    ctx.fillStyle = ambG; ctx.fillRect(0, 0, W, H);

    /* Nebulae */
    this.nebulae.forEach(n => {
      n.a += n.sp; n.ph += n.psp;
      const b = 1 + Math.sin(n.ph) * .065;
      const cx = n.bx + Math.cos(n.a) * n.or, cy = n.by + Math.sin(n.a) * n.or - scrollY * n.dep;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(1, (n.ry / n.rx) * b);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, n.rx * b);
      g.addColorStop(0, n.col); g.addColorStop(.5, n.col); g.addColorStop(1, 'rgba(26,3,8,0)'); /* crimson edge, not black */
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, n.rx * b, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    });

    /* Stars */
    this.stars.forEach(s => {
      s.op += s.ts * s.td;
      if (s.op > 1) { s.op = 1; s.td = -1; } if (s.op < .05) { s.op = .05; s.td = 1; }
      const dy = (s.y - scrollY * s.dep + H * 4) % (H * 4);
      if (dy < H) {
        ctx.globalAlpha = s.op;
        if (s.giant) {
          const gg = ctx.createRadialGradient(s.x, dy, 0, s.x, dy, s.s * 5);
          gg.addColorStop(0, s.col);
          gg.addColorStop(1, 'rgba(26,3,8,0)'); /* crimson edge, not black */
          ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(s.x, dy, s.s * 5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = s.col; ctx.beginPath(); ctx.arc(s.x, dy, s.s, 0, Math.PI * 2); ctx.fill();
      }
    });
    ctx.globalAlpha = 1;

    /* Supernovae */
    this.supernovae = this.supernovae.filter(sn => {
      sn.r = sn.maxR * (1 - sn.life); sn.life -= sn.dec; if (sn.life <= 0) return false;
      const a = sn.life * .8; ctx.save(); ctx.globalAlpha = a;
      const g = ctx.createRadialGradient(sn.x, sn.y, sn.r * .4, sn.x, sn.y, sn.r * 1.8);
      g.addColorStop(0, `rgba(${sn.col},${a})`);
      g.addColorStop(1, 'rgba(26,3,8,0)'); /* crimson edge, not black */
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sn.x, sn.y, sn.r * 1.8, 0, Math.PI * 2); ctx.fill();
      if (sn.life > .65) { const ca = (sn.life - .65) * 2.8; ctx.fillStyle = `rgba(255,255,210,${ca})`; ctx.shadowColor = 'rgba(255,255,200,1)'; ctx.shadowBlur = 35; ctx.beginPath(); ctx.arc(sn.x, sn.y, 4, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore(); return true;
    });

    /* Sparks */
    this.sparks = this.sparks.filter(p => {
      p.x += p.vx; p.y += p.vy; p.vx *= .96; p.vy *= .96; p.life -= p.dec; if (p.life <= 0) return false;
      ctx.globalAlpha = p.life; ctx.fillStyle = `rgba(${p.col},1)`; ctx.shadowColor = `rgba(${p.col},.8)`; ctx.shadowBlur = 5;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.s * p.life, 0, Math.PI * 2); ctx.fill(); return true;
    });
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;

    requestAnimationFrame(this.animate);
  }
}

(function () {
  const p = window.location.pathname.toLowerCase();
  if (['/about/', '/universe/', '/movies/', '/news/', '/careers/', '/characters/', '/contact/'].some(s => p.includes(s))) return;
  document.addEventListener('DOMContentLoaded', () => new UniverseBackground());
})();
