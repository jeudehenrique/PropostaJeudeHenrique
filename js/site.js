/* Site 06 — Jeúde Henrique, gestor de tráfego pago para negócios locais.
   Comportamentos do site: revelar seções ao rolar, contadores, selos flutuantes,
   menu mobile, perguntas frequentes e botões de WhatsApp.
   Troque SEU-NUMERO pelo número com DDI e DDD (ex.: 5521999999999). */

(function () {
  var WHATSAPP = 'https://wa.me/SEU-NUMERO';
  var MENSAGEM = encodeURIComponent('Olá, Jeúde! Vi o seu site e quero saber como posso atrair mais clientes.');

  function abrirWhatsApp() {
    window.open(WHATSAPP + '?text=' + MENSAGEM, '_blank', 'noopener');
  }

  // 1. Revelar seções ao rolar
  function revelarAoRolar() {
    var itens = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      itens.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          observador.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    itens.forEach(function (el) { observador.observe(el); });
  }

  // 2. Contadores do herói (+7, +23, +500.000)
  function contadores() {
    var hero = document.querySelector('.fx-hero');
    if (!hero) return;
    var spans = Array.prototype.filter.call(hero.querySelectorAll('span'), function (s) {
      return /^\+[\d.]+$/.test(s.textContent.trim()) && s.children.length === 0;
    });
    spans.forEach(function (s) {
      var alvo = parseInt(s.textContent.replace(/[^\d]/g, ''), 10);
      var inicio = null, dur = 1400;
      s.textContent = '+0';
      function passo(t) {
        if (!inicio) inicio = t;
        var p = Math.min((t - inicio) / dur, 1);
        var v = Math.round(alvo * (1 - Math.pow(1 - p, 3)));
        s.textContent = '+' + v.toLocaleString('pt-BR');
        if (p < 1) requestAnimationFrame(passo);
      }
      requestAnimationFrame(passo);
    });
  }

  // 3. Selos flutuantes no herói
  function selosFlutuantes() {
    var hero = document.querySelector('.fx-hero');
    if (!hero) return;
    var selos = [
      ['ROAS ↑', 21, 17], ['CTR ↑', 18, 84], ['Leads ↑', 80, 68],
      ['+1', 10, 40], ['+1', 98, 25]
    ];
    selos.forEach(function (s, i) {
      var el = document.createElement('span');
      el.className = 'selo-flutuante';
      el.setAttribute('aria-hidden', 'true');
      el.textContent = s[0];
      el.style.left = s[1] + '%';
      el.style.top = s[2] + '%';
      el.style.animationDelay = (i * 0.8) + 's';
      hero.appendChild(el);
    });
  }

  // 4. Menu mobile
  function menuMobile() {
    var botao = document.querySelector('button[aria-label="Abrir menu"]');
    var nav = document.querySelector('header nav[aria-label="Menu principal"]');
    if (!botao || !nav) return;
    botao.addEventListener('click', function () {
      var aberto = nav.classList.toggle('nav-aberta');
      botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('nav-aberta');
        botao.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 5. Perguntas frequentes
  function perguntas() {
    document.querySelectorAll('button[aria-controls]').forEach(function (b) {
      b.addEventListener('click', function () {
        var resposta = document.getElementById(b.getAttribute('aria-controls'));
        var aberto = b.getAttribute('aria-expanded') === 'true';
        b.setAttribute('aria-expanded', aberto ? 'false' : 'true');
        if (resposta) {
          resposta.classList.toggle('grid-rows-[1fr]', !aberto);
          resposta.classList.toggle('grid-rows-[0fr]', aberto);
        }
      });
    });
  }

  // 6. Botões que levam ao WhatsApp
  function botoesWhatsApp() {
    document.querySelectorAll('button').forEach(function (b) {
      if (b.hasAttribute('aria-controls') || b.getAttribute('aria-label') === 'Abrir menu') return;
      if (b.closest('form')) return;
      b.addEventListener('click', abrirWhatsApp);
    });
  }

  // 7. Faixas infinitas (clientes, resultados, depoimentos)
  // Rola sozinho a 30 px/s, volta ao início na metade do conteúdo duplicado,
  // pausa com toque, arraste ou roda do mouse e retoma 1,5 s depois.
  function faixasInfinitas() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('.flow-rail').forEach(function (rail) {
      var pos = rail.scrollLeft, ultimo = 0, pausado = false, quadro, timer;
      var VELOCIDADE = 30;
      function pausar() { pausado = true; clearTimeout(timer); }
      function retomar() {
        clearTimeout(timer);
        timer = setTimeout(function () { pos = rail.scrollLeft; pausado = false; }, 1500);
      }
      function passo(t) {
        var dt = ultimo ? t - ultimo : 0;
        ultimo = t;
        if (!pausado && dt > 0) {
          pos += VELOCIDADE * dt / 1000;
          var meio = rail.scrollWidth / 2;
          if (meio > 0 && pos >= meio) pos -= meio;
          rail.scrollLeft = pos;
        }
        quadro = requestAnimationFrame(passo);
      }
      quadro = requestAnimationFrame(passo);
      rail.addEventListener('pointerdown', pausar);
      rail.addEventListener('touchstart', pausar, { passive: true });
      rail.addEventListener('wheel', pausar, { passive: true });
      rail.addEventListener('pointerup', retomar);
      rail.addEventListener('touchend', retomar);
      rail.addEventListener('wheel', retomar, { passive: true });
      rail.addEventListener('scroll', function () { if (pausado) pos = rail.scrollLeft; }, { passive: true });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.documentElement.classList.add('js');
    revelarAoRolar();
    contadores();
    // selosFlutuantes(); (substituído pelo fundo com gráfico e métricas)
    menuMobile();
    perguntas();
    botoesWhatsApp();
    faixasInfinitas();
  });
})();
