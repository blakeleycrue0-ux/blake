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

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) root.classList.add("anim");

  /* Titular: palabras con revelado en máscara */
  var h1 = $("h1");
  var wi = 0;
  (function split(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (t) {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(" ")); return; }
          var w = document.createElement("span"), s = document.createElement("span");
          w.className = "w"; s.textContent = t; s.style.setProperty("--wi", wi++); w.style.setProperty("--wi", wi);
          s.style.transitionDelay = "calc(" + (wi - 1) + " * 55ms + 120ms)";
          w.appendChild(s); frag.appendChild(w);
        });
        node.replaceChild(frag, n);
      } else if (n.nodeType === 1) split(n);
    });
  })(h1);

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

  /* Revelado al entrar en pantalla */
  var stagger = document.querySelectorAll(".stagger");
  stagger.forEach(function (g) {
    Array.prototype.forEach.call(g.querySelectorAll(":scope > .reveal"), function (el, i) { el.style.setProperty("--i", i); });
  });
  var targets = document.querySelectorAll(".reveal, .hero__copy, .hero__visual");
  function showAll() { targets.forEach(function (el) { el.classList.add("in", "in-view"); }); countUps(); }
  var counted = false;
  function countUps() {
    if (counted) return; counted = true;
    if (reduce) return;
    document.querySelectorAll("[data-price]").forEach(function (el) {
      var txt = el.textContent, m = txt.match(/\d+/);
      if (!m) return;
      var end = parseInt(m[0], 10), t0 = null, dur = 1100;
      function frame(t) {
        if (t0 === null) t0 = t;
        var k = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - k, 3);
        el.textContent = txt.replace(m[0], String(Math.round(end * e)));
        if (k < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in", "in-view");
        if (en.target.closest("#precios")) countUps();
        io.unobserve(en.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    targets.forEach(function (el) { io.observe(el); });
  } else { showAll(); }
  // el titular del hero entra a la vez que su bloque
  if (h1.parentNode) h1.parentNode.classList.add("hero__copy");

  /* Barra de anuncio: cierre recordado solo durante la visita */
  var announce = $("#announce"), closeBtn = $("#announce-close");
  try { if (sessionStorage.getItem("bn-announce") === "closed") announce.hidden = true; } catch (e) {}
  closeBtn.hidden = false;
  closeBtn.addEventListener("click", function () {
    announce.hidden = true;
    try { sessionStorage.setItem("bn-announce", "closed"); } catch (e) {}
  });

  /* Cabecera: desenfoque solo al hacer scroll */
  var header = $("#header"), progress = $("#progress"), bigtype = $("#bigtype"), works = $("#trabajos");
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle("is-scrolled", y > 8);
    progress.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    if (!reduce && bigtype) {
      var r = works.getBoundingClientRect(), p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
      bigtype.style.transform = "translateX(" + Math.round(-p * 40 * 10) / 10 + "%)";
    }
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* Escenario del hero: parallax suave con el puntero */
  var stage = $("#stage");
  if (stage && !reduce && window.matchMedia("(hover: hover)").matches) {
    stage.parentNode.parentNode.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      stage.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      stage.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    stage.querySelectorAll(".chip").forEach(function (c) { c.style.setProperty("--d", c.getAttribute("data-depth") + "px"); });
  }

  /* Tarjetas: foco de luz y ligera inclinación */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".card, .work__card").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--x", (px * 100) + "%"); el.style.setProperty("--y", (py * 100) + "%");
        if (!reduce && el.classList.contains("in")) el.style.transform = "perspective(900px) rotateX(" + ((0.5 - py) * 5).toFixed(2) + "deg) rotateY(" + ((px - 0.5) * 6).toFixed(2) + "deg) translateY(-4px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
  }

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
