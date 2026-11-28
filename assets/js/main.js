/* Menu mobile, botão fixo do WhatsApp e movimento. Sem cookies, sem armazenamento, sem rede. */
(function () {
  var btn = document.querySelector(".menu-btn");
  var menu = document.getElementById("menu-principal");

  if (btn && menu) {
    var fechar = function (devolverFoco) {
      menu.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      if (devolverFoco) btn.focus();
    };
    btn.addEventListener("click", function () {
      var abrir = !menu.classList.contains("is-open");
      menu.classList.toggle("is-open", abrir);
      btn.setAttribute("aria-expanded", abrir ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) fechar(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) fechar(true);
    });
  }

  var fixo = document.querySelector(".wa-fixo");
  var hero = document.getElementById("inicio");
  var contato = document.getElementById("contato");
  if (fixo && hero && contato && "IntersectionObserver" in window) {
    var heroVisivel = true;
    var contatoVisivel = false;
    var atualizar = function () {
      fixo.classList.toggle("is-visible", !heroVisivel && !contatoVisivel);
    };
    new IntersectionObserver(function (e) { heroVisivel = e[0].isIntersecting; atualizar(); }).observe(hero);
    new IntersectionObserver(function (e) { contatoVisivel = e[0].isIntersecting; atualizar(); }).observe(contato);
  }

  /* cabeçalho: sombra depois de rolar um pouco */
  var topo = document.querySelector(".topo");

  /* movimento: só se o visitante não pediu menos movimento */
  var semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var formas = semMovimento ? [] : Array.prototype.slice.call(document.querySelectorAll(".forma:not(.hero__forma)"));

  var agendado = false;
  var aoRolar = function () {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(function () {
      agendado = false;
      if (topo) topo.classList.toggle("is-rolado", window.scrollY > 8);
      var alturaJanela = window.innerHeight;
      formas.forEach(function (f) {
        var r = f.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > alturaJanela) return;
        /* -1 quando a seção entra por baixo, +1 quando sai por cima */
        var progresso = (alturaJanela - r.top) / (alturaJanela + r.height) * 2 - 1;
        f.style.setProperty("--paralaxe", (progresso * -40).toFixed(1) + "px");
      });
    });
  };
  window.addEventListener("scroll", aoRolar, { passive: true });
  window.addEventListener("resize", aoRolar);
  aoRolar();

  if (!semMovimento && "IntersectionObserver" in window) {
    var grupos = [
      ["main section:not(.hero) h2", 0],
      [".fatos__item", 0.08],
      [".servico", 0.08],
      [".duas-colunas__corpo", 0],
      [".destaque", 0],
      [".pilar", 0.1],
      [".foto-chanfro", 0],
      [".perfil__texto > *", 0.06],
      [".contato__conteudo > *", 0.06],
      [".prosa > *", 0]
    ];
    var alvos = [];
    grupos.forEach(function (g) {
      Array.prototype.forEach.call(document.querySelectorAll(g[0]), function (el, i) {
        if (el.classList.contains("revela")) return;
        el.classList.add("revela");
        if (g[1]) el.style.setProperty("--atraso", Math.min(i * g[1], 0.4) + "s");
        alvos.push(el);
      });
    });
    /* elementos revelados por clip-path começam com área visível zero e nunca
       "cruzam" a tela; para eles, observa-se o elemento pai */
    var porGatilho = new Map();
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          (porGatilho.get(e.target) || []).forEach(function (el) { el.classList.add("is-dentro"); });
          obs.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    alvos.forEach(function (el) {
      var gatilho = el.matches(".foto-chanfro, .destaque") ? el.parentElement : el;
      if (!porGatilho.has(gatilho)) { porGatilho.set(gatilho, []); obs.observe(gatilho); }
      porGatilho.get(gatilho).push(el);
    });
    document.documentElement.classList.add("js-movimento");
  }
})();
