/* Menu mobile e botão fixo do WhatsApp. Sem cookies, sem armazenamento, sem rede. */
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
})();
