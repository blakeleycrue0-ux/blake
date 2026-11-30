/* ==========================================================================
   Blake Networks v2 · JavaScript
   La web se ve completa sin JS; esto solo añade mejoras.
   ========================================================================== */

/* ----- Configuración editable ----- */
const CONFIG = {
  // Dirección que recibe el formulario. Vacía = modo de prueba (no se envía nada).
  // Opciones: Netlify Forms ("/") o una función propia. Ver README.md.
  formEndpoint: "",
  formFormat: "json", // "json" (Supabase, funciones propias) o "urlencoded" (Netlify Forms)
  instagram: "https://www.instagram.com/blake.networks/",
  email: "", // Vacío = no se muestra el email

  // Oferta Cyber Monday. Con promoActive = false desaparecen la barra, la etiqueta,
  // el precio tachado y "Oferta de hoy", y se muestra "desde" + precioOriginal.
  promoActive: true,
  precioOriginal: 400,
  precioOferta: 200,
  mantenimiento: 25 // sin descuento
};

(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----- Oferta y precios desde CONFIG (se aplica lo primero para no mostrar valores viejos) ----- */
  (function applyPromo() {
    var on = CONFIG.promoActive === true;
    var orig = Number(CONFIG.precioOriginal), oferta = Number(CONFIG.precioOferta), mant = Number(CONFIG.mantenimiento);
    var fmt = function (n) { return n.toLocaleString("es-ES") + " €"; };
    document.documentElement.classList.toggle("no-promo", !on);
    $$("[data-promo]").forEach(function (el) { if (on) { el.hidden = false; } else { el.remove(); } });
    $$("[data-price]").forEach(function (el) {
      var kind = el.getAttribute("data-price"), txt = null;
      if (kind === "old" && isFinite(orig)) txt = fmt(orig);
      else if (kind === "now") { if (on && isFinite(oferta)) txt = fmt(oferta); else if (isFinite(orig)) txt = "desde " + fmt(orig); }
      else if (kind === "from") { var v = on ? oferta : orig; if (isFinite(v)) txt = fmt(v); }
      else if (kind === "maint" && isFinite(mant)) txt = fmt(mant) + (el.getAttribute("data-suffix") || "");
      if (txt !== null) el.textContent = txt;
    });
  })();

  /* ----- Titular del hero: cada palabra con su índice para entrar en cascada ----- */
  var title = $(".hero__title");
  if (title && !reduceMotion) {
    var idx = 0;
    (function split(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            var w = document.createElement("span"), s = document.createElement("span");
            w.className = "w"; s.textContent = part; s.style.setProperty("--i", idx++);
            w.appendChild(s); frag.appendChild(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) { split(n); }
      });
    })(title);
  }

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

  /* ----- Movimiento con el puntero: el logo y las ventanas se desplazan un poco.
     Solo en dispositivos con ratón y sin preferencia de movimiento reducido. ----- */
  if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    ["#inicio", "#presupuesto"].forEach(function (sel) {
      var el = $(sel); if (!el) return;
      var raf = 0, nx = 0, ny = 0;
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        nx = (e.clientX - r.left) / r.width - 0.5; ny = (e.clientY - r.top) / r.height - 0.5;
        if (!raf) raf = requestAnimationFrame(function () {
          raf = 0; el.style.setProperty("--mx", nx.toFixed(3)); el.style.setProperty("--my", ny.toFixed(3));
        });
      });
      el.addEventListener("pointerleave", function () { el.style.setProperty("--mx", "0"); el.style.setProperty("--my", "0"); });
    });
  }

  /* ----- Aparición al hacer scroll (14 px y opacidad, 480 ms), con cascada en las listas.
     Respaldo: si el observador no actúa en 1,5 s, se muestra todo. ----- */
  var reveals = $$("[data-reveal]");
  [".packages", ".steps", ".works", ".price-notes"].forEach(function (sel) {
    var g = $(sel); if (!g) return;
    $$("[data-reveal]", g).forEach(function (el, i) { el.style.setProperty("--delay", (i * 90) + "ms"); });
  });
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

  /* ----- Formulario: validación en tiempo real y estados ----- */
  var form = $("#form");
  if (form) {
    var submitBtn = $("#form-submit"), notice = $("#form-notice"), done = $("#form-done");
    var submitLabel = submitBtn.textContent;
    submitBtn.disabled = false;
    var rules = {
      nombre: function (v) { return v.trim().length >= 2 ? "" : "Dinos tu nombre."; },
      contacto: function (v) {
        v = v.trim();
        var email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
        var phone = /^\d{9,15}$/.test(v.replace(/[\s().+-]/g, ""));
        return email || phone ? "" : "Escribe un email válido o un teléfono de al menos 9 cifras.";
      },
      tipo: function (v) { return v ? "" : "Elige el tipo de negocio."; },
      presupuesto: function (v) { return v ? "" : "Elige una opción."; },
      privacidad: function (v, el) { return el.checked ? "" : "Necesitamos que aceptes la política de privacidad."; }
    };
    var names = Object.keys(rules);
    function check(name) {
      var el = form.elements[name], err = $("#e-" + name);
      var msg = rules[name](el.value || "", el);
      err.textContent = msg; err.hidden = !msg;
      el.setAttribute("aria-invalid", msg ? "true" : "false");
      return !msg;
    }
    names.forEach(function (n) {
      var el = form.elements[n];
      el.addEventListener("blur", function () { if (el.type !== "checkbox") check(n); });
      var live = function () { if (el.getAttribute("aria-invalid") === "true") check(n); };
      el.addEventListener("input", live);
      el.addEventListener("change", function () { if (el.type === "checkbox" || el.tagName === "SELECT") check(n); else live(); });
    });
    function say(kind, text) {
      notice.className = "form__notice form__notice--" + kind;
      notice.textContent = text; notice.hidden = false;
    }
    function setSending(on) {
      submitBtn.disabled = on;
      submitBtn.textContent = on ? "Enviando…" : submitLabel;
      submitBtn.setAttribute("aria-busy", String(on));
      form.classList.toggle("is-sending", on);
    }
    function showDone() { form.hidden = true; done.hidden = false; done.focus(); }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      notice.hidden = true;
      if (form.elements.web.value) { showDone(); return; } // bot: se finge éxito y no se envía
      var bad = names.filter(function (n) { return !check(n); });
      if (bad.length) { say("error", "Revisa los campos marcados."); form.elements[bad[0]].focus(); return; }
      if (!CONFIG.formEndpoint) { say("info", "Modo de prueba: el formulario todavía no está conectado. No se ha enviado nada."); return; }
      var data = {
        nombre: form.elements.nombre.value.trim(), contacto: form.elements.contacto.value.trim(),
        tipo: form.elements.tipo.value, presupuesto: form.elements.presupuesto.value,
        mensaje: form.elements.mensaje.value.trim(), privacidad: true
      };
      var headers, body;
      if (CONFIG.formFormat === "urlencoded") {
        headers = { "Content-Type": "application/x-www-form-urlencoded" };
        body = new URLSearchParams(Object.assign({ "form-name": "presupuesto" }, data)).toString();
      } else {
        headers = { "Content-Type": "application/json" };
        body = JSON.stringify(data);
      }
      var ctl = ("AbortController" in window) ? new AbortController() : null;
      var timer = window.setTimeout(function () { if (ctl) ctl.abort(); }, 12000);
      setSending(true);
      fetch(CONFIG.formEndpoint, { method: "POST", headers: headers, body: body, signal: ctl ? ctl.signal : undefined })
        .then(function (r) { if (!r.ok) throw new Error("http " + r.status); showDone(); })
        .catch(function () { say("error", "No se ha podido enviar. Inténtalo de nuevo o escríbenos por Instagram."); })
        .then(function () { window.clearTimeout(timer); setSending(false); });
    });
  }

  /* ----- Enlaces y datos desde CONFIG ----- */
  $$("[data-instagram]").forEach(function (a) { if (CONFIG.instagram) a.href = CONFIG.instagram; });
  if (CONFIG.email) {
    ["#contact-email", "#footer-email"].forEach(function (sel) {
      var el = $(sel); if (!el) return;
      var a = $("a", el); a.href = "mailto:" + CONFIG.email; a.textContent = CONFIG.email;
      el.hidden = false;
    });
  }
  var year = $("#year"); if (year) year.textContent = new Date().getFullYear();
})();
