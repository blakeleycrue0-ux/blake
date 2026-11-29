/* ==========================================================================
   Blake Networks — configuración editable
   ========================================================================== */
const CONFIG = {
  announcement: "Presupuesto sin compromiso para restaurantes y negocios de Mallorca",
  prices: {
    web: "desde 400 €",
    maintenance: "25 € / mes"
  },
  instagram: "https://www.instagram.com/blake.networks/",
  email: "" // Déjalo vacío para ocultar el bloque de email
};

/* ==========================================================================
   Mejoras (la web se ve completa sin JavaScript)
   ========================================================================== */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var NBSP = " ";

  /* Textos desde CONFIG */
  var announceText = $("#announce-text");
  if (CONFIG.announcement) announceText.textContent = CONFIG.announcement;
  else $("#announce").hidden = true;

  document.querySelectorAll("[data-price]").forEach(function (el) {
    var v = CONFIG.prices[el.getAttribute("data-price")];
    if (v) el.textContent = v.replace(/ /g, NBSP);
  });
  document.querySelectorAll("[data-instagram]").forEach(function (a) {
    if (CONFIG.instagram) a.href = CONFIG.instagram;
  });
  if (CONFIG.email) {
    var link = $("#contact-email-link");
    link.href = "mailto:" + CONFIG.email;
    link.textContent = CONFIG.email;
    $("#contact-email").hidden = false;
  }
  $("#year").textContent = new Date().getFullYear();

  /* Barra de anuncio: cierre recordado solo durante la visita */
  var announce = $("#announce"), closeBtn = $("#announce-close");
  try { if (sessionStorage.getItem("bn-announce") === "closed") announce.hidden = true; } catch (e) {}
  closeBtn.hidden = false;
  closeBtn.addEventListener("click", function () {
    announce.hidden = true;
    try { sessionStorage.setItem("bn-announce", "closed"); } catch (e) {}
  });

  /* Cabecera: desenfoque solo al hacer scroll */
  var header = $("#header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Menú móvil con foco atrapado */
  var toggle = $("#menu-toggle"), nav = $("#menu");
  var mq = window.matchMedia("(max-width: 859px)");
  toggle.hidden = false;
  function focusables() {
    return [toggle].concat(Array.prototype.slice.call(nav.querySelectorAll("a[href]")));
  }
  function setMenu(open) {
    nav.classList.toggle("nav--open", open);
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    if (open) { var first = nav.querySelector("a"); if (first) first.focus(); }
  }
  toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("nav--open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (!nav.classList.contains("nav--open")) return;
    if (e.key === "Escape") { setMenu(false); toggle.focus(); return; }
    if (e.key === "Tab") {
      var f = focusables(), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  var onMq = function () { if (!mq.matches) setMenu(false); };
  if (mq.addEventListener) mq.addEventListener("change", onMq); else mq.addListener(onMq);

  /* Carrusel de trabajos (móvil) */
  var track = $("#work-track"), prev = $("#work-prev"), next = $("#work-next"), arrows = $("#work-arrows");
  arrows.hidden = false;
  function step() {
    var card = track.querySelector(".work__card");
    return card ? card.getBoundingClientRect().width + 16 : track.clientWidth;
  }
  function move(dir) {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: dir * step(), behavior: reduce ? "auto" : "smooth" });
  }
  function updateArrows() {
    var max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
  }
  prev.addEventListener("click", function () { move(-1); });
  next.addEventListener("click", function () { move(1); });
  track.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
  });
  track.addEventListener("scroll", updateArrows, { passive: true });
  window.addEventListener("resize", updateArrows);
  updateArrows();
})();
