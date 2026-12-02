/* Pitch Gebrim MKT — motor da apresentação animada
   Controles: → / espaço / clique = avançar · ← = voltar · F = tela cheia · B = tela preta
              I = painel de ensaio (tempo e fala) · R = repetir slide · Home = início          */
(() => {
  'use strict';
  const K = 1920 / 1440;               // pontos do PDF -> pixels do Canva (1920x1080)
  const TXT = window.PITCH_TEXT || {};
  const stage = document.getElementById('stage');

  /* ---------- utilidades de DOM ---------- */
  function el(tag, cls, parent, style) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (style) Object.assign(e.style, style);
    if (parent) parent.appendChild(e);
    return e;
  }
  const px = v => v + 'px';
  function box(e, x, y, w, h) { Object.assign(e.style, { left: px(x), top: px(y), width: px(w), height: px(h) }); return e; }
  const SVGNS = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs, parent) {
    const e = document.createElementNS(SVGNS, tag);
    for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  /* ---------- texto vetorial ---------- */
  const defsFeitos = {};
  function garantirDefs(n) {
    if (defsFeitos[n] || !TXT[n]) return;
    const s = svg('svg', { width: 0, height: 0, style: 'position:absolute;left:0;top:0' }, document.body);
    const d = svg('defs', {}, s);
    for (const h in TXT[n].glyphs) svg('path', { id: `t${n}-${h}`, d: TXT[n].glyphs[h] }, d);
    defsFeitos[n] = true;
  }
  function usos(n, gs, parent) {
    for (const g of gs) {
      svg('use', { href: `#t${n}-${g[0]}`, transform: `matrix(${g[1]} ${g[2]} ${g[3]} ${g[4]} ${g[5]} ${g[6]})`, fill: g[7] }, parent);
    }
  }
  // Linha de texto (palavras animáveis). Retorna {el, words:[{el,inner,t}], box:{x,y,w,h}}
  function linha(n, li, parent, o = {}) {
    garantirDefs(n);
    const L = TXT[n].lines[li];
    const [x0, y0, x1, y1] = L.b, h = y1 - y0;
    const pT = h * (o.padT ?? 0.42), pB = h * (o.padB ?? 0.5), pX = h * (o.padX ?? 0.35);
    const bx = [x0 - pX, y0 - pT, x1 + pX, y1 + pB];
    const ln = box(el('div', 'ln', parent), bx[0] * K, bx[1] * K, (bx[2] - bx[0]) * K, (bx[3] - bx[1]) * K);
    const words = [];
    L.w.forEach((w, i) => {
      const prev = L.w[i - 1], next = L.w[i + 1];
      const wx0 = prev ? (prev.b[2] + w.b[0]) / 2 : bx[0];
      const wx1 = next ? (w.b[2] + next.b[0]) / 2 : bx[2];
      const we = box(el('div', 'w' + (o.livre ? ' livre' : ''), ln), (wx0 - bx[0]) * K, 0, (wx1 - wx0) * K, (bx[3] - bx[1]) * K);
      const wi = el('div', 'wi', we);
      const s = svg('svg', { viewBox: `${wx0} ${bx[1]} ${wx1 - wx0} ${bx[3] - bx[1]}`, width: (wx1 - wx0) * K, height: (bx[3] - bx[1]) * K, preserveAspectRatio: 'none' }, wi);
      usos(n, w.g, s);
      words.push({ el: we, inner: wi, t: w.t, left: (wx0 - bx[0]) * K, tb: { x: w.b[0] * K, y: w.b[1] * K, w: (w.b[2] - w.b[0]) * K, h: (w.b[3] - w.b[1]) * K } });
    });
    return { el: ln, words, box: { x: bx[0] * K, y: bx[1] * K, w: (bx[2] - bx[0]) * K, h: (bx[3] - bx[1]) * K }, tb: { x: x0 * K, y: y0 * K, w: (x1 - x0) * K, h: (y1 - y0) * K } };
  }
  // Camada com todos os glifos de uma ou mais fontes (usada no logotipo).
  // A caixa de recorte é calculada a partir dos próprios glifos (+ margem em px).
  function camadaFonte(n, fontes, parent, margem = 14) {
    garantirDefs(n);
    const wrap = el('div', 'camada', parent);
    const inner = el('div', 'wi', wrap);
    const s = svg('svg', { viewBox: '0 0 1440 810', width: 1920, height: 1080 }, inner);
    const g = svg('g', {}, s);
    const set = new Set(fontes.map(String));
    for (const L of TXT[n].lines) for (const w of L.w) usos(n, w.g.filter(gg => set.has(gg[0].split('-')[1])), g);
    let bb = null;
    try { bb = g.getBBox(); } catch (e) {}
    if (bb && bb.width) {
      const r = [bb.x * K - margem, bb.y * K - margem, bb.width * K + 2 * margem, bb.height * K + 2 * margem];
      box(wrap, r[0], r[1], r[2], r[3]); wrap.style.overflow = 'hidden';
      box(inner, -r[0], -r[1], 1920, 1080);
      return { el: wrap, inner, caixa: { x: r[0], y: r[1], w: r[2], h: r[3] } };
    }
    return { el: wrap, inner, caixa: { x: 0, y: 0, w: 1920, h: 1080 } };
  }

  /* ---------- reposicionar textos originais (2ª rodada de direção de arte) ---------- */
  // move uma linha inteira: o canto superior esquerdo do texto vai para (x, y), com escala s
  function posicionar(ln, x, y, s = 1) {
    const ox = ln.tb.x - ln.box.x, oy = ln.tb.y - ln.box.y;
    gsap.set(ln.el, { x: x - ln.tb.x, y: y - ln.tb.y, scale: s, transformOrigin: `${ox}px ${oy}px` });
    return ln;
  }
  // move uma palavra isolada da linha para (x, y), com escala s
  function moverPalavra(ln, i, x, y, s = 1) {
    const w = ln.words[i];
    const ox = w.tb.x - (ln.box.x + w.left), oy = w.tb.y - ln.box.y;
    gsap.set(w.el, { x: x - w.tb.x, y: y - w.tb.y, scale: s, transformOrigin: `${ox}px ${oy}px` });
    return w;
  }
  // rótulos e numerais novos (fontes da marca: Open Sans e Times New Roman itálico)
  function texto(parent, conteudo, o = {}) {
    const t = el('div', 'txt ' + (o.cls || ''), parent);
    t.textContent = conteudo;
    Object.assign(t.style, { left: px(o.x || 0), top: px(o.y || 0) });
    if (o.estilo) Object.assign(t.style, o.estilo);
    return t;
  }

  /* ---------- mídia ---------- */
  function foto(parent, x, y, w, h, src, o = {}) {
    const f = box(el('div', 'ph' + (o.contem ? ' contem' : ''), parent), x, y, w, h);
    const inner = el('div', 'in', f);
    const im = el('img', '', inner); im.src = src; im.alt = ''; im.decoding = 'async'; im.draggable = false;
    if (o.pos) im.style.objectPosition = o.pos;
    return { el: f, inner, img: im };
  }
  function video(parent, src, o = {}) {
    const v = el('video', '', parent);
    v.src = src; v.preload = 'auto'; v.playsInline = true; v.muted = !o.som; v.loop = !!o.loop;
    v.setAttribute('playsinline', ''); if (!o.som) v.setAttribute('muted', '');
    if (o.poster) v.poster = o.poster;
    return v;
  }
  function janela(parent, x, y, w, h, o = {}) {
    const j = box(el('div', 'janela', parent), x, y, w, h);
    const barra = el('div', 'barra', j);
    const bolas = el('div', 'bolas', barra); el('i', '', bolas); el('i', '', bolas); el('i', '', bolas);
    let url = null;
    if (o.url && window.PITCH_CONFIG.mostrarEnderecoNaJanela) { url = el('div', 'url', barra); url.textContent = o.url; }
    const conteudo = el('div', 'conteudo', j);
    return { el: j, barra, url, conteudo };
  }

  /* ---------- presets de movimento ---------- */
  const A = {
    subir(tl, words, t, o = {}) { // palavras sobem de dentro da máscara
      return tl.fromTo(words.map(w => w.inner || w), { yPercent: o.de ?? 108 }, { yPercent: 0, duration: o.d ?? 1.0, ease: o.ease || 'expo.out', stagger: o.s ?? 0.07 }, t);
    },
    foco(tl, words, t, o = {}) { // "puxada de foco": desfocado -> nítido
      return tl.fromTo(words.map(w => w.inner || w), { opacity: 0, filter: `blur(${o.blur ?? 14}px)`, y: o.y ?? 0 }, { opacity: 1, filter: 'blur(0px)', y: 0, duration: o.d ?? 1.1, ease: o.ease || 'power2.out', stagger: o.s ?? 0.08, clearProps: 'filter' }, t);
    },
    surgir(tl, els, t, o = {}) {
      return tl.fromTo(els, { opacity: 0, y: o.y ?? 16, x: o.x ?? 0 }, { opacity: 1, y: 0, x: 0, duration: o.d ?? 0.8, ease: o.ease || 'power3.out', stagger: o.s ?? 0.08 }, t);
    },
    rotulo(tl, line, t) { // rótulo pequeno no canto: revela da esquerda para a direita
      return tl.fromTo(line.el, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'power2.inOut' }, t);
    },
    foto(tl, ph, t, dir = 'cima', o = {}) { // revelação de fotografia por cortina + leve assentamento
      const de = { cima: 'inset(100% 0% 0% 0%)', baixo: 'inset(0% 0% 100% 0%)', esq: 'inset(0% 0% 0% 100%)', dir: 'inset(0% 100% 0% 0%)', centro: 'inset(50% 0% 50% 0%)', meio: 'inset(0% 50% 0% 50%)' }[dir];
      tl.fromTo(ph.el, { clipPath: de }, { clipPath: 'inset(0% 0% 0% 0%)', duration: o.d ?? 1.15, ease: o.ease || 'power3.inOut' }, t);
      tl.fromTo(ph.inner, { scale: o.escala ?? 1.07 }, { scale: 1, duration: (o.d ?? 1.15) + 0.9, ease: 'power2.out' }, t);
      return tl;
    },
  };

  /* ---------- motor ---------- */
  const P = window.PITCH = { defs: [], slides: [], cur: -1, el, box, svg, linha, camadaFonte, foto, video, janela, A, K, px, posicionar, moverPalavra, texto };
  P.def = (n, spec) => { P.defs[n - 1] = spec; };

  function construir(i) {
    if (P.slides[i]) return P.slides[i];
    const def = P.defs[i];
    const root = el('div', 'slide', stage, { background: def.fundo || '#F2E8DF' });
    root.dataset.n = i + 1;
    const tl = gsap.timeline({ paused: true });
    const ctx = { i, root, tl, def, batidas: [], videos: [], estado: 'parado', tw: null };
    ctx.batida = (t, tipo = 'auto', nome) => { ctx.batidas.push({ t, tipo, nome }); tl.addLabel(nome || ('b' + ctx.batidas.length), t); return t; };
    ctx.video = (v, t0, o = {}) => { ctx.videos.push({ v, t0, fim: o.fim }); tl.call(() => tocar(ctx, v), null, t0); };
    def.montar(ctx, tl, P);
    ctx.batidas.sort((a, b) => a.t - b.t);
    if (tl.duration() < 0.05) tl.to({}, { duration: 0.05 });
    tl.progress(0);
    P.slides[i] = ctx;
    return ctx;
  }
  function tocar(ctx, v) {
    if (P.slides[P.cur] !== ctx || ctx.estado === 'renderizando') return;
    try { v.currentTime = Math.max(0, ctx.tl.time() - (ctx.videos.find(x => x.v === v) || { t0: 0 }).t0); } catch (e) {}
    const p = v.play(); if (p && p.catch) p.catch(() => {});
  }
  function sincronizarVideos(ctx, tocando) {
    const t = ctx.tl.time();
    for (const { v, t0 } of ctx.videos) {
      const local = t - t0;
      if (local < 0) { v.pause(); try { v.currentTime = 0; } catch (e) {} continue; }
      const dur = isFinite(v.duration) ? v.duration : 1e9;
      if (local >= dur - 0.05) { v.pause(); try { v.currentTime = Math.max(0, dur - 0.04); } catch (e) {} continue; }
      try { v.currentTime = local; } catch (e) {}
      if (tocando) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause();
    }
  }
  function pararVideos(ctx) { for (const { v } of ctx.videos) v.pause(); (ctx.def.aoSair || (() => {}))(ctx); }

  // toca do tempo atual até a próxima batida de clique (ou até o fim)
  function tocarSegmento(ctx) {
    const t = ctx.tl.time();
    const pausa = ctx.batidas.find(b => b.tipo === 'clique' && b.t > t + 0.01);
    // para um instante ANTES da batida de clique, para que nada marcado nela (ex.: o documentário) dispare sozinho
    const alvo = pausa ? pausa.t - 0.004 : ctx.tl.duration();
    if (ctx.tw) ctx.tw.kill();
    ctx.estado = 'tocando';
    ctx.tw = ctx.tl.tweenFromTo(t, alvo, { ease: 'none', onComplete: () => { ctx.estado = 'espera'; ctx.tw = null; } });
  }

  let transicao = null;
  function irPara(i, o = {}) {
    if (i < 0 || i >= P.defs.length) return;
    if (transicao) { transicao.progress(1); transicao = null; }
    const de = P.slides[P.cur];
    const para = construir(i);
    if (de && de !== para) { if (de.tw) de.tw.kill(); pararVideos(de); }
    P.cur = i;
    stage.querySelectorAll('.slide').forEach(s => { s.style.zIndex = 1; });
    if (de) de.root.style.zIndex = 2;
    para.root.style.zIndex = 3;
    para.root.classList.add('on');
    gsap.set(para.root, { opacity: 1, clearProps: 'clipPath' });

    if (o.final) {               // voltar: mostra o estado final do slide, sem animação
      const tf = para.def.tempoFinal ? para.def.tempoFinal(para) : para.tl.duration();
      if (para.tw) para.tw.kill();
      para.tl.seek(tf, true); para.estado = 'espera';
      for (const { v, t0 } of para.videos) {          // vídeos: último quadro (ou em loop), nunca um quadro de transição
        if (tf < t0) { v.pause(); try { v.currentTime = 0; } catch (e) {} }
        else if (v.loop) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
        else { v.pause(); const fimV = () => { try { v.currentTime = Math.max(0, v.duration - 0.05); } catch (e) {} }; if (isFinite(v.duration)) fimV(); else v.addEventListener('loadedmetadata', fimV, { once: true }); }
      }
      if (de && de !== para) de.root.classList.remove('on');
      atualizarInfo(); prepararProximo(i);
      return;
    }
    if (para.tw) para.tw.kill();
    para.tl.seek(0, true);
    sincronizarVideos(para, false);

    const tipo = de ? (para.def.entrada || 'fade') : 'corte';
    const fim = () => { if (de && de !== para) { de.root.classList.remove('on'); gsap.set(de.root, { opacity: 1, clearProps: 'clipPath' }); } transicao = null; };
    if (tipo === 'corte') { fim(); }
    else if (tipo === 'cortina') {
      transicao = gsap.fromTo(para.root, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, ease: 'power3.inOut', onComplete: fim });
    } else if (tipo === 'preto') {
      transicao = gsap.timeline({ onComplete: fim })
        .set(para.root, { opacity: 0 })
        .to(de.root, { opacity: 0, duration: 0.5, ease: 'power1.in' })
        .to(para.root, { opacity: 1, duration: 0.9, ease: 'power1.out' }, '+=0.05');
    } else { // fade
      transicao = gsap.fromTo(para.root, { opacity: 0 }, { opacity: 1, duration: 0.55, ease: 'power1.inOut', onComplete: fim });
    }
    // primeira batida de clique em t=0 => espera (ex.: abertura)
    const inicioEspera = para.batidas.find(b => b.tipo === 'clique' && b.t <= 0.001);
    if (inicioEspera) { para.estado = 'espera'; }
    else gsap.delayedCall(tipo === 'preto' ? 0.55 : 0, () => { if (P.slides[P.cur] === para) tocarSegmento(para); });
    atualizarInfo(); prepararProximo(i);
  }

  function avancar() {
    if (aviso.style.display === 'block') { aviso.style.display = 'none'; return; }
    if (transicao) { transicao.progress(1); return; }
    const ctx = P.slides[P.cur];
    if (!ctx) return irPara(0);
    if (ctx.def.trava && ctx.def.trava(ctx)) return;           // proteção (ex.: documentário tocando)
    iniciarRelogio();
    const t = ctx.tl.time(), dur = ctx.tl.duration();
    if (ctx.estado === 'espera') {
      if (t < dur - 0.01) { tocarSegmento(ctx); sincronizarVideos(ctx, true); return; }
      return irPara(P.cur + 1);
    }
    // tocando: pula para a próxima batida
    const prox = ctx.batidas.find(b => b.t > t + 0.05);
    if (prox) {
      if (ctx.tw) ctx.tw.kill();
      if (prox.tipo === 'clique') {          // completa a animação e espera no ponto de clique
        ctx.tl.seek(prox.t - 0.004, false); ctx.estado = 'espera'; sincronizarVideos(ctx, true);
      } else {
        ctx.tl.seek(prox.t, false); sincronizarVideos(ctx, true); tocarSegmento(ctx);
      }
      return;
    }
    irPara(P.cur + 1);
  }
  function voltar() {
    if (transicao) { transicao.progress(1); }
    if (P.cur > 0) irPara(P.cur - 1, { final: true });
  }
  function repetir() { if (P.cur >= 0) { const c = P.slides[P.cur]; c.tl.seek(0, true); sincronizarVideos(c, false); const ini = c.batidas.find(b => b.tipo === 'clique' && b.t <= 0.001); if (ini) c.estado = 'espera'; else tocarSegmento(c); } }

  function prepararProximo(i) {
    setTimeout(() => {
      for (const j of [i + 1, i + 2]) if (P.defs[j] && !P.slides[j]) {
        const c = construir(j);
        c.root.querySelectorAll('img').forEach(im => { if (im.decode) im.decode().catch(() => {}); });
      }
    }, 350);
  }

  /* ---------- escala do palco ---------- */
  function ajustar() {
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `translate(${(innerWidth - 1920 * s) / 2}px, ${(innerHeight - 1080 * s) / 2}px) scale(${s})`;
  }
  addEventListener('resize', ajustar); ajustar();

  /* ---------- painel de ensaio ---------- */
  const preto = el('div', '', document.body); preto.id = 'preto';
  const info = el('div', '', document.body); info.id = 'info';
  const aviso = el('div', '', document.body); aviso.id = 'aviso';
  let t0 = null;
  function iniciarRelogio() { if (t0 === null) t0 = performance.now(); }
  function mmss(ms) { const s = Math.floor(ms / 1000); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  function atualizarInfo() {
    if (info.style.display !== 'block') return;
    const d = P.defs[P.cur] || {};
    info.innerHTML = `<div class="tempo">${t0 === null ? '00:00' : mmss(performance.now() - t0)} <span style="font-size:15px;font-weight:400;opacity:.7">/ meta 05:00</span></div>
      <div><b>Slide ${P.cur + 1} de ${P.defs.length}</b> · ${d.titulo || ''} · etapa ${d.etapa || '-'} do roteiro</div>
      <div class="fala">${d.fala || ''}</div>
      <div class="teclas">→ espaço clique: avançar · ←: voltar · F: tela cheia · B: tela preta · R: repetir slide · I: fechar este painel</div>`;
  }
  setInterval(atualizarInfo, 500);

  /* ---------- controles ---------- */
  addEventListener('keydown', e => {
    // passadores costumam enviar F5 ("iniciar apresentação"): em vez de recarregar a página, entra em tela cheia
    if (e.key === 'F5') { e.preventDefault(); if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); return; }
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter', 'n', 'N'].includes(k)) { e.preventDefault(); avancar(); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); voltar(); }
    else if (k === 'f' || k === 'F') { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); else document.exitFullscreen(); }
    else if (k === 'b' || k === 'B' || k === '.') { preto.style.display = preto.style.display === 'block' ? 'none' : 'block'; }
    else if (k === 'i' || k === 'I') { info.style.display = info.style.display === 'block' ? 'none' : 'block'; atualizarInfo(); }
    else if (k === 'r' || k === 'R') { repetir(); }
    else if (k === 'Home') { irPara(0); }
    else if (k === 'End') { irPara(P.defs.length - 1, { final: true }); }
  });
  stage.addEventListener('click', () => avancar());
  let ocioso;
  addEventListener('mousemove', () => { document.body.classList.remove('sem-cursor'); clearTimeout(ocioso); ocioso = setTimeout(() => document.body.classList.add('sem-cursor'), 1600); });

  P.avancar = avancar; P.voltar = voltar; P.irPara = irPara; P.construir = construir; P.sincronizarVideos = sincronizarVideos;
  P.mostrarAviso = (txt, ms = 2200) => { aviso.textContent = txt; aviso.style.display = 'block'; clearTimeout(P._av); P._av = setTimeout(() => aviso.style.display = 'none', ms); };

  /* ---------- modo de renderização (exportar vídeos por slide) ---------- */
  P.render = {
    preparar(i) { const c = construir(i); if (P.cur >= 0 && P.slides[P.cur] && P.slides[P.cur] !== c) { pararVideos(P.slides[P.cur]); P.slides[P.cur].root.classList.remove('on'); } P.cur = i; c.estado = 'renderizando'; if (c.tw) c.tw.kill(); c.root.classList.add('on'); gsap.set(c.root, { opacity: 1, clearProps: 'clipPath' }); c.tl.seek(0, true); for (const { v } of c.videos) v.pause(); return { dur: c.tl.duration(), videos: c.videos.map(x => ({ t0: x.t0, d: x.v.duration })) }; },
    async quadro(i, t) {
      const c = P.slides[i]; c.tl.seek(t, false);
      const espera = [];
      for (const { v, t0 } of c.videos) {
        const local = Math.min(Math.max(0, t - t0), (v.duration || 1e9) - 0.04);
        if (Math.abs(v.currentTime - local) > 0.001) espera.push(new Promise(r => { v.addEventListener('seeked', r, { once: true }); v.currentTime = local; }));
      }
      await Promise.all(espera);
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    },
  };

  window.addEventListener('load', () => {
    if (location.hash.startsWith('#render')) return;   // usado só para exportar vídeos
    irPara(0);
  });
})();
