(function () {
  const D = window.INVITACION;
  const $ = (s) => document.querySelector(s);
  const caras = [];
  const dur = (D.musica.fin - D.musica.inicio) / 7; // tiempo por cara, al ritmo de la canción
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function foto(src, alt, pie) {
    const dentro = src ? `<img src="${esc(src)}" alt="${esc(alt)}">` : `<div class="vacia">Foto próximamente</div>`;
    return `<div class="foto ani zoom d3">${dentro}${pie ? `<span class="pie">${esc(pie)}</span>` : ''}</div>`;
  }

  // Cara 1 · Portada
  caras.push(`<section class="cara portada">
    <div class="fondo" style="background-image:url(decor/fondo-crema.jpg)"></div>
    <div class="cont">
      <img class="ins ani" src="${esc(D.insignia)}" alt="Insignia">
      <p class="colegio ani d1">${esc(D.colegio)}<small>${esc(D.colegioNombre)}</small></p>
      <h1 class="titulo-p ani zoom d2"><span class="t1">${esc(D.portada.titulo1)}</span><span class="t2 oro-txt">${esc(D.portada.titulo2)}</span>
        <img class="birrete" src="decor/birrete.png" alt=""></h1>
      <p class="frase ani d3">${esc(D.portada.frase)}</p>
      ${foto(D.portada.foto, 'Profesores de la I.E.', D.portada.pieFoto).replace('d3', 'd4')}
    </div></section>`);

  // Caras 2-6 · Salones
  D.salones.forEach((s) => {
    const largo = s.promocion.length > 6 ? ' largo' : '';
    caras.push(`<section class="cara salon">
      <div class="fondo" style="background-image:url(decor/fondo-crema.jpg)"></div>
      <div class="cont">
        <img class="ins ani" src="${esc(D.insignia)}" alt="Insignia">
        <p class="colegio ani d1">${esc(D.colegio)}<small>${esc(D.colegioNombre)}</small></p>
        <p class="promo-et ani d1">PROMOCIÓN</p>
        <div class="promo-wrap ani zoom d2"><img class="laurel" src="decor/laurel.png" alt=""><span class="promo-nombre oro-txt${largo}">${esc(s.promocion)}</span></div>
        <div class="cinta ani d3"><span>${esc(s.salon)}</span></div>
        <p class="lema ani d3">${esc(D.lemaSalon)}</p>
        ${foto(s.foto, 'Estudiantes de ' + s.salon, '').replace('d3', 'd4')}
      </div>
      <img class="pergamino ani d5" src="decor/pergamino.png" alt=""></section>`);
  });

  // Cara 7 · Invitación
  const I = D.invitacion;
  caras.push(`<section class="cara final verde">
    <div class="fondo" style="background-image:url(decor/fondo-verde.jpg)"></div>
    <img class="birrete2 ani d2" src="decor/birrete.png" alt="">
    <div class="cont">
      <img class="ins ani" src="${esc(D.insignia)}" alt="Insignia">
      <p class="intro ani d1">${esc(I.intro)}</p>
      <h2 class="evento oro-txt ani zoom d2">${esc(I.evento)}</h2>
      <div class="datos">
        <div class="dato ani d3"><b>FECHA</b><span>${esc(I.fecha)}</span></div>
        <div class="dato ani d3"><b>HORA</b><span>${esc(I.hora)}</span></div>
        <div class="dato ancho ani d4"><b>LUGAR</b><span>${esc(I.lugar)}</span></div>
      </div>
      <p class="uniforme ani d5">${esc(I.nota)}</p>
      <div class="chips ani d5">${D.salones.map((s) => `<span>${esc(s.promocion)}</span>`).join('')}</div>
      <p class="cierre ani d6">${esc(I.cierre)}</p>
    </div></section>`);

  $('#caras').innerHTML = caras.join('');
  $('#barras').innerHTML = caras.map(() => '<span><i></i></span>').join('');
  $('#portalIns').src = D.insignia;
  $('#portalCol').textContent = `${D.colegio} ${D.colegioNombre}`;

  const els = [...document.querySelectorAll('.cara')];
  const barras = [...document.querySelectorAll('.barras i')];
  const tarjeta = $('#tarjeta');
  let i = 0, t0 = 0, raf = 0, pausa = false;

  function mostrar(n) {
    i = Math.max(0, Math.min(els.length - 1, n));
    els.forEach((e, k) => e.classList.toggle('activa', k === i));
    barras.forEach((b, k) => (b.style.width = k < i ? '100%' : '0'));
    tarjeta.classList.toggle('verde', i === els.length - 1);
    t0 = performance.now();
    if (i === els.length - 1) confeti();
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
  let x0 = null;
  tarjeta.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
  tarjeta.addEventListener('touchend', (e) => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) mostrar(i + (dx < 0 ? 1 : -1)); x0 = null;
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') mostrar(i + 1); if (e.key === 'ArrowLeft') mostrar(i - 1); });

  // Música por YouTube (no se descarga la canción)
  let yt = null, ytListo = false;
  window.onYouTubeIframeAPIReady = () => {
    yt = new YT.Player('yt', {
      videoId: D.musica.youtubeId,
      playerVars: { start: D.musica.inicio, end: D.musica.fin, autoplay: 0, controls: 0, playsinline: 1 },
      events: { onReady: () => (ytListo = true) }
    });
  };
  const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s);

  $('#btnAbrir').onclick = () => {
    $('#portal').classList.add('fuera');
    if (ytListo) { yt.seekTo(D.musica.inicio, true); yt.setVolume(85); yt.playVideo(); }
    mostrar(0); cancelAnimationFrame(raf); raf = requestAnimationFrame(bucle);
  };
  $('#btnSonido').onclick = (e) => {
    if (!ytListo) return;
    const b = e.currentTarget;
    if (yt.isMuted()) { yt.unMute(); b.classList.remove('mudo'); } else { yt.mute(); b.classList.add('mudo'); }
  };

  // Confeti dorado al llegar a la invitación
  function confeti() {
    const c = $('#confeti'), x = c.getContext('2d');
    c.width = innerWidth; c.height = innerHeight;
    const col = ['#f1d27a', '#c99a2e', '#fff1b8', '#0f7a52'];
    const P = Array.from({ length: 140 }, () => ({ x: Math.random() * c.width, y: -Math.random() * c.height, w: 4 + Math.random() * 6, h: 6 + Math.random() * 8,
      v: 1.5 + Math.random() * 2.5, r: Math.random() * 6, vr: (Math.random() - .5) * .2, c: col[Math.random() * 4 | 0] }));
    let t = 0;
    (function cae() {
      x.clearRect(0, 0, c.width, c.height);
      P.forEach((p) => { p.y += p.v; p.r += p.vr; x.save(); x.translate(p.x + Math.sin(p.y / 30) * 10, p.y); x.rotate(p.r); x.fillStyle = p.c; x.globalAlpha = Math.max(0, 1 - t / 420); x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
      if (++t < 420) requestAnimationFrame(cae); else x.clearRect(0, 0, c.width, c.height);
    })();
  }

  // Vista previa sin portal: index.html?cara=3 abre directamente una cara (útil para revisar)
  const q = new URLSearchParams(location.search).get('cara');
  if (q) { $('#portal').classList.add('fuera'); mostrar(+q - 1); pausa = true; raf = requestAnimationFrame(bucle); }
})();
