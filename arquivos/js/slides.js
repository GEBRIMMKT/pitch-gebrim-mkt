/* Pitch Gebrim MKT — coreografia de cada slide.
   Tempos em segundos a partir da entrada do slide. "batida" = momento-chave:
   'auto' acontece sozinho; 'clique' espera você avançar. Um clique durante uma
   animação pula direto para a próxima batida.                                   */
(() => {
  const P = window.PITCH, A = P.A, CFG = window.PITCH_CONFIG;
  const IMG = 'arquivos/img/', VID = 'arquivos/video/';
  const BEGE = '#F2E8DF', PRETO = '#000000', AREIA = '#DCC8B8';

  /* ===== 01 · PÉ NA PORTA — só a fotografia de abertura ===== */
  P.def(1, {
    titulo: 'Pé na porta', etapa: 1, fundo: BEGE,
    fala: 'Você já parou para pensar em quantas funções uma pessoa precisa assumir para manter o próprio negócio funcionando? E, no meio de tudo isso, quem cuida da imagem e da comunicação desse negócio?',
    montar(c, tl) {
      const W = 1500, H = W * 932 / 1400;
      const ph = P.foto(c.root, (1920 - W) / 2, (1080 - H) / 2, W, H, IMG + 's01_foto.jpg');
      if (CFG.slide1MostrarRotulo) A.rotulo(tl, P.linha(1, 0, c.root), 0.9);
      c.batida(0, 'clique', 'abertura');                 // a tela começa só com o bege
      A.foto(tl, ph, 0.02, 'centro', { d: 1.6, escala: 1.06 });
    },
  });

  /* ===== 02 · O PROBLEMA ===== */
  P.def(2, {
    titulo: 'O problema', etapa: 2, fundo: PRETO, entrada: 'cortina',
    fala: 'Quem empreende precisa cuidar dos clientes, administrar o negócio, organizar a equipe e ainda encontrar tempo para produzir conteúdo e divulgar seus serviços. Muitas vezes, a comunicação acaba ficando em segundo plano, não porque ela não seja importante, mas porque falta tempo ou alguém que possa assumir essa parte.',
    montar(c, tl) {
      const bg = P.foto(c.root, 0, 0, 1920, 1080, IMG + 's02_fundo.jpg');
      tl.fromTo(bg.inner, { scale: 1.06 }, { scale: 1, duration: 2.4, ease: 'power2.out' }, 0);
      A.rotulo(tl, P.linha(2, 0, c.root), 0.75);
      const l1 = P.linha(2, 1, c.root), l2 = P.linha(2, 2, c.root);
      const [atender, administrar, criar] = l1.words, [conteudo, divulgar] = l2.words;
      const entra = (ws, t) => tl.fromTo(ws.map(w => w.inner), { yPercent: 100, filter: 'blur(5px)' }, { yPercent: 0, filter: 'blur(0px)', duration: 0.95, ease: 'expo.out', stagger: 0.14 }, t);
      // cada palavra entra junto com a função citada na fala
      entra([atender], c.batida(1.5));
      entra([administrar], c.batida(3.0));
      entra([criar, conteudo], c.batida(5.7));
      entra([divulgar], c.batida(7.6));
      if (CFG.slide2SegundoPlano) {     // "a comunicação acaba ficando em segundo plano"
        tl.to([criar.el, conteudo.el, divulgar.el], { opacity: 0.36, duration: 1.4, ease: 'power2.inOut' }, c.batida(12.3));
      }
    },
  });

  /* ===== 03 · A CONSEQUÊNCIA ===== */
  P.def(3, {
    titulo: 'A consequência', etapa: 3, fundo: BEGE, entrada: 'cortina',
    fala: 'E o problema é que, muitas vezes, a empresa tem uma estrutura muito boa, profissionais qualificados e serviços bem executados, mas não consegue mostrar tudo isso da mesma forma no digital. A pessoa pode fazer um excelente trabalho, mas também precisa saber apresentá-lo.',
    montar(c, tl) {
      A.rotulo(tl, P.linha(3, 0, c.root), 0.8);
      const l1 = P.linha(3, 1, c.root, { livre: true }), l2 = P.linha(3, 2, c.root, { livre: true });
      // 2ª rodada: filete curto acima da frase (mesmo recurso editorial do Diferencial)
      const marca = P.box(P.el('div', 'fio', c.root, { transformOrigin: '50% 50%' }), 960 - 44, l1.tb.y - 46, 88, 2);
      tl.fromTo(marca, { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: 'power2.inOut' }, 0.7);
      // "puxada de foco": a frase entra em foco, como uma lente ajustando
      A.foco(tl, l1.words, 0.95, { s: 0.09, d: 1.25, blur: 16 });
      A.foco(tl, l2.words, c.batida(1.85), { s: 0.12, d: 1.35, blur: 16 });
    },
  });

  /* ===== 04 / 15 · LOGOTIPO + CÂMERA ===== */
  function camera(root) {
    const f = P.box(P.el('div', 'ph', root), 1004.85, 0, 915.15, 1080);
    const inner = P.el('div', 'in', f);
    const im = P.el('img', '', inner); im.src = IMG + 'camera.webp'; im.alt = ''; im.draggable = false;
    P.box(im, 0, -110.32, 1950.35, 1300.64); im.style.objectFit = 'fill';
    return { el: f, inner };
  }
  function logo(n, root) {
    // fontes do PDF: 0 = "l" · 1 = "mkt." · 2 = LAILA GEBRIM · 3 = CRIAÇÃO & MARKETING · 4/5 = "gebrim" (contorno + traço)
    return {
      l: P.camadaFonte(n, [0], root, 18),
      mkt: P.camadaFonte(n, [1], root, 16),
      gebrim: P.camadaFonte(n, [4, 5], root, 16),
      nome: P.camadaFonte(n, [2], root, 8),
      area: P.camadaFonte(n, [3], root, 8),
    };
  }
  P.def(4, {
    titulo: 'Apresentação da marca', etapa: 4, fundo: BEGE, entrada: 'fade',
    fala: 'Eu sou a Laila Gebrim e foi pensando nessa necessidade que comecei a desenvolver a Gebrim MKT, minha marca de criação e marketing, com foco principalmente na produção audiovisual. A proposta é ajudar marcas, empresas e profissionais a comunicarem melhor o que fazem através de conteúdos visuais.',
    montar(c, tl) {
      const cam = camera(c.root);
      const L = logo(4, c.root);
      A.rotulo(tl, P.linha(4, 0, c.root), 0.35);
      // a câmera entra em quadro, como se fosse erguida
      tl.fromTo(cam.inner, { x: 260, opacity: 0, rotation: -2.5, transformOrigin: '100% 100%' }, { x: 0, opacity: 1, rotation: 0, duration: 1.7, ease: 'expo.out' }, 0.25);
      // o "l" é traçado de baixo para cima
      tl.fromTo(L.l.el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'power3.inOut' }, 0.7);
      // "mkt." sobe de dentro da máscara
      tl.fromTo(L.mkt.inner, { y: L.mkt.caixa.h }, { y: 0, duration: 1.1, ease: 'expo.out' }, 1.25);
      // "gebrim" é escrito da esquerda para a direita
      tl.fromTo(L.gebrim.el, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.35, ease: 'power1.inOut' }, 1.9);
      // assinatura
      tl.fromTo([L.nome.inner, L.area.inner], { x: 26, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.14 }, 2.75);
    },
  });

  /* ===== 05 · PÚBLICO ===== */
  P.def(5, {
    titulo: 'Público', etapa: 5, fundo: BEGE, entrada: 'fade',
    fala: 'Meu público inclui principalmente empresas e profissionais que querem investir na própria imagem e melhorar sua presença digital, mas também pessoas que buscam produções audiovisuais para eventos e projetos pessoais. Tenho uma proximidade maior com o mercado da beleza, mas minha marca não fica limitada a esse segmento.',
    montar(c, tl) {
      // 2ª rodada: índice editorial à esquerda (01–04) + mosaico de fotos à direita.
      // Cada público é uma linha do índice e chega junto com a sua fotografia.
      A.rotulo(tl, P.linha(5, 0, c.root), 0.4);
      const tit = P.linha(5, 1, c.root);
      const fotos = [   // [x, y, w, h, arquivo, direção da revelação]
        [760, 120, 330, 410, 's05_marcas.jpg', 'cima'],          // Marcas: identidade da Go Zurc
        [1110, 120, 690, 410, 's05_empresas.jpg', 'esq'],        // Empresas: estande da Zen Head
        [760, 550, 520, 410, 's05_profissionais.jpg', 'dir'],    // Profissionais: Rayo palestrando
        [1300, 550, 500, 410, 's05_pessoas.jpg', 'cima'],        // Pessoas: equipe no evento
      ];
      const X = 196, Y0 = 296, PASSO = 124;
      fotos.forEach((f, i) => {
        const y = Y0 + i * PASSO;
        P.moverPalavra(tit, i, X, y);
        const num = P.texto(c.root, String(i + 1).padStart(2, '0'), { cls: 'num', x: 120, y: y + 22, estilo: { opacity: 0.55 } });
        const fio = P.box(P.el('div', 'fio', c.root, { opacity: 0.16, transformOrigin: '0 50%' }), 120, y + 104, 560, 1);
        const ph = P.foto(c.root, f[0], f[1], f[2], f[3], IMG + f[4]);
        const t = 0.6 + i * 0.62;
        A.foto(tl, ph, t, f[5], { d: 1.2 });
        tl.fromTo(num, { opacity: 0, y: 12 }, { opacity: 0.55, y: 0, duration: 0.7, ease: 'power3.out' }, t);
        A.subir(tl, [tit.words[i]], t + 0.08, { d: 1.0 });
        tl.fromTo(fio, { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power2.inOut' }, t + 0.2);
      });
    },
  });

  /* ===== 06 · SOLUÇÃO E PUV ===== */
  P.def(6, {
    titulo: 'Solução e PUV', etapa: 6, fundo: PRETO, entrada: 'cortina',
    fala: 'Na Gebrim MKT, minha proposta é entender primeiro o que o cliente precisa e o que ele quer transmitir. A partir disso, desenvolvo uma produção de acordo com o objetivo de cada projeto, pensando nas imagens, nos movimentos, na edição e na forma como aquele conteúdo será apresentado. Assim, o cliente conta com alguém responsável pela produção e ganha mais tempo para se dedicar ao próprio negócio.',
    montar(c, tl) {
      // 2ª rodada: tríptico. Três fotografias do mesmo ensaio, numeradas, ligadas por uma
      // única linha de processo (Entender → Planejar → Produzir), que cresce a cada etapa.
      A.rotulo(tl, P.linha(6, 0, c.root), 0.6);
      const COL = [165, 725, 1285], W = 470, H = 640, Y = 132, LINHA = 820;
      const fotos = ['s06_entender.jpg', 's06_planejar.jpg', 's06_produzir.jpg'].map((f, i) => P.foto(c.root, COL[i], Y, W, H, IMG + f));
      const base = P.box(P.el('div', 'fio', c.root, { background: BEGE, opacity: 0.18 }), COL[0], LINHA, COL[2] + W - COL[0], 1);
      const linhaAtiva = P.box(P.el('div', 'fio', c.root, { background: BEGE, opacity: 0.85, transformOrigin: '0 50%' }), COL[0], LINHA, COL[2] + W - COL[0], 1.5);
      const pontos = COL.map(x => P.box(P.el('div', 'abs', c.root, { background: BEGE, borderRadius: '50%' }), x - 5, LINHA - 4.5, 10, 10));
      const nums = COL.map((x, i) => P.texto(c.root, String(i + 1).padStart(2, '0'), { cls: 'num', x: x + 22, y: LINHA - 38, estilo: { color: BEGE, opacity: 0.7 } }));
      const palavras = [1, 2, 3].map((li, i) => P.posicionar(P.linha(6, li, c.root), COL[i], LINHA + 30, 0.8));
      const total = COL[2] + W - COL[0];
      const alvo = [(COL[1] - COL[0]) / total, (COL[2] - COL[0]) / total, 1];
      tl.fromTo(base, { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0.5);
      gsap.set(linhaAtiva, { scaleX: 0 });
      const passo = (i, t) => {
        A.foto(tl, fotos[i], t, 'cima', { d: 1.2 });
        tl.fromTo(pontos[i], { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(2)' }, t + 0.25);
        tl.fromTo(nums[i], { opacity: 0, y: 10 }, { opacity: 0.7, y: 0, duration: 0.6, ease: 'power3.out' }, t + 0.3);
        A.subir(tl, palavras[i].words, t + 0.35, { d: 1.0 });
        tl.to(linhaAtiva, { scaleX: alvo[i], duration: 1.1, ease: 'power2.inOut' }, t + 0.5);
      };
      passo(0, c.batida(0.8));     // Entender
      passo(1, c.batida(6.0));     // Planejar
      passo(2, c.batida(10.4));    // Produzir
    },
  });

  /* ===== 07 · SERVIÇOS E PORTFÓLIO ===== */
  P.def(7, {
    titulo: 'Serviços e portfólio', etapa: 7, fundo: BEGE, entrada: 'cortina',
    fala: 'Hoje, minha marca oferece produções audiovisuais para diferentes necessidades: vídeos institucionais, cobertura de eventos e conteúdos para redes sociais. Essas produções podem ser pontuais ou recorrentes, como quando uma empresa precisa de vários conteúdos ao longo do mês.',
    montar(c, tl) {
      A.rotulo(tl, P.linha(7, 0, c.root), 0.6);
      const ls = [1, 2, 3, 4].map(i => P.linha(7, i, c.root));
      {   // 2ª rodada: lista na mesma margem dos outros slides, um pouco menor, para dar respiro à janela
        const E7 = 0.84, gy0 = ls[0].tb.y, gy1 = ls[3].tb.y + ls[3].tb.h, gc = (gy0 + gy1) / 2;
        ls.forEach(l => P.posicionar(l, 120 + (l.tb.x - ls[0].tb.x) * E7, 540 + (l.tb.y - gc) * E7, E7));
      }
      A.subir(tl, ls[0].words, 0.7, { s: 0.07 });
      // janela com a navegação real do site (lailagebrim.site), maior que na 1ª versão
      const J = P.janela(c.root, 960, 248, 880, 584, { url: 'lailagebrim.site' });
      const v = P.video(J.conteudo, VID + 's07_site_navegacao.mp4');
      const tJ = c.batida(1.7);
      tl.fromTo(J.el, { opacity: 0, y: 46, scale: 0.965 }, { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'expo.out' }, tJ);
      const tV = tJ + 0.55;
      c.video(v, tV);
      A.subir(tl, ls[1].words, c.batida(3.8), { s: 0.07 });
      A.subir(tl, ls[2].words, c.batida(5.1));
      A.subir(tl, ls[3].words, c.batida(6.3), { s: 0.06 });
      if (J.url) {
        const rotas = [[0, 'lailagebrim.site'], [1.6, 'lailagebrim.site/work'], [5.2, 'lailagebrim.site/hair-congress'], [8.7, 'lailagebrim.site/videografia']];
        tl.eventCallback('onUpdate', () => { const t = tl.time() - tV; let u = rotas[0][1]; for (const [tt, uu] of rotas) if (t >= tt) u = uu; if (J.url.textContent !== u) J.url.textContent = u; });
      }
      tl.to({}, { duration: 0.1 }, 7.6);
    },
  });

  /* ===== 08 · PROCESSO DE PRODUÇÃO ===== */
  P.def(8, {
    titulo: 'Processo de produção', etapa: 8, fundo: BEGE, entrada: 'fade',
    fala: 'O processo começa com uma conversa para entender o cliente e suas necessidades. Depois, organizo o planejamento, realizo a captação e faço a edição do material. Cada etapa é pensada de acordo com o que foi combinado, para que o resultado final esteja alinhado com o objetivo da produção.',
    tempoFinal: c => c.tl.duration(),
    montar(c, tl) {
      const R = c.root;
      A.rotulo(tl, P.linha(8, 0, R), 0.35);
      const grupo = P.el('div', 'fill', R);
      const ln = P.linha(8, 1, grupo);
      const W = ln.words, etapas = [W[0], W[2], W[4], W[6], W[8]], setas = [W[1], W[3], W[5], W[7]];
      const cy = ln.tb.y + ln.tb.h / 2;

      // ---- 0. a linha do processo se forma
      A.subir(tl, etapas, 0.45, { s: 0.16, d: 0.95 });
      tl.fromTo(setas.map(s => s.inner), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.45, ease: 'power2.out', stagger: 0.16 }, 0.7);
      const ativa = (k, t) => {
        etapas.forEach((e, j) => tl.to(e.el, { opacity: j === k ? 1 : (j < k ? 0.5 : 0.2), duration: 0.5, ease: 'power1.inOut' }, t));
        setas.forEach((s, j) => tl.to(s.el, { opacity: j < k ? 0.5 : 0.2, duration: 0.5, ease: 'power1.inOut' }, t));
      };

      // ---- elementos do palco (todos reais: fotos da Laila, documentário e galeria Alboom)
      const B = { x: 500, y: 268, w: 560, h: 683 };                       // briefing
      const cel = (i, j) => ({ x: 420 + j * 368, y: 300 + i * 342, w: 344, h: 318 }); // planejamento (3x2)
      const C = { x: 410, y: 300, w: 1100, h: 619 };                      // captação (visor 16:9)
      const M = { x: 610, y: 262, w: 700, h: 394 };                       // edição (monitor)
      const E = { x: 430, y: 262, w: 1060, h: 697 };                      // entrega (janela)
      const setR = (e, r) => P.box(e, r.x, r.y, r.w, r.h);

      // quadro persistente: atravessa todas as etapas, mudando de função
      const Q = setR(P.el('div', 'quadro', R), B);
      const imB = P.el('img', '', Q); imB.src = IMG + 's08_briefing2.jpg';   // 2ª rodada: iPad com o portfólio (a mesa P&B foi para o Diferencial)
      const imC = P.el('img', '', Q, { opacity: 0 }); imC.src = IMG + 's08_captacao.jpg';
      const vE = P.video(Q, VID + 's08_edicao_trecho.mp4'); vE.style.opacity = 0;

      // balões da conversa (primeiro contato)
      const balao = (x, y, cor, corPts, cauda) => {
        const b = P.box(P.el('div', 'balao', R, { background: cor, borderBottomLeftRadius: cauda === 'e' ? '6px' : '26px', borderBottomRightRadius: cauda === 'd' ? '6px' : '26px' }), x, y, 210, 84);
        const pts = P.el('div', 'pts', b); const ps = [0, 1, 2].map(() => P.el('i', '', pts, { background: corPts }));
        return { b, ps };
      };
      const b1 = balao(1110, 430, AREIA, PRETO, 'e');
      const b2 = balao(1190, 548, PRETO, BEGE, 'd');

      // grade do planejamento (cartões que se organizam)
      const espalha = [[0, 0, 0], [34, -28, 3.5], [-26, 22, -3], [40, 26, 4], [-34, -20, -2.5], [22, 30, 3]];
      const cards = [];
      for (let k = 1; k < 6; k++) {
        const r = cel(Math.floor(k / 3), k % 3);
        const d = setR(P.el('div', 'quadro', R, { opacity: 0 }), r);
        const im = P.el('img', '', d); im.src = IMG + `s08_plan${k + 1}.jpg`;
        cards.push(d);
      }

      // visor da câmera
      const visor = P.svg('svg', { width: C.w, height: C.h, viewBox: `0 0 ${C.w} ${C.h}`, style: `position:absolute;left:${C.x}px;top:${C.y}px;overflow:visible;opacity:0` }, R);
      const corS = { stroke: BEGE, fill: 'none', 'stroke-width': 4, 'stroke-linecap': 'square' };
      const a = 62, m = 32;
      [[m, m + a, m, m, m + a, m], [C.w - m - a, m, C.w - m, m, C.w - m, m + a], [m, C.h - m - a, m, C.h - m, m + a, C.h - m], [C.w - m - a, C.h - m, C.w - m, C.h - m, C.w - m, C.h - m - a]]
        .forEach(p => P.svg('polyline', { points: `${p[0]},${p[1]} ${p[2]},${p[3]} ${p[4]},${p[5]}`, ...corS }, visor));
      const terc = P.svg('g', { stroke: BEGE, 'stroke-width': 1.2, opacity: 0.38 }, visor);
      [[C.w / 3, 0, C.w / 3, C.h], [2 * C.w / 3, 0, 2 * C.w / 3, C.h], [0, C.h / 3, C.w, C.h / 3], [0, 2 * C.h / 3, C.w, 2 * C.h / 3]].forEach(l => P.svg('line', { x1: l[0], y1: l[1], x2: l[2], y2: l[3] }, terc));
      const foco = P.svg('rect', { x: C.w * 0.712 - 78, y: C.h * 0.235 - 82, width: 156, height: 164, fill: 'none', stroke: BEGE, 'stroke-width': 3, style: 'transform-box:fill-box;transform-origin:center' }, visor);
      const rec = P.svg('circle', { cx: m + 30, cy: m + 30, r: 10, fill: BEGE }, visor);

      // linha do tempo da edição (trechos reais do documentário)
      const trilha = P.box(P.el('div', 'abs', R, { background: AREIA, borderRadius: '8px', opacity: 0 }), 420, 686, 1080, 122);
      const clips = [];
      for (let k = 0; k < 6; k++) {
        const d = P.box(P.el('div', 'clipe', R, { opacity: 0 }), 436 + k * 176, 699, 168, 94.5);
        const im = P.el('img', '', d); im.src = IMG + `s08_clip${k + 1}.jpg`;
        clips.push(d);
      }
      const onda = P.svg('svg', { width: 1080, height: 46, style: 'position:absolute;left:420px;top:822px;overflow:visible' }, R);
      const barras = [];
      let sem = 7;
      const rnd = () => (sem = (sem * 9301 + 49297) % 233280) / 233280;
      for (let k = 0; k < 90; k++) { const h = 6 + Math.round(34 * Math.pow(rnd(), 0.8)); barras.push(P.svg('rect', { x: k * 12, y: 23 - h / 2, width: 3, height: h, rx: 1.5, fill: PRETO, opacity: 0.32, style: 'transform-box:fill-box;transform-origin:center' }, onda)); }
      const cabeca = P.svg('svg', { width: 24, height: 220, viewBox: '0 0 24 220', style: 'position:absolute;left:424px;top:668px;overflow:visible;opacity:0' }, R);
      P.svg('path', { d: 'M2 0 H22 V10 L12 20 L2 10 Z', fill: PRETO }, cabeca);
      P.svg('rect', { x: 11, y: 18, width: 2, height: 202, fill: PRETO }, cabeca);
      const progresso = P.box(P.el('div', 'abs', R, { background: PRETO, transformOrigin: '0 50%', transform: 'scaleX(0)' }), 436, 812, 1048, 4);

      // janela da entrega (galeria real na Alboom)
      const J = P.janela(R, E.x, E.y, E.w, E.h, { url: 'lailakaroline.alboompro.com' });
      J.el.style.opacity = 0;
      const vA = P.video(J.conteudo, VID + 's08_entrega_alboom.mp4');

      // ---- 1. BRIEFING: a conversa e o primeiro contato
      const T1 = c.batida(1.95, 'auto', 'briefing');
      tl.to(grupo, { y: 132 - cy, scale: 0.6, transformOrigin: `960px ${cy}px`, duration: 1.05, ease: 'power3.inOut' }, T1);
      ativa(0, T1 + 0.25);
      tl.fromTo(Q, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut' }, T1 + 0.45);
      tl.fromTo(imB, { scale: 1.08 }, { scale: 1, duration: 1.8, ease: 'power2.out' }, T1 + 0.45);
      [b1, b2].forEach((b, i) => {
        const t = T1 + 1.25 + i * 0.75;
        tl.fromTo(b.b, { scale: 0.6, opacity: 0, transformOrigin: i ? '100% 100%' : '0% 100%' }, { scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(1.7)' }, t);
        tl.fromTo(b.ps, { y: 0 }, { y: -7, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 5, stagger: 0.1 }, t + 0.3);
      });

      // ---- 2. PLANEJAMENTO: ideias soltas que se organizam
      const T2 = c.batida(5.3, 'auto', 'planejamento');
      ativa(1, T2);
      tl.to([b1.b, b2.b], { opacity: 0, y: -10, duration: 0.35, ease: 'power1.in' }, T2);
      tl.to(Q, { left: cel(0, 0).x, top: cel(0, 0).y, width: cel(0, 0).w, height: cel(0, 0).h, duration: 0.95, ease: 'power3.inOut' }, T2 + 0.05);
      cards.forEach((d, k) => {
        const e = espalha[k + 1];
        tl.fromTo(d, { opacity: 0, x: e[0] * 1.6, y: e[1] * 1.6 + 30, rotation: e[2], scale: 0.86 }, { opacity: 1, x: e[0], y: e[1], scale: 0.97, duration: 0.6, ease: 'power3.out' }, T2 + 0.3 + k * 0.1);
      });
      tl.to(cards, { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.85, ease: 'power3.inOut', stagger: 0.04 }, T2 + 1.35);

      // ---- 3. CAPTAÇÃO: o quadro vira o visor da câmera
      const T3 = c.batida(8.7, 'auto', 'captacao');
      ativa(2, T3);
      tl.to(cards, { opacity: 0, scale: 0.94, duration: 0.4, ease: 'power1.in', stagger: 0.04 }, T3);
      tl.to(Q, { left: C.x, top: C.y, width: C.w, height: C.h, duration: 0.95, ease: 'power3.inOut' }, T3 + 0.1);
      tl.fromTo(imC, { opacity: 0, filter: 'blur(9px)' }, { opacity: 1, duration: 0.6, ease: 'power1.inOut', immediateRender: false }, T3 + 0.3);
      tl.to(visor, { opacity: 1, duration: 0.45 }, T3 + 0.95);
      tl.fromTo(foco, { scale: 1.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'power3.out' }, T3 + 1.1);
      tl.to(foco, { opacity: 0.35, duration: 0.1, yoyo: true, repeat: 3 }, T3 + 1.72);
      tl.to(imC, { filter: 'blur(0px)', duration: 0.8, ease: 'power2.out' }, T3 + 1.3);
      tl.fromTo(rec, { opacity: 1 }, { opacity: 0.15, duration: 0.45, ease: 'steps(1)', yoyo: true, repeat: 5 }, T3 + 1.0);

      // ---- 4. EDIÇÃO: o visor vira monitor e a linha do tempo é montada
      const T4 = c.batida(12.2, 'auto', 'edicao');
      ativa(3, T4);
      tl.to(visor, { opacity: 0, duration: 0.3 }, T4);
      tl.to(Q, { left: M.x, top: M.y, width: M.w, height: M.h, duration: 0.85, ease: 'power3.inOut' }, T4 + 0.05);
      tl.to(vE, { opacity: 1, duration: 0.35 }, T4 + 0.45);
      c.video(vE, T4 + 0.45);
      tl.to(trilha, { opacity: 1, duration: 0.4 }, T4 + 0.4);
      clips.forEach((d, k) => tl.fromTo(d, { opacity: 0, x: 240 }, { opacity: 1, x: 0, duration: 0.55, ease: 'power3.out' }, T4 + 0.55 + k * 0.16));
      tl.fromTo(barras, { scaleY: 0.1, opacity: 0, transformOrigin: '50% 50%' }, { scaleY: 1, opacity: 0.32, duration: 0.5, ease: 'power2.out', stagger: 0.008 }, T4 + 0.7);
      tl.to(cabeca, { opacity: 1, duration: 0.25 }, T4 + 1.35);
      tl.fromTo(cabeca, { x: 0 }, { x: 1048, duration: 2.5, ease: 'none', immediateRender: false }, T4 + 1.4);

      // ---- 5. ENTREGA: exporta e entrega na galeria do cliente
      const T5 = c.batida(16.0, 'auto', 'entrega');
      ativa(4, T5);
      tl.to(progresso, { scaleX: 1, duration: 0.85, ease: 'power2.inOut' }, T5);
      tl.to([trilha, ...clips, onda, cabeca, progresso], { opacity: 0, duration: 0.35, ease: 'power1.in' }, T5 + 0.95);
      tl.to(Q, { left: E.x, top: E.y + 34, width: E.w, height: E.h - 34, duration: 0.9, ease: 'power3.inOut' }, T5 + 0.55);
      tl.fromTo(J.el, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power1.out', immediateRender: false }, T5 + 1.35);
      tl.set(Q, { opacity: 0 }, T5 + 1.75);
      c.video(vA, T5 + 1.4);

      // ---- 6. o processo completo volta a ser a linha original
      const T6 = c.batida(21.3, 'auto', 'resumo');
      tl.to(J.el, { opacity: 0, scale: 0.95, duration: 0.6, ease: 'power2.in' }, T6);
      tl.to(grupo, { y: 0, scale: 1, duration: 1.05, ease: 'power3.inOut' }, T6 + 0.3);
      tl.to([...etapas.map(e => e.el), ...setas.map(s => s.el)], { opacity: 1, duration: 0.6 }, T6 + 0.7);
    },
  });

  /* ===== 09 · PREÇO (modelo real de orçamento — seção Investimento) ===== */
  P.def(9, {
    titulo: 'Preço — investimento da proposta', etapa: 9, fundo: '#F0E6DC', entrada: 'fade',
    fala: 'Como trabalho com produções diferentes, meus valores são personalizados. Um vídeo institucional, uma cobertura de evento e uma produção mensal exigem estruturas e entregas diferentes.',
    montar(c, tl) {
      const f = 1920 / 1470;   // print original: tela de 1470 px
      const R = { h2: [147, 204.77, 494.45, 74.88], lead: [147, 297.64, 494.45, 61.5], label: [147, 460.14, 494.45, 16.8], valor: [147, 498.94, 494.45, 84.55], periodo: [147, 595.48, 494.45, 33.81], obs: [147, 669.3, 446.16, 72], thead: [773.64, 244.77, 505.36, 32.09], resumo: [729.64, 204.77, 593.36, 518.25], preco: [147, 431.14, 494.45, 310.16] };
      const rows = [[773.64, 277.36, 505.36, 57.59], [773.64, 334.95, 505.36, 58.09], [773.64, 393.05, 505.36, 58.09], [773.64, 451.14, 505.36, 58.09], [773.64, 509.23, 505.36, 58.09], [773.64, 567.33, 505.36, 58.09], [773.64, 625.42, 505.36, 57.59]];
      const camada = (src, r, dx = 0, dy = 0, dw = 0, dh = 0, mascara = false) => {
        const d = P.box(P.el('div', 'ph', c.root), (r[0] + dx) * f, (r[1] + dy) * f, (r[2] + dw) * f, (r[3] + dh) * f);
        if (!mascara) d.style.overflow = 'visible';
        const inner = P.el('div', 'in', d); const im = P.el('img', '', inner); im.src = IMG + src; im.alt = '';
        return { el: d, inner };
      };
      P.foto(c.root, 0, 0, 1920, 1088, IMG + 's9_base.jpg');
      const painel = camada('s9_panel.png', R.resumo);
      const h2 = camada('s9_h2.png', R.h2, -6, -4, 12, 8, true);
      const lead = camada('s9_lead.png', R.lead, -6, -4, 12, 8);
      const thead = camada('s9_thead.png', R.thead, -6, -4, 12, 8);
      const linhas = rows.map((r, i) => camada(`s9_row${i}.png`, r, 0, -2, 0, 4));
      const fio = P.box(P.el('div', 'abs', c.root, { background: '#000', transformOrigin: '0 50%' }), R.preco[0] * f, R.preco[1] * f, R.preco[2] * f, Math.max(1, f));
      const label = camada('s9_label.png', R.label, -6, -4, 12, 8);
      const valor = camada('s9_valor.png', R.valor, -6, -4, 12, 8, true);
      const periodo = camada('s9_periodo.png', R.periodo, -6, -4, 12, 8);
      const obs = camada('s9_obs.png', R.obs, -6, -4, 12, 8);

      tl.fromTo(h2.inner, { yPercent: 105 }, { yPercent: 0, duration: 1.0, ease: 'expo.out' }, 0.45);
      A.surgir(tl, [lead.el], 0.85, { y: 14 });
      tl.fromTo(painel.el, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, ease: 'power3.inOut' }, 1.05);
      A.surgir(tl, [thead.el], 1.55, { y: 8 });
      A.surgir(tl, linhas.map(l => l.el), 1.8, { y: 12, s: 0.24, d: 0.7 });
      // bloco do valor (sem alterar nenhuma informação)
      tl.fromTo(fio, { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power2.inOut' }, 3.4);
      A.surgir(tl, [label.el], 3.65, { y: 8 });
      tl.fromTo(valor.inner, { yPercent: 100 }, { yPercent: 0, duration: 1.05, ease: 'expo.out' }, 3.8);
      A.surgir(tl, [periodo.el, obs.el], 4.15, { y: 10, s: 0.2 });
      // destaque: estrutura (horas de produção) e entregas (publicações)
      const apagar = [0, 2, 3, 5, 6].map(i => linhas[i].el);
      const tH = c.batida(6.6);
      tl.to(apagar, { opacity: 0.22, duration: 0.6, ease: 'power2.inOut' }, tH);
      tl.to(apagar, { opacity: 1, duration: 0.6, ease: 'power2.inOut' }, tH + 3.2);
    },
  });

  /* ===== 10 · PREÇO — modelo de orçamento navegado ===== */
  P.def(10, {
    titulo: 'Preço — modelo de orçamento', etapa: 9, fundo: BEGE, entrada: 'fade',
    fala: 'Por isso, já utilizo um documento de orçamento em que organizo os serviços, o tempo de produção, a edição e os materiais que serão entregues ao cliente.',
    montar(c, tl) {
      A.rotulo(tl, P.linha(10, 0, c.root), 0.35);
      const tit = P.linha(10, 1, c.root), lk = P.linha(10, 2, c.root);
      const sub = P.box(P.el('div', 'abs', c.root, { background: '#000' }), 847.85, 547.68, 103.78, 7.2);
      A.subir(tl, tit.words, 0.45, { s: 0.07 });
      A.subir(tl, lk.words, 0.8);
      tl.fromTo(sub, { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' }, 1.0);
      // o "link" se abre no documento real
      const J = P.janela(c.root, 340, 276, 1240, 736, { url: 'gebrimmkt.github.io/proposta-essenza' });
      const v = P.video(J.conteudo, VID + 's10_proposta_navegacao.mp4');
      const tA = c.batida(2.0);
      tl.to(tit.el, { y: 128 - tit.tb.y, duration: 1.0, ease: 'power3.inOut' }, tA);
      tl.to(lk.el, { opacity: 0, duration: 0.3 }, tA);
      tl.to(sub, { left: 340, top: 276, width: 1240, height: 2, duration: 0.9, ease: 'power3.inOut' }, tA + 0.1);
      tl.fromTo(J.el, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.0, ease: 'power3.inOut' }, tA + 0.75);
      tl.to(sub, { opacity: 0, duration: 0.3 }, tA + 1.1);
      c.video(v, tA + 1.45);
    },
  });

  /* ===== 11 · PRAÇA ===== */
  P.def(11, {
    titulo: 'Praça', etapa: 10, fundo: BEGE, entrada: 'fade',
    fala: 'Minha base é Brasília, mas tenho disponibilidade para realizar projetos em outras cidades, dependendo da produção. O contato com os clientes acontece principalmente pelo digital, por indicações e pela rede de profissionais e empresas com quem já tenho contato.',
    montar(c, tl) {
      // 2ª rodada: mapa estilizado do Brasil na paleta da marca. Brasília é a base (ponto maior,
      // pulsando); rotas pontilhadas levam às cidades das produções de 2026. Fotos menores de apoio.
      const R = c.root;
      A.rotulo(tl, P.linha(11, 0, R), 0.35);
      const l1 = P.linha(11, 1, R), l2 = P.linha(11, 2, R);
      const ESC = 0.86;
      P.posicionar(l1, 120, 150, ESC);
      P.posicionar(l2, 120, 150 + (l2.tb.y - l1.tb.y) * ESC, ESC);
      const leg = [3, 4, 5].map(i => P.linha(11, i, R));

      // mapa
      const { BR, projetor, caminho } = window.MAPA_BR;
      const pr = projetor(900, 60, 24.55);
      const mapa = P.svg('svg', { width: 1920, height: 1080, viewBox: '0 0 1920 1080', style: 'position:absolute;left:0;top:0;overflow:visible' }, R);
      const pais = P.svg('path', { d: caminho(BR.map(pr)), fill: AREIA }, mapa);
      const cid = { bsb: pr([-47.88, -15.79]), gyn: pr([-49.25, -16.68]), sp: pr([-46.63, -23.55]), bc: pr([-48.63, -26.99]) };
      const defs = P.svg('defs', {}, mapa);
      const rota = (a, b, curva, k) => {
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
        const cx = mx + (-dy / d) * d * curva, cy = my + (dx / d) * d * curva;
        const dd = `M${a[0]},${a[1]} Q${cx},${cy} ${b[0]},${b[1]}`;
        const m = P.svg('mask', { id: `m11-${k}`, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 1920, height: 1080 }, defs);
        const rev = P.svg('path', { d: dd, fill: 'none', stroke: '#fff', 'stroke-width': 8 }, m);
        const L = Math.hypot(dx, dy) * 1.25;
        rev.setAttribute('stroke-dasharray', `${L} ${L}`); rev.setAttribute('stroke-dashoffset', L);
        P.svg('path', { d: dd, fill: 'none', stroke: PRETO, 'stroke-width': 1.6, 'stroke-dasharray': '1.5 6', 'stroke-linecap': 'round', opacity: 0.75, mask: `url(#m11-${k})` }, mapa);
        return { rev, L };
      };
      const rotas = [rota(cid.bsb, cid.gyn, -0.35, 0), rota(cid.bsb, cid.sp, -0.2, 1), rota(cid.bsb, cid.bc, 0.2, 2)];   // SP curva para leste, BC para oeste (sem cruzar)
      const anel = P.svg('circle', { cx: cid.bsb[0], cy: cid.bsb[1], r: 10, fill: 'none', stroke: PRETO, 'stroke-width': 1.5 }, mapa);
      const ponto = (p, r) => P.svg('circle', { cx: p[0], cy: p[1], r, fill: PRETO, style: 'transform-box:fill-box;transform-origin:center' }, mapa);
      const pBsb = ponto(cid.bsb, 10), pts = [ponto(cid.gyn, 6.5), ponto(cid.sp, 6.5), ponto(cid.bc, 6.5)];
      // nomes no mapa (rótulos da marca)
      const rot = (txt, p, dx, dy, esq) => { const t = P.texto(R, txt, { cls: 'rotulo', x: p[0] + dx, y: p[1] + dy, estilo: { fontSize: '14px' } }); if (esq) gsap.set(t, { xPercent: -100 }); return t; };
      const nBsb = rot('Brasília', cid.bsb, 22, -16);
      const nBase = P.texto(R, 'base', { cls: 'num', x: cid.bsb[0] + 22, y: cid.bsb[1] + 4, estilo: { fontSize: '22px', opacity: 0.7 } });
      const nomes = [rot('Goiânia', cid.gyn, -16, -2, true), rot('São Paulo', cid.sp, 16, -7), rot('Balneário Camboriú', cid.bc, 16, -7)];

      // fotos de apoio + legenda "produções em 2026"
      const cap = P.texto(R, 'Produções em 2026', { cls: 'rotulo', x: 120, y: 468, estilo: { opacity: 0.7 } });
      const fio = P.box(P.el('div', 'fio', R, { opacity: 0.25, transformOrigin: '0 50%' }), 120, 494, 714, 1);
      const CX = [120, 364, 608];
      const cards = ['s11_goiania2.jpg', 's11_saopaulo2.jpg', 's11_balneario2.jpg'].map((f, i) => P.foto(R, CX[i], 520, 226, 320, IMG + f));
      leg.forEach((l, i) => P.posicionar(l, CX[i], 862, 0.72));

      // movimento
      A.subir(tl, l1.words, 0.5, { s: 0.08 });
      tl.fromTo(pais, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1.4, ease: 'power3.out' }, 0.6);
      tl.fromTo(pBsb, { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(2.2)' }, 1.3);
      tl.fromTo([nBsb, nBase], { opacity: 0, x: -8 }, { opacity: (i) => i ? 0.7 : 1, x: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1 }, 1.45);
      tl.fromTo(anel, { attr: { r: 10 }, opacity: 0.7 }, { attr: { r: 36 }, opacity: 0, duration: 1.6, ease: 'power1.out', repeat: 3 }, 1.5);
      const t2 = c.batida(2.1);
      A.subir(tl, l2.words, t2, { s: 0.08 });
      tl.fromTo(cap, { opacity: 0 }, { opacity: 0.7, duration: 0.6 }, t2 + 0.4);
      tl.fromTo(fio, { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power2.inOut' }, t2 + 0.4);
      [0, 1, 2].forEach(k => {
        const t = t2 + 0.75 + k * 0.6;
        tl.to(rotas[k].rev, { attr: { 'stroke-dashoffset': 0 }, duration: 0.75, ease: 'power2.inOut' }, t);
        tl.fromTo(pts[k], { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(2.2)' }, t + 0.6);
        tl.fromTo(nomes[k], { opacity: 0 }, { opacity: 1, duration: 0.5 }, t + 0.65);
        A.foto(tl, cards[k], t + 0.1, 'cima', { d: 1.1 });
        A.subir(tl, leg[k].words, t + 0.5, { s: 0.06 });
      });
    },
  });

  /* ===== 12 · MVP — DOCUMENTÁRIO RAYO DE LUAR (arquivo final, sem alterações) ===== */
  P.def(12, {
    titulo: 'MVP — documentário Rayo de Luar', etapa: 11, fundo: PRETO, entrada: 'preto',
    fala: 'Para apresentar meu serviço na prática, desenvolvi um projeto documental com a Rayo, proprietária de um salão de beleza. A proposta foi conhecer um pouco da trajetória dela, registrar seu trabalho e produzir um material que também pudesse ser utilizado profissionalmente pelo salão. [clique para exibir o documentário]',
    montar(c, tl) {
      const ph = P.foto(c.root, 0, 0, 1920, 1080, IMG + 's12_poster.jpg');
      const caixa = P.el('div', 'fill', c.root, { opacity: 0, background: '#000' });
      const v = P.video(caixa, CFG.documentario || (VID + 'RAYO_DE_LUAR_MINIDOC_V3_4K.mp4'), { som: true });
      Object.assign(v.style, { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain' });
      c.doc = v;
      tl.fromTo(ph.el, { opacity: 0 }, { opacity: 1, duration: 1.0, ease: 'power1.out' }, 0.1);
      const tD = c.batida(1.2, 'clique', 'documentario');
      tl.to(ph.el, { opacity: 0, duration: 0.5 }, tD);
      tl.to(caixa, { opacity: 1, duration: 0.3 }, tD);
      c.video(v, tD);
      tl.to({}, { duration: 0.6 }, tD);
      c.tD = tD;
    },
    tempoFinal: c => c.tD - 0.01,
    // proteção: durante o documentário, um toque acidental não pula o vídeo
    trava(c) {
      const v = c.doc;
      if (!v || v.paused || v.ended || P.slides[P.cur] !== c) return false;
      if (v.currentTime > v.duration - 2.5) return false;
      const agora = performance.now();
      if (c.ultimoToque && agora - c.ultimoToque < 1300) return false;
      c.ultimoToque = agora;
      return true;
    },
  });

  /* ===== 13 · DIFERENCIAL / FATOR X ===== */
  P.def(13, {
    titulo: 'Diferencial / Fator X', etapa: 12, fundo: BEGE, entrada: 'preto',
    fala: 'O diferencial que quero construir na Gebrim MKT está justamente na forma como participo do processo. Não quero que meu trabalho se limite a chegar, gravar e entregar um vídeo. Quero entender a proposta de cada cliente e participar das escolhas criativas, para que o conteúdo faça sentido para o que ele precisa comunicar.',
    montar(c, tl) {
      // 2ª rodada: o diferencial começa antes da câmera. Foto da mesa de preparação (roteiro no
      // iPad, câmera ainda em repouso) e a frase reorganizada, com "antes da câmera" em itálico.
      const R = c.root;
      const ph = P.foto(R, 1060, 0, 860, 1080, IMG + 's13_cuidado.jpg');
      const rotuloEl = P.linha(13, 0, R); rotuloEl.el.classList.add('cor-preto');
      const l1 = P.linha(13, 1, R), l2 = P.linha(13, 2, R);
      l1.el.classList.add('cor-preto');
      P.posicionar(l1, 120, 432);
      gsap.set(l1.words[3].el, { opacity: 0 });   // "antes" passa para a linha em itálico
      gsap.set(l2.el, { display: 'none' });       // "da câmera" também
      const ital = P.texto(R, 'antes da câmera', { cls: 'ital', x: 118, y: 538 });
      const marca = P.box(P.el('div', 'fio', R, { transformOrigin: '0 50%' }), 120, 390, 88, 2);
      // cantos de visor discretos sobre a foto
      const visor = P.svg('svg', { width: 860, height: 1080, viewBox: '0 0 860 1080', style: 'position:absolute;left:1060px;top:0;overflow:visible' }, R);
      const m = 44, a = 52;
      const cantos = [[m, m + a, m, m, m + a, m], [860 - m - a, m, 860 - m, m, 860 - m, m + a], [m, 1080 - m - a, m, 1080 - m, m + a, 1080 - m], [860 - m - a, 1080 - m, 860 - m, 1080 - m, 860 - m, 1080 - m - a]]
        .map(p => P.svg('polyline', { points: `${p[0]},${p[1]} ${p[2]},${p[3]} ${p[4]},${p[5]}`, stroke: BEGE, 'stroke-width': 3, fill: 'none' }, visor));
      A.foto(tl, ph, 0.05, 'esq', { d: 1.4, escala: 1.05 });
      A.rotulo(tl, rotuloEl, 0.8);
      tl.fromTo(marca, { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: 'power2.inOut' }, 0.95);
      A.subir(tl, l1.words.slice(0, 3), 1.1, { s: 0.12, d: 1.1 });
      // pausa antes de "antes da câmera", que chega em itálico
      tl.fromTo(ital, { opacity: 0, x: -26, filter: 'blur(6px)' }, { opacity: 1, x: 0, filter: 'blur(0px)', duration: 1.3, ease: 'expo.out' }, c.batida(2.35));
      tl.fromTo(visor, { opacity: 0, scale: 1.06, transformOrigin: '50% 50%' }, { opacity: 0.9, scale: 1, duration: 0.9, ease: 'power3.out' }, 2.7);
    },
  });

  /* ===== 14 · MARKETING DE EXPERIÊNCIA — preservado como está ===== */
  P.def(14, {
    titulo: 'Marketing de experiência (preservado)', etapa: 13, fundo: BEGE, entrada: 'cortina',
    fala: 'E é aqui que entra o marketing de experiência. Quero que o cliente se sinta confortável e participe da criação, desde a primeira conversa até a entrega do material. No projeto com a Rayo, busquei trabalhar essa proximidade, ouvindo sua história e conduzindo a gravação de uma forma natural. A ideia é que a experiência de produzir também tenha valor para quem está participando.',
    montar(c, tl) {
      const t = P.linha(14, 0, c.root);
      A.subir(tl, t.words, 0.5, { s: 0.07 });
      const f = P.box(P.el('div', 'ph', c.root), 281.35, 208.52, 1357.30, 763.48);
      const src14 = CFG.slide14Video || (VID + 's14_bastidores.mp4');
      const v = P.video(f, src14, { loop: true, poster: src14.includes('s14_bastidores') ? IMG + 's14_poster.jpg' : undefined });
      tl.fromTo(f, { opacity: 0 }, { opacity: 1, duration: 0.9, ease: 'power1.out' }, 0.7);
      c.video(v, 0.7);
    },
  });

  /* ===== 15 · ENCERRAMENTO E CTA ===== */
  P.def(15, {
    titulo: 'Encerramento e CTA', etapa: 14, fundo: BEGE, entrada: 'fade',
    fala: 'Volto à pergunta do começo: será que a imagem que você mostra hoje representa tudo o que você realmente entrega? É nesse espaço que quero trabalhar com a Gebrim MKT: ajudando pessoas e marcas a apresentarem melhor seus trabalhos através do audiovisual. Eu sou Laila Gebrim e convido vocês a conhecerem os projetos da Gebrim MKT. Obrigada!',
    montar(c, tl) {
      const cam = camera(c.root);
      const L = logo(15, c.root);
      A.rotulo(tl, P.linha(15, 0, c.root), 0.35);
      tl.fromTo(cam.inner, { x: 90, opacity: 0 }, { x: 0, opacity: 1, duration: 1.5, ease: 'expo.out' }, 0.2);
      tl.fromTo([L.l.inner, L.mkt.inner, L.gebrim.inner, L.nome.inner, L.area.inner], { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', stagger: 0.12 }, 0.45);
      const tag = P.linha(15, 6, c.root, { livre: true });
      tag.el.style.opacity = 0.91;   // mesma opacidade do Canva
      const ws = tag.words, ult = ws[ws.length - 1];
      const tT = c.batida(12.5);     // a assinatura chega no fim da fala
      tl.fromTo(ws.slice(0, -1).map(w => w.inner), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 }, tT);
      // "movimento." chega deslizando: a última palavra literalmente em movimento
      tl.fromTo(ult.inner, { opacity: 0, x: -38, filter: 'blur(6px)' }, { opacity: 1, x: 0, filter: 'blur(0px)', duration: 1.4, ease: 'expo.out' }, tT + 0.4);
    },
  });
})();
