/* ==========================================================================
   Blake Networks v2 · JavaScript
   La web se ve completa sin JS; esto solo añade mejoras.
   ========================================================================== */

/* ----- Configuración editable ----- */
const CONFIG = {
  // Dirección que recibe el formulario. Vacía = modo de prueba (no se envía nada).
  // Opciones: Netlify Forms ("/") o una función propia. Ver README.md.
  formEndpoint: "",
  instagram: "https://www.instagram.com/blake.networks/",
  email: "" // Vacío = se muestra el marcador [PENDIENTE]
};

(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ----- Cabecera: sombra y desenfoque solo tras hacer scroll ----- */
  var header = $("#header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ----- Menú móvil con foco atrapado ----- */
  var btn = $("#menu-btn"), nav = $("#menu");
  var mq = window.matchMedia("(max-width: 899px)");
  btn.hidden = false;
  function focusables() { return [btn].concat($$("a[href]", nav)); }
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.querySelector(".menu-btn__label").textContent = open ? "Cerrar" : "Menú";
    if (open) { var f = $("a", nav); if (f) f.focus(); }
  }
  btn.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (!nav.classList.contains("is-open")) return;
    if (e.key === "Escape") { setMenu(false); btn.focus(); return; }
    if (e.key !== "Tab") return;
    var f = focusables(), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  var onMq = function () { if (!mq.matches) setMenu(false); };
  if (mq.addEventListener) mq.addEventListener("change", onMq); else mq.addListener(onMq);

  /* ----- Maqueta del hero: pestañas accesibles (flechas, Inicio, Fin) ----- */
  var tabs = $$(".demo__tab");
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t, false); });
    t.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
      else if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === "Home") n = tabs[0];
      else if (e.key === "End") n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

  /* ----- Aparición al hacer scroll (12 px y opacidad, 480 ms) -----
     Respaldo: si el observador no actúa en 1,5 s, se muestra todo. */
  var reveals = $$("[data-reveal]");
  function showAll() { reveals.forEach(function (el) { el.classList.add("is-in"); }); }
  if ("IntersectionObserver" in window && reveals.length) {
    var observerAlive = false;
    var io = new IntersectionObserver(function (entries) {
      observerAlive = true;
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
    window.setTimeout(function () { if (!observerAlive) showAll(); }, 1500);
  } else { showAll(); }

  /* ----- Enlaces y datos desde CONFIG ----- */
  $$("[data-instagram]").forEach(function (a) { if (CONFIG.instagram) a.href = CONFIG.instagram; });
  var year = $("#year"); if (year) year.textContent = new Date().getFullYear();
})();
