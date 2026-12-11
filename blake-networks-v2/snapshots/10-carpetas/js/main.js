/* ==========================================================================
   Blake Networks v2 · JavaScript
   La web se ve completa sin JS; esto solo añade mejoras.
   El idioma lo marca <html lang="en|es">: hay una página por idioma (/ y /es/).
   ========================================================================== */

/* ----- Configuración editable ----- */
const CONFIG = {
  // Dirección que recibe el formulario. Vacía = modo de prueba (no se envía nada).
  // Opciones: Netlify Forms ("/") o una función propia. Ver README.md.
  formEndpoint: "",
  formFormat: "json", // "json" (Supabase, funciones propias) o "urlencoded" (Netlify Forms)
  instagram: "https://www.instagram.com/blake.networks/",
  email: "", // Vacío = no se muestra el email

  // Precios en euros. Se muestran con el formato de cada idioma (€400 / 400 €).
  precioDesde: 400,
  mantenimiento: 25,

  // Logos de clientes bajo el hero. Vacío = la fila no se muestra.
  // Cada logo: { name: "Nombre del negocio", src: "/assets/logos/nombre.svg", url: "https://…" (opcional) }
  // Pon solo logos de clientes que hayan dado permiso para aparecer.
  clientLogos: []
};

(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var LANG = document.documentElement.lang === "es" ? "es" : "en";

  /* ----- Textos que escribe el JavaScript, por idioma ----- */
  var STR = {
    en: {
      menu: "Menu", close: "Close", sending: "Sending…", from: "from ",
      errName: "Tell us your name.",
      errContact: "Enter a valid email or a phone number with at least 9 digits.",
      errType: "Choose the type of business.",
      errBudget: "Choose an option.",
      errPrivacy: "We need you to accept the privacy policy.",
      review: "Check the highlighted fields.",
      testMode: "Test mode: the form isn't connected yet. Nothing has been sent.",
      failed: "We couldn't send it. Try again or message us on Instagram."
    },
    es: {
      menu: "Menú", close: "Cerrar", sending: "Enviando…", from: "desde ",
      errName: "Dinos tu nombre.",
      errContact: "Escribe un email válido o un teléfono de al menos 9 cifras.",
      errType: "Elige el tipo de negocio.",
      errBudget: "Elige una opción.",
      errPrivacy: "Necesitamos que aceptes la política de privacidad.",
      review: "Revisa los campos marcados.",
      testMode: "Modo de prueba: el formulario todavía no está conectado. No se ha enviado nada.",
      failed: "No se ha podido enviar. Inténtalo de nuevo o escríbenos por Instagram."
    }
  }[LANG];

  /* ----- Idioma: anclas equivalentes y preferencia guardada ----- */
  var ES_TO_EN = { inicio: "home", servicios: "services", proceso: "process", clientes: "clients", precios: "pricing", preguntas: "faq", presupuesto: "quote", contenido: "content" };
  var EN_TO_ES = {};
  Object.keys(ES_TO_EN).forEach(function (k) { EN_TO_ES[ES_TO_EN[k]] = k; });
  function otherHash() {
    var h = location.hash.replace("#", "");
    var map = LANG === "en" ? EN_TO_ES : ES_TO_EN;
    return map[h] ? "#" + map[h] : "";
  }
  function savedLang() { try { return localStorage.getItem("bn-lang"); } catch (e) { return null; } }
  function saveLang(l) { try { localStorage.setItem("bn-lang", l); } catch (e) { /* sin almacenamiento: no pasa nada */ } }

  // Quien eligió español entra por "/" y llega a "/es/". Los enlaces directos a /es/ no se tocan.
  if (LANG === "en" && (location.pathname === "/" || location.pathname === "/index.html") && savedLang() === "es") {
    location.replace("/es/" + otherHash());
    return;
  }
  var langLink = $(".lang");
  if (langLink) {
    langLink.addEventListener("click", function () {
      saveLang(langLink.getAttribute("data-lang"));
      langLink.setAttribute("href", langLink.getAttribute("href").split("#")[0] + otherHash());
    });
  }

  /* ----- Precios desde CONFIG, con el formato de cada idioma ----- */
  (function applyPrices() {
    var desde = Number(CONFIG.precioDesde), mant = Number(CONFIG.mantenimiento);
    var fmt = function (n) {
      return LANG === "es" ? n.toLocaleString("es-ES") + " €" : "€" + n.toLocaleString("en-GB");
    };
    $$("[data-price]").forEach(function (el) {
      var kind = el.getAttribute("data-price"), txt = null;
      if (kind === "label" && isFinite(desde)) txt = STR.from + fmt(desde);
      else if (kind === "value" && isFinite(desde)) txt = fmt(desde);
      else if (kind === "maint" && isFinite(mant)) txt = fmt(mant) + (el.getAttribute("data-suffix") || "");
      if (txt !== null) el.textContent = txt;
    });
  })();

  /* ----- Fila de logos de clientes: solo si hay logos en CONFIG.clientLogos ----- */
  (function logosStrip() {
    var strip = $("#logos");
    var logos = Array.isArray(CONFIG.clientLogos) ? CONFIG.clientLogos.filter(function (l) { return l && l.src && l.name; }) : [];
    if (!strip || !logos.length) return;
    var list = $(".logos__list", strip);
    logos.forEach(function (l) {
      var li = document.createElement("li"), img = document.createElement("img");
      img.src = l.src; img.alt = l.name; img.loading = "lazy"; img.height = 32;
      if (l.url) {
        var a = document.createElement("a");
        a.href = l.url; a.target = "_blank"; a.rel = "noopener";
        a.appendChild(img); li.appendChild(a);
      } else { li.appendChild(img); }
      list.appendChild(li);
    });
    strip.hidden = false;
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
    btn.querySelector(".menu-btn__label").textContent = open ? STR.close : STR.menu;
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

  /* ----- Movimiento con el puntero: el logo se desplaza un poco.
     Solo en dispositivos con ratón y sin preferencia de movimiento reducido. ----- */
  if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    $$("[data-parallax]").forEach(function (el) {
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
  [".packages", ".steps", ".price-notes"].forEach(function (sel) {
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
      nombre: function (v) { return v.trim().length >= 2 ? "" : STR.errName; },
      contacto: function (v) {
        v = v.trim();
        var email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
        var phone = /^\d{9,15}$/.test(v.replace(/[\s().+-]/g, ""));
        return email || phone ? "" : STR.errContact;
      },
      tipo: function (v) { return v ? "" : STR.errType; },
      presupuesto: function (v) { return v ? "" : STR.errBudget; },
      privacidad: function (v, el) { return el.checked ? "" : STR.errPrivacy; }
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
      submitBtn.textContent = on ? STR.sending : submitLabel;
      submitBtn.setAttribute("aria-busy", String(on));
      form.classList.toggle("is-sending", on);
    }
    function showDone() { form.hidden = true; done.hidden = false; done.focus(); }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      notice.hidden = true;
      if (form.elements.web.value) { showDone(); return; } // bot: se finge éxito y no se envía
      var bad = names.filter(function (n) { return !check(n); });
      if (bad.length) { say("error", STR.review); form.elements[bad[0]].focus(); return; }
      if (!CONFIG.formEndpoint) { say("info", STR.testMode); return; }
      var data = {
        nombre: form.elements.nombre.value.trim(), contacto: form.elements.contacto.value.trim(),
        tipo: form.elements.tipo.value, presupuesto: form.elements.presupuesto.value,
        mensaje: form.elements.mensaje.value.trim(), privacidad: true, idioma: LANG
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
        .catch(function () { say("error", STR.failed); })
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
