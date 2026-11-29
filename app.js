(function () {
  const D = window.INVITACION;
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const F1 = 'decor/fondo-azul-1.jpg', F2 = 'decor/fondo-azul-2.jpg';
  const globos = `<img class="globos izq ani d4" src="decor/globos.png" alt=""><img class="globos der ani d5" src="decor/globos.png" alt="">`;
  const birretes = `<img class="birrete ani d3" src="decor/birrete.png" alt="" style="left:6cqw;top:6cqh;--r:-16deg"><img class="birrete ani d4" src="decor/birrete.png" alt="" style="right:6cqw;top:8cqh;--r:14deg;width:14cqw">`;
  const cara = (cls, fondo, extra, cuerpo) => `<section class="cara ${cls}"><div class="fondo" style="background-image:url(${fondo})"></div>${extra}<div class="cont">${cuerpo}</div></section>`;
  const caras = [];

  // 1 · Portada
  caras.push(cara('portada', F2, globos, `
    <img class="ins ani zoom" src="${esc(D.insignia)}" alt="Insignia">
    <p class="col ani d1">${esc(D.colegio)}</p>
    <h1 class="l1 script oro ani zoom d2">${esc(D.portada.linea1)}</h1>
    <p class="l2 cinzel oro ani d3">${esc(D.portada.linea2)}</p>
    <p class="l3 cinzel oro ani zoom d3">${esc(D.portada.anio)}</p>`));

  // 2 · Apertura
  const A = D.apertura;
  caras.push(cara('apertura', F1, birretes, `
    <p class="quien cinzel oro ani">${esc(A.quien)}</p>
    <p class="anio cinzel oro ani zoom d1">${esc(A.anio)}</p>
    <p class="txt ani d2">${esc(A.texto)}</p>
    <p class="ev script oro ani zoom d3">${esc(A.evento)}</p>`));

  // 3 · Dedicatoria
  const De = D.dedicatoria;
  caras.push(cara('dedicatoria', F2, globos, `
    <h2 class="tit script oro ani zoom">${esc(De.titulo)}</h2>
    <div class="linea ani d1"></div>
    ${De.texto.map((t, k) => `<p class="v ani d${k + 2}">${esc(t)}</p>`).join('')}
    <p class="anio cinzel oro ani zoom d4">${esc(De.anio)}</p>`));

  // 4-8 · Promociones
  D.promociones.forEach((p) => {
    caras.push(cara('promo', F1, '', `
      <p class="et ani">PROMOCIÓN</p>
      <h2 class="nom cinzel oro ani zoom d1${p.nombre.length > 6 ? ' largo' : ''}">${esc(p.nombre)}</h2>
      <div class="marco ani zoom d2"><img src="${esc(p.foto)}" alt="Promoción ${esc(p.nombre)}"></div>
      <p class="salon ani d3">${esc(p.salon)}</p>
      <p class="lema ani d3">«${esc(p.lema)}»</p>
      <p class="anio cinzel oro ani zoom d4">${esc(D.anioPromo)}</p>`));
  });

  // 9 · Evento
  const E = D.evento;
  caras.push(cara('evento', F2, globos, `
    <h2 class="t1 script oro ani zoom">${esc(E.titulo1)}</h2>
    <p class="t2 script oro ani zoom d1">${esc(E.titulo2)}</p>
    <div class="fila ani d2"><span class="ico">📅</span><span class="dia oro">${esc(E.fecha)}</span></div>
    <div class="fila ani d3"><span class="ico">🕥</span><span class="val">${esc(E.hora)}</span></div>
    <div class="fila ani d4"><span class="ico">📍</span><span class="lug">${esc(E.lugar)}</span></div>
    <p class="uni ani d5">${esc(E.nota)}</p>
    <p class="esp script oro ani zoom d6">${esc(E.cierre)}</p>`));

  // 10 · Final
  const Fi = D.final;
  caras.push(cara('final', F1, birretes, `
    ${Fi.texto.map((t, k) => `<p class="f${k < 2 ? ' b' : ''} ani d${k}">${esc(t)}</p>`).join('')}
    <p class="firma script oro ani zoom d4">${esc(Fi.firma)}</p>`));

  $('#caras').innerHTML = caras.join('');
  $('#barras').innerHTML = caras.map(() => '<span><i></i></span>').join('');
  $('#portalIns').src = D.insignia;
  $('#portalCol').textContent = D.colegio;

  const els = [...document.querySelectorAll('.cara')];
  const barras = [...document.querySelectorAll('.barras i')];
  const dur = (D.musica.fin - D.musica.inicio) / els.length;
  let i = 0, t0 = 0, raf = 0, pausa = false;

  function mostrar(n) {
    i = Math.max(0, Math.min(els.length - 1, n));
    els.forEach((e, k) => e.classList.toggle('activa', k === i));
    barras.forEach((b, k) => (b.style.width = k < i ? '100%' : '0'));
    t0 = performance.now();
    if (i === 0 || i === els.length - 2) confeti();
  }
  function bucle(now) {
    if (!pausa) {
      const p = Math.min(1, (now - t0) / (dur * 1000));
      barras[i].style.width = p * 100 + '%';
      if (p >= 1 && i < els.length - 1) mostrar(i + 1);
    } else t0 += 16;
    raf = requestAnimationFrame(bucle);
  }
  $('#zonaDer').onclick = () => mostrar(i + 1);
  $('#zonaIzq').onclick = () => mostrar(i - 1);
  const tarjeta = $('#tarjeta'); let x0 = null;
  tarjeta.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
  tarjeta.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) mostrar(i + (dx < 0 ? 1 : -1)); x0 = null; });
  document.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') mostrar(i + 1); if (e.key === 'ArrowLeft') mostrar(i - 1); });

  // Música por YouTube (no se descarga la canción)
  let yt = null, ytListo = false;
  window.onYouTubeIframeAPIReady = () => {
    yt = new YT.Player('yt', { videoId: D.musica.youtubeId,
      playerVars: { start: D.musica.inicio, end: D.musica.fin, autoplay: 0, controls: 0, playsinline: 1 },
      events: { onReady: () => (ytListo = true) } });
  };
  const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s);

  $('#btnAbrir').onclick = () => {
    $('#portal').classList.add('fuera');
    if (ytListo) { yt.seekTo(D.musica.inicio, true); yt.setVolume(85); yt.playVideo(); }
    mostrar(0); cancelAnimationFrame(raf); raf = requestAnimationFrame(bucle);
  };
  $('#btnSonido').onclick = (e) => {
    if (!ytListo) return; const b = e.currentTarget;
    if (yt.isMuted()) { yt.unMute(); b.classList.remove('mudo'); } else { yt.mute(); b.classList.add('mudo'); }
  };

  function confeti() {
    const c = $('#confeti'), x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
    const col = ['#f6dc8a', '#d4a63a', '#fff3c0', '#dfe6f2'];
    const P = Array.from({ length: 140 }, () => ({ x: Math.random() * c.width, y: -Math.random() * c.height, w: 4 + Math.random() * 6, h: 6 + Math.random() * 8,
      v: 1.5 + Math.random() * 2.5, r: Math.random() * 6, vr: (Math.random() - .5) * .2, c: col[Math.random() * 4 | 0] }));
    let t = 0;
    (function cae() {
      x.clearRect(0, 0, c.width, c.height);
      P.forEach((p) => { p.y += p.v; p.r += p.vr; x.save(); x.translate(p.x + Math.sin(p.y / 30) * 10, p.y); x.rotate(p.r); x.fillStyle = p.c; x.globalAlpha = Math.max(0, 1 - t / 420); x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
      if (++t < 420) requestAnimationFrame(cae); else x.clearRect(0, 0, c.width, c.height);
    })();
  }


  // ===== Escarcha dorada permanente: destellos que titilan, brillo que cae y bokeh =====
  (function escarcha() {
    const c = document.getElementById('escarcha'), x = c.getContext('2d');
    let W = 0, H = 0, dpr = Math.min(2, devicePixelRatio || 1);
    const ajustar = () => { const r = c.getBoundingClientRect(); W = r.width; H = r.height; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
    ajustar(); addEventListener('resize', ajustar);
    const R = (a, b) => a + Math.random() * (b - a);
    const oro = ['255,226,150', '255,240,200', '246,220,138', '255,255,255'];
    const estrellas = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), s: R(.6, 2.2), f: R(.6, 2.2), p: R(0, 6.28), c: oro[Math.random() * 4 | 0] }));
    const polvo = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), s: R(.6, 1.8), v: R(.0006, .0018), d: R(-.0004, .0004), p: R(0, 6.28), c: oro[Math.random() * 4 | 0] }));
    const bokeh = Array.from({ length: 12 }, () => ({ x: Math.random(), y: Math.random(), r: R(18, 55), v: R(.00015, .0004), a: R(.05, .14), p: R(0, 6.28) }));
    function cruz(px, py, r, a, col) {
      const g = x.createRadialGradient(px, py, 0, px, py, r * 3);
      g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`);
      x.fillStyle = g; x.beginPath(); x.arc(px, py, r * 3, 0, 6.28); x.fill();
      x.strokeStyle = `rgba(${col},${a})`; x.lineWidth = Math.max(.6, r * .35);
      x.beginPath(); x.moveTo(px - r * 4, py); x.lineTo(px + r * 4, py); x.moveTo(px, py - r * 4); x.lineTo(px, py + r * 4); x.stroke();
    }
    (function cuadro(t) {
      t /= 1000; x.clearRect(0, 0, W, H);
      bokeh.forEach((b) => { b.y -= b.v; if (b.y < -.1) b.y = 1.1; const px = b.x * W + Math.sin(t * .3 + b.p) * 12, py = b.y * H;
        const g = x.createRadialGradient(px, py, 0, px, py, b.r); g.addColorStop(0, `rgba(255,220,140,${b.a})`); g.addColorStop(1, 'rgba(255,220,140,0)');
        x.fillStyle = g; x.beginPath(); x.arc(px, py, b.r, 0, 6.28); x.fill(); });
      polvo.forEach((q) => { q.y += q.v; q.x += q.d; if (q.y > 1.02) { q.y = -.02; q.x = Math.random(); }
        const a = .35 + .45 * Math.abs(Math.sin(t * 3 + q.p)); x.fillStyle = `rgba(${q.c},${a})`; x.beginPath(); x.arc(q.x * W, q.y * H, q.s, 0, 6.28); x.fill(); });
      estrellas.forEach((e) => { const a = Math.pow(Math.max(0, Math.sin(t * e.f + e.p)), 6); if (a > .02) cruz(e.x * W, e.y * H, e.s, a, e.c); });
      requestAnimationFrame(cuadro);
    })(0);
  })();

  // ===== Fuegos artificiales dorados: arriba y sobre los globos =====
  (function fuegos() {
    const c = document.getElementById('escarcha'), x = c.getContext('2d');
    const chispas = [];
    const R = (a, b) => a + Math.random() * (b - a);
    const cols = ['255,226,150', '255,244,210', '246,200,100', '255,255,255', '230,236,245'];
    function estallido() {
      const r = c.getBoundingClientRect(), W = r.width, H = r.height;
      const zona = Math.random();
      const px = zona < .5 ? R(.12, .88) * W : (zona < .75 ? R(.04, .3) : R(.7, .96)) * W;
      const py = zona < .5 ? R(.04, .14) * H : R(.70, .86) * H;
      const n = 56, col = cols[Math.random() * cols.length | 0], v = R(1.4, 2.4);
      for (let k = 0; k < n; k++) { const ang = k / n * 6.283 + R(-.05, .05), sp = v * R(.75, 1.05);
        chispas.push({ x: px, y: py, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, vida: 1, dec: R(.008, .013), col, px, py }); }
    }
    setInterval(estallido, 900); estallido();
    const pintar = () => {
      for (let k = chispas.length - 1; k >= 0; k--) { const s = chispas[k];
        s.px = s.x; s.py = s.y; s.x += s.vx; s.y += s.vy; s.vy += .018; s.vx *= .985; s.vy *= .985; s.vida -= s.dec;
        if (s.vida <= 0) { chispas.splice(k, 1); continue; }
        const a = s.vida * (.6 + .4 * Math.random());
        x.strokeStyle = `rgba(${s.col},${a})`; x.lineWidth = 1.6; x.beginPath(); x.moveTo(s.px - s.vx * 3, s.py - s.vy * 3); x.lineTo(s.x, s.y); x.stroke();
        x.fillStyle = `rgba(${s.col},${a})`; x.beginPath(); x.arc(s.x, s.y, 1.3, 0, 6.28); x.fill(); }
      requestAnimationFrame(pintar);
    };
    requestAnimationFrame(pintar);
  })();

  const q = new URLSearchParams(location.search).get('cara');
  if (q) { $('#portal').classList.add('fuera'); mostrar(+q - 1); pausa = true; raf = requestAnimationFrame(bucle); }
})();
