/* =====================================================================
   main.js — shared behaviour for every page
   You normally do NOT need to edit this file. Content lives in content.js.
   ===================================================================== */
(function () {
  "use strict";

  var S = window.SITE || {};
  var page = document.body.getAttribute("data-page") || "";

  /* ---------- small helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function filled(v) {
    if (Array.isArray(v)) return v.length > 0;
    if (v && typeof v === "object") return Object.keys(v).some(function (k) { return filled(v[k]); });
    return v !== undefined && v !== null && String(v).trim() !== "";
  }
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, S);
  }
  function emailAddress() {
    return S.email ? S.email.user + "@" + S.email.domain : "";
  }
  function mailto(subject) {
    return "mailto:" + emailAddress() + (subject ? "?subject=" + encodeURIComponent(subject) : "");
  }

  /* ---------- icons (inline SVG, line style) ---------- */
  var I = {
    star: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><rect x="5.6" y="5.6" width="12.8" height="12.8"/><rect x="5.6" y="5.6" width="12.8" height="12.8" transform="rotate(45 12 12)"/><circle cx="12" cy="12" r="2.2"/></svg>',
    user: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
    video: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="2.5" y="5.5" width="14" height="13" rx="2"/><path d="M16.5 10l5-3v10l-5-3z"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6.5v13"/></svg>',
    mosque: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 3c-3.5 2.2-5.5 4.6-5.5 7.5h11C17.5 7.6 15.5 5.2 12 3z"/><path d="M5 10.5h14V21H5z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/><path d="M2.5 21V9.5M21.5 21V9.5"/><path d="M12 1.5v1.5"/></svg>',
    school: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/><path d="M22 9v6"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-9-9.3C2 7.4 4.2 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.8 1.1-1.7 2.7-2.8 4.7-2.8 3.1 0 5.3 2.9 4.3 6.2C19.5 15.4 12 20 12 20z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="M3 6l9 7 9-7"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    download: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M4 20h16"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    audio: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>'
  };

  /* Eight-pointed star tiling, used as a faint background pattern */
  var patternCount = 0;
  function pattern() {
    var id = "khatam-" + (++patternCount);
    return '<svg class="pattern" aria-hidden="true" width="100%" height="100%"><defs>' +
      '<pattern id="' + id + '" width="72" height="72" patternUnits="userSpaceOnUse">' +
      '<g fill="none" stroke="currentColor" stroke-width="1">' +
      '<rect x="21" y="21" width="30" height="30"/><rect x="21" y="21" width="30" height="30" transform="rotate(45 36 36)"/>' +
      '<circle cx="36" cy="36" r="5"/><path d="M0 0l15 15M72 0L57 15M0 72l15-15M72 72L57 57"/>' +
      '</g></pattern></defs><rect width="100%" height="100%" fill="url(#' + id + ')"/></svg>';
  }

  var ARCH_PATH = "M0 125V46C0 24 30 15 50 0C70 15 100 24 100 46V125Z";
  function archFrame(cls) {
    return '<svg class="arch-frame ' + cls + '" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true"><path d="' + ARCH_PATH + '"/></svg>';
  }

  /* ---------- navigation ---------- */
  var NAV = [
    { id: "about", label: "About", href: "about.html" },
    { id: "books", label: "Books", href: "books.html" },
    { id: "lectures", label: "Lectures", href: "lectures.html" },
    { id: "hasby-robby", label: "Hasby Robby", href: "hasby-robby.html" },
    { id: "madrasah", label: "Madrasah", href: "madrasah.html" },
    { id: "counselling", label: "Counselling", href: "counselling.html" },
    { id: "contact", label: "Contact", href: "contact.html" }
  ];
  function navLinks() {
    return NAV.map(function (n) {
      return '<li><a href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : "") + ">" + n.label + "</a></li>";
    }).join("");
  }

  function buildHeader() {
    var mount = $("#site-header");
    if (!mount) return;
    mount.outerHTML =
      '<header class="site-header"><div class="container header-inner">' +
        '<a class="brand" href="index.html" aria-label="' + esc(S.name) + ', home">' +
          '<span class="mini-arch"><span class="arch-photo"><img src="assets/images/portrait.jpg" alt="" width="854" height="1280" style="width:var(--portrait-zoom);left:var(--portrait-x);top:var(--portrait-y)"></span></span>' +
          '<span class="brand-name">' + esc(S.name) + "</span>" +
        "</a>" +
        '<nav class="site-nav" aria-label="Main"><ul class="nav-list">' + navLinks() + "</ul></nav>" +
        '<div class="header-actions">' +
          '<button class="icon-btn theme-toggle" type="button" aria-label="Switch to dark mode">' +
            '<span class="theme-icon">' + I.moon + '</span><span class="theme-label">Dark</span></button>' +
          '<button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">' + I.menu + "</button>" +
        "</div>" +
      "</div></header>" +
      '<div class="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>' +
        '<div class="mobile-menu-top"><a class="brand" href="index.html"><span class="brand-name">' + esc(S.name) + "</span></a>" +
        '<button class="icon-btn menu-close" type="button" aria-label="Close menu">' + I.close + "</button></div>" +
        '<nav aria-label="Mobile"><ul><li><a href="index.html"' + (page === "home" ? ' aria-current="page"' : "") + ">Home</a></li>" + navLinks() + "</ul></nav>" +
        '<p class="mobile-foot">Lagos, Nigeria · <a href="privacy.html">Privacy</a></p>' +
      "</div>";
  }


  /* ---------- brand icons for social platforms (inline SVG, brand colours) ---------- */
  var brandCount = 0;
  function brandIcon(name) {
    var id = "bg" + (++brandCount);
    var c = function (fill) { return '<circle cx="12" cy="12" r="12" fill="' + fill + '"/>'; };
    var grad = function (stops) {
      return '<defs><linearGradient id="' + id + '" x1="0" y1="1" x2="1" y2="0">' + stops + "</linearGradient></defs>";
    };
    var svg = function (inner) { return '<svg class="brand-icon" viewBox="0 0 24 24" aria-hidden="true">' + inner + "</svg>"; };
    switch (name) {
      case "YouTube":
        return svg(c("#FF0000") + '<rect x="5" y="7.5" width="14" height="9" rx="2.6" fill="#fff"/><path d="M10.6 9.8v4.4l3.8-2.2z" fill="#FF0000"/>');
      case "Facebook":
        return svg(c("#1877F2") + '<path fill="#fff" d="M13.4 20v-6.2h2.1l.4-2.5h-2.5V9.8c0-.7.3-1.2 1.3-1.2h1.3V6.4c-.3 0-1.1-.1-2-.1-2 0-3.3 1.2-3.3 3.4v1.6H8.5v2.5h2.2V20z"/>');
      case "Instagram":
        return svg(grad('<stop offset="0" stop-color="#FEDA75"/><stop offset=".3" stop-color="#FA7E1E"/><stop offset=".6" stop-color="#D62976"/><stop offset="1" stop-color="#4F5BD5"/>') +
          '<circle cx="12" cy="12" r="12" fill="url(#' + id + ')"/><rect x="6.3" y="6.3" width="11.4" height="11.4" rx="3.4" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="12" cy="12" r="2.8" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="15.3" cy="8.7" r=".9" fill="#fff"/>');
      case "Spotify":
        return svg(c("#1DB954") + '<g fill="none" stroke="#121212" stroke-linecap="round"><path d="M6.8 9.4c3.6-1.1 7.5-.8 10.6 1" stroke-width="1.9"/><path d="M7.4 12.4c3-.8 6.2-.5 8.8.9" stroke-width="1.6"/><path d="M8 15.2c2.4-.6 4.8-.4 6.9.7" stroke-width="1.3"/></g>');
      case "Audiomack":
        return svg(c("#FFA200") + '<g fill="#fff"><rect x="5.6" y="11" width="1.5" height="3" rx=".75"/><rect x="8.1" y="9" width="1.5" height="7" rx=".75"/><rect x="10.6" y="6.8" width="1.5" height="10.4" rx=".75"/><rect x="13.1" y="8.6" width="1.5" height="7.8" rx=".75"/><rect x="15.6" y="10.2" width="1.5" height="4.6" rx=".75"/><rect x="18.1" y="11.4" width="1.3" height="2.2" rx=".65"/></g>');
      case "Apple Music":
        return svg(grad('<stop offset="0" stop-color="#FA233B"/><stop offset="1" stop-color="#FB5C74"/>') +
          '<circle cx="12" cy="12" r="12" fill="url(#' + id + ')"/><g fill="#fff"><path d="M9.6 8.4l6.6-1.6v1.6l-6.6 1.6z"/><rect x="9.6" y="8.6" width="1.3" height="7.6"/><rect x="14.9" y="7.2" width="1.3" height="7.8"/><circle cx="8.9" cy="16.2" r="1.9"/><circle cx="14.2" cy="15" r="1.9"/></g>');
      case "WhatsApp":
        return svg(c("#25D366") + '<path fill="#fff" d="M12 5.2a6.7 6.7 0 0 0-5.8 10.1l-.9 3.4 3.5-.9A6.7 6.7 0 1 0 12 5.2zm0 12.2c-1 0-2-.3-2.9-.8l-.2-.1-2 .5.5-2-.1-.2A5.5 5.5 0 1 1 12 17.4zm3-4.1c-.2-.1-1-.5-1.1-.5-.2-.1-.3-.1-.4.1l-.5.6c-.1.1-.2.1-.4 0a4.5 4.5 0 0 1-2.2-1.9c-.2-.3.2-.3.5-1 .1-.1 0-.2 0-.3l-.5-1.2c-.1-.3-.3-.3-.4-.3h-.3a.6.6 0 0 0-.5.2c-.2.2-.7.6-.7 1.5s.7 1.8.8 1.9c.1.1 1.4 2.1 3.3 2.9 1.2.5 1.7.6 2.3.5.4-.1 1-.4 1.2-.8.1-.4.1-.7.1-.8-.1 0-.2-.1-.4-.2z"/>');
      case "TikTok":
        return svg(c("#000") + '<path fill="#25F4EE" d="M12.4 5.6h2.1c.2 1.6 1.4 2.9 3 3.1v2.1c-1.1 0-2.1-.3-3-.9v4.6a4 4 0 1 1-4-4l.6.1v2.2a1.9 1.9 0 1 0 1.3 1.8z" transform="translate(-.6 -.4)"/><path fill="#FE2C55" d="M12.4 5.6h2.1c.2 1.6 1.4 2.9 3 3.1v2.1c-1.1 0-2.1-.3-3-.9v4.6a4 4 0 1 1-4-4l.6.1v2.2a1.9 1.9 0 1 0 1.3 1.8z" transform="translate(.6 .4)"/><path fill="#fff" d="M12.4 5.6h2.1c.2 1.6 1.4 2.9 3 3.1v2.1c-1.1 0-2.1-.3-3-.9v4.6a4 4 0 1 1-4-4l.6.1v2.2a1.9 1.9 0 1 0 1.3 1.8z"/>');
      default:
        return "";
    }
  }

  function socialItems(cls) {
    return (S.social || []).filter(function (s) { return filled(s.url); }).map(function (s) {
      return '<a class="' + cls + '" href="' + esc(s.url) + '" target="_blank" rel="noopener">' +
        (brandIcon(s.name) ? '<span class="badge badge-brand" aria-hidden="true">' + brandIcon(s.name) + "</span>" : '<span class="badge" aria-hidden="true">' + esc(s.short) + "</span>") + esc(s.name) +
        '<span class="visually-hidden"> (opens in a new tab)</span></a>';
    });
  }

  function buildFooter() {
    var mount = $("#site-footer");
    if (!mount) return;
    var year = new Date().getFullYear();
    var socials = socialItems("").map(function (a) { return "<li class=\"footer-social\">" + a + "</li>"; }).join("");
    if (S.whatsapp && filled(S.whatsapp.number)) socials += '<li class="footer-social"><a href="' + esc(waUrl("As-salamu alaykum Sheik, I am contacting you from your website.")) + '" target="_blank" rel="noopener"><span class="badge badge-brand" aria-hidden="true">' + brandIcon("WhatsApp") + "</span>WhatsApp<span class=\"visually-hidden\"> (opens in a new tab)</span></a></li>";
    mount.outerHTML =
      '<footer class="site-footer">' + pattern() + '<div class="container">' +
        '<div class="footer-grid">' +
          "<div>" +
            '<p class="footer-brand">' + esc(S.name).replace("Al-Hareery", '<span class="nowrap">Al-Hareery</span>') + "</p>" +
            "<p>Islamic Scholar · Lecturer · Author · Marriage Counsellor</p>" +
            '<p class="footer-ar" lang="ar" dir="rtl">' + esc(S.madrasah && S.madrasah.nameArabic) + "</p>" +
          "</div>" +
          '<div><h2>Explore</h2><ul><li><a href="index.html">Home</a></li>' +
            NAV.slice(0, 3).map(function (n) { return '<li><a href="' + n.href + '">' + n.label + "</a></li>"; }).join("") +
            '<li><a href="counselling.html">Counselling</a></li><li><a href="contact.html">Contact</a></li></ul></div>' +
          "<div><h2>Institutions</h2><ul>" +
            '<li><a href="about.html#hrigf">Hasby Rabby Islamic Global Foundation</a></li>' +
            '<li><a href="hasby-robby.html">Hasby Robby Global Family</a></li>' +
            '<li><a href="madrasah.html">Mu\'assasatu Hasby Rabby</a></li></ul></div>' +
          "<div><h2>Follow</h2><ul>" + socials + "</ul></div>" +
        "</div>" +
        '<div class="footer-bottom"><span>© ' + year + " " + esc(S.name) + '</span><a href="privacy.html">Privacy notice</a></div>' +
      "</div></footer>";
  }

  /* ---------- theme ---------- */
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") ||
      (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  function paintToggle() {
    var btn = $(".theme-toggle");
    if (!btn) return;
    var dark = currentTheme() === "dark";
    $(".theme-icon", btn).innerHTML = dark ? I.sun : I.moon;
    $(".theme-label", btn).textContent = dark ? "Light" : "Dark";
    btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
  function initTheme() {
    if (!document.documentElement.getAttribute("data-theme")) {
      document.documentElement.setAttribute("data-theme", currentTheme());
    }
    paintToggle();
    var btn = $(".theme-toggle");
    if (btn) btn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
      paintToggle();
    });
  }

  /* ---------- mobile menu (with focus trap) ---------- */
  function initMenu() {
    var openBtn = $(".menu-btn"), menu = $("#mobile-menu");
    if (!openBtn || !menu) return;
    var closeBtn = $(".menu-close", menu);
    function focusables() { return $all("a, button", menu); }
    function open() {
      menu.hidden = false; document.body.classList.add("menu-open");
      openBtn.setAttribute("aria-expanded", "true"); closeBtn.focus();
    }
    function close() {
      menu.hidden = true; document.body.classList.remove("menu-open");
      openBtn.setAttribute("aria-expanded", "false"); openBtn.focus();
    }
    openBtn.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    menu.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { close(); return; }
      if (e.key !== "Tab") return;
      var f = focusables(), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------- generic content binding ----------
     data-text="path"      → fills text from content.js
     data-requires="path"  → hides the element when that content is empty */
  function bindContent() {
    $all("[data-text]").forEach(function (el) {
      var v = get(el.getAttribute("data-text"));
      if (filled(v)) el.textContent = v;
    });
    $all("[data-requires]").forEach(function (el) {
      var paths = el.getAttribute("data-requires").split(",");
      var ok = paths.every(function (p) { return filled(get(p.trim())); });
      if (!ok) el.hidden = true;
    });
  }

  /* ---------- email buttons and copy ---------- */
  function initEmail() {
    $all("[data-email-link]").forEach(function (a) {
      a.setAttribute("href", mailto(a.getAttribute("data-email-link")));
    });
    $all("[data-email-text]").forEach(function (el) { el.textContent = emailAddress(); });
    $all("[data-copy-email]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var status = btn.parentNode.parentNode.querySelector(".copy-status");
        function done(msg) { if (status) status.textContent = msg; }
        var text = emailAddress();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { done("Email address copied."); },
            function () { fallbackCopy(text) ? done("Email address copied.") : done("Please copy the address manually."); });
        } else {
          fallbackCopy(text) ? done("Email address copied.") : done("Please copy the address manually.");
        }
      });
    });
  }
  function fallbackCopy(text) {
    try {
      var t = document.createElement("textarea");
      t.value = text; t.setAttribute("readonly", ""); t.style.position = "absolute"; t.style.left = "-9999px";
      document.body.appendChild(t); t.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(t); return ok;
    } catch (e) { return false; }
  }

  /* ---------- WhatsApp chat buttons ---------- */
  function waUrl(msg) {
    var W = S.whatsapp || {};
    return "https://wa.me/" + String(W.number || "").replace(/\D/g, "") + (msg ? "?text=" + encodeURIComponent(msg) : "");
  }
  function initWhatsApp() {
    var W = S.whatsapp || {}, on = filled(W.number);
    $all("[data-whatsapp-chat]").forEach(function (a) {
      if (!on) { a.hidden = true; return; }
      a.setAttribute("href", waUrl(a.getAttribute("data-whatsapp-chat")));
      if (!a.querySelector(".badge-brand")) a.insertAdjacentHTML("afterbegin", '<span class="wa-icon" aria-hidden="true">' + brandIcon("WhatsApp") + "</span>");
    });
    $all("[data-whatsapp-text]").forEach(function (el) {
      if (!on) { el.hidden = true; return; }
      el.textContent = W.display || W.number;
    });
  }

  /* ---------- social / platform lists ---------- */
  function renderSocial() {
    $all("[data-render='social']").forEach(function (el) {
      el.innerHTML = socialItems("platform").join("");
    });
  }


  /* ---------- featured short audio (tap to play) ---------- */
  function fmt(t) { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ":" + (t % 60 < 10 ? "0" : "") + (t % 60); }
  function renderFeaturedAudio() {
    var A = S.featuredAudio || {};
    $all("[data-render='featured-audio']").forEach(function (el) {
      if (!filled(A.file)) { el.hidden = true; return; }
      el.innerHTML =
        '<div class="mini-player">' +
          '<button class="mp-btn" type="button" aria-label="Play: ' + esc(A.title) + '">' + I.play + "</button>" +
          '<div class="mp-info"><span class="mp-title">' + esc(A.title) + "</span>" +
            '<span class="mp-bar" aria-hidden="true"><span class="mp-fill"></span></span></div>' +
          '<span class="mp-time">' + esc(A.duration || "") + "</span>" +
          '<audio preload="none" src="' + esc(A.file) + '"></audio>' +
        "</div>";
      var box = $(".mini-player", el), btn = $(".mp-btn", el), audio = $("audio", el),
          fill = $(".mp-fill", el), time = $(".mp-time", el);
      var PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
      function paint(playing) {
        btn.innerHTML = playing ? PAUSE : I.play;
        btn.setAttribute("aria-label", (playing ? "Pause: " : "Play: ") + A.title);
        box.classList.toggle("is-playing", playing);
      }
      btn.addEventListener("click", function () {
        if (audio.paused) {
          $all("audio").forEach(function (a) { if (a !== audio) a.pause(); });
          var p = audio.play(); if (p && p.catch) p.catch(function () { paint(false); });
        } else { audio.pause(); }
      });
      audio.addEventListener("play", function () { paint(true); });
      audio.addEventListener("pause", function () { paint(false); });
      audio.addEventListener("timeupdate", function () {
        if (audio.duration) {
          fill.style.width = (audio.currentTime / audio.duration * 100) + "%";
          time.textContent = fmt(audio.duration - audio.currentTime);
        }
      });
      audio.addEventListener("ended", function () { fill.style.width = "0%"; time.textContent = A.duration || fmt(audio.duration); audio.currentTime = 0; });
    });
  }

  /* ---------- lecture links (open the official platforms) ---------- */
  function socialUrl(name) {
    var s = (S.social || []).filter(function (x) { return x.name === name && filled(x.url); })[0];
    return s ? s.url : "";
  }
  function initEmbeds() {
    $all("[data-embed='youtube']").forEach(function (el) {
      var url = socialUrl("YouTube");
      if (!url) { el.hidden = true; return; }
      el.innerHTML =
        '<a class="embed embed-video embed-link" href="' + esc(url) + '" target="_blank" rel="noopener">' +
          '<span class="embed-poster">' + pattern() + '<span class="play">' + I.play + "</span>" +
          '<span class="poster-title">Watch his lectures on YouTube</span>' +
          '<span class="poster-note">Opens the official YouTube channel</span></span></a>';
    });
    $all("[data-embed='spotify']").forEach(function (el) {
      var items = [
        ["Spotify", "Listen on Spotify"],
        ["Audiomack", "Listen on Audiomack"],
        ["Apple Music", "Listen on Apple Music"]
      ].filter(function (p) { return socialUrl(p[0]); });
      if (!items.length) { el.hidden = true; return; }
      el.innerHTML = '<div class="listen-list">' + items.map(function (p) {
        var s = (S.social || []).filter(function (x) { return x.name === p[0]; })[0];
        return '<a class="listen-card" href="' + esc(s.url) + '" target="_blank" rel="noopener">' +
          '<span class="listen-icon">' + I.audio + "</span>" +
          '<span class="listen-text"><span class="listen-title">' + esc(p[1]) + "</span>" +
          '<span class="listen-note">Official ' + esc(p[0]) + " page</span></span>" +
          '<span class="listen-arrow">' + I.arrow + "</span>" +
          '<span class="visually-hidden"> (opens in a new tab)</span></a>';
      }).join("") + "</div>";
    });
  }

  function renderLectureItems() {
    var items = (S.lectures && S.lectures.items) || [];
    $all("[data-render='lecture-items']").forEach(function (el) {
      var limit = parseInt(el.getAttribute("data-limit") || "0", 10);
      var list = limit ? items.slice(0, limit) : items;
      if (!list.length) { (el.closest("[data-hide-empty]") || el).hidden = true; return; }
      el.innerHTML = list.map(function (l) {
        var href = l.youtubeId ? "https://www.youtube.com/watch?v=" + encodeURIComponent(l.youtubeId) : l.audioUrl;
        return '<li><a class="lecture-item" href="' + esc(href) + '" target="_blank" rel="noopener">' +
          '<span class="li-play">' + I.play + '</span><span class="li-title">' + esc(l.title) + "</span>" +
          (l.category ? '<span class="li-tag">' + esc(l.category) + "</span>" : "") + "</a></li>";
      }).join("");
    });
  }

  /* ---------- books ---------- */
  function coverHTML(b) {
    if (filled(b.cover)) return '<div class="cover"><img src="' + esc(b.cover) + '" alt="Cover of ' + esc(b.titleArabic) + '" loading="lazy"></div>';
    return '<div class="cover cover-auto" aria-hidden="true">' +
      '<span class="cover-star top">' + I.star + "</span>" +
      '<span class="cover-title" lang="ar" dir="rtl">' + esc(b.titleArabic) + "</span>" +
      '<span class="cover-star bottom">' + I.star + "</span></div>";
  }
  function bookCard(b, i) {
    return '<button class="book-card" type="button" data-book="' + i + '" aria-haspopup="dialog">' +
      coverHTML(b) +
      '<span class="book-body"><span class="book-title" lang="ar" dir="rtl">' + esc(b.titleArabic) + "</span>" +
      (b.titleEnglish ? '<span class="book-desc">' + esc(b.titleEnglish) + "</span>" : "") +
      '<span class="book-desc">' + esc(b.description) + "</span>" +
      '<span class="book-cat">' + esc(b.category) + "</span></span></button>";
  }
  function renderBooks() {
    var books = S.books || [];
    $all("[data-render='books']").forEach(function (el) {
      var limit = parseInt(el.getAttribute("data-limit") || "0", 10);
      var list = limit ? books.slice(0, limit) : books;
      el.innerHTML = list.map(function (b) { return bookCard(b, books.indexOf(b)); }).join("");
    });

    // Filters + search (library page only)
    var filterBox = $("[data-render='book-filters']");
    var grid = $("#library");
    if (filterBox && grid) {
      var cats = ["All"].concat(books.map(function (b) { return b.category; }).filter(function (c, i, a) { return c && a.indexOf(c) === i; }));
      filterBox.innerHTML = cats.map(function (c, i) {
        return '<button class="chip" type="button" aria-pressed="' + (i === 0) + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
      }).join("") +
        '<label class="visually-hidden" for="book-search">Search books</label>' +
        '<input class="search" id="book-search" type="search" placeholder="Search by title or description" autocomplete="off">';
      var active = "All", q = "";
      var note = $("#library-empty");
      function apply() {
        var shown = 0;
        $all(".book-card", grid).forEach(function (card) {
          var b = books[+card.getAttribute("data-book")];
          var hay = (b.titleArabic + " " + b.titleEnglish + " " + b.description + " " + b.category).toLowerCase();
          var ok = (active === "All" || b.category === active) && (!q || hay.indexOf(q) > -1);
          card.hidden = !ok; if (ok) shown++;
        });
        if (note) note.hidden = shown > 0;
      }
      filterBox.addEventListener("click", function (e) {
        var chip = e.target.closest(".chip"); if (!chip) return;
        active = chip.getAttribute("data-cat");
        $all(".chip", filterBox).forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
        apply();
      });
      $("#book-search").addEventListener("input", function (e) { q = e.target.value.trim().toLowerCase(); apply(); });
    }

    // Book details dialog
    var dlg = $("#book-dialog");
    document.addEventListener("click", function (e) {
      var card = e.target.closest && e.target.closest(".book-card");
      if (!card) return;
      var b = books[+card.getAttribute("data-book")];
      if (!dlg || typeof dlg.showModal !== "function") { window.location.href = "books.html"; return; }
      var meta = [["Year", b.year], ["Publisher", b.publisher], ["Pages", b.pages], ["ISBN", b.isbn]]
        .filter(function (m) { return filled(m[1]); })
        .map(function (m) { return "<li><strong>" + m[0] + ":</strong> " + esc(m[1]) + "</li>"; }).join("");
      dlg.innerHTML =
        '<button class="icon-btn dialog-close" type="button" aria-label="Close">' + I.close + "</button>" +
        '<div class="dialog-inner">' + coverHTML(b) + "<div>" +
          '<span class="eyebrow">' + esc(b.category) + "</span>" +
          '<h2 id="book-dialog-title" lang="ar" dir="rtl" style="font-family:var(--font-ar);font-size:1.9rem;line-height:1.6">' + esc(b.titleArabic) + "</h2>" +
          (b.titleEnglish ? "<p><em>" + esc(b.titleEnglish) + "</em></p>" : "") +
          "<p>" + esc(b.description) + "</p>" +
          '<p class="info-line">By ' + esc(S.name) + "</p>" +
          (meta ? '<ul class="meta-list">' + meta + "</ul>" : "") +
          (filled(b.download) ? '<a class="btn btn-primary" href="' + esc(b.download) + '" download>' + I.download + "Download</a>" : "") +
        "</div></div>";
      dlg.setAttribute("aria-labelledby", "book-dialog-title");
      dlg.showModal();
      $(".dialog-close", dlg).addEventListener("click", function () { dlg.close(); });
    });
    if (dlg) dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  }

  /* ---------- Hasby Robby + Madrasah ---------- */
  function headerImage(sel, src) {
    var el = $(sel);
    if (el && filled(src)) { el.classList.add("has-image"); el.style.backgroundImage = "url('" + src + "')"; }
  }
  function renderCards(el, items, map) {
    if (!el) return;
    if (!items || !items.length) { (el.closest("[data-hide-empty]") || el).hidden = true; return; }
    el.innerHTML = items.map(map).join("");
  }
  function renderSchedule(el, times) {
    if (!el) return;
    if (!times || !times.length) { el.hidden = true; return; }
    el.innerHTML = times.map(function (t) {
      return '<li><span class="sch-day">' + esc(t.day) + (t.time ? " · " + esc(t.time) : "") + '</span><span class="sch-what">' + esc(t.what) + "</span></li>";
    }).join("");
  }
  function renderGallery(el, photos) {
    if (!el) return;
    if (!photos || !photos.length) { (el.closest("[data-hide-empty]") || el).hidden = true; return; }
    el.innerHTML = photos.map(function (p, i) {
      return '<button type="button" data-lightbox="' + esc(p.src) + '" data-alt="' + esc(p.alt) + '"><img src="' + esc(p.thumb || p.src) + '" alt="' + esc(p.alt) + '" loading="lazy" width="400" height="400"></button>';
    }).join("");
  }
  function initLightbox() {
    var lb = $("#lightbox");
    if (!lb) return;
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-lightbox]");
      if (!b || typeof lb.showModal !== "function") return;
      lb.innerHTML = '<button class="icon-btn" type="button" aria-label="Close photo">' + I.close + "</button>" +
        '<figure style="margin:0"><img src="' + esc(b.getAttribute("data-lightbox")) + '" alt="' + esc(b.getAttribute("data-alt")) + '"><figcaption>' + esc(b.getAttribute("data-alt")) + "</figcaption></figure>";
      lb.showModal();
      $(".icon-btn", lb).focus();
      $(".icon-btn", lb).addEventListener("click", function () { lb.close(); });
    });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
  }

  function renderJourneys() {
    var J = (S.journeys || []).filter(function (j) { return j.photos && j.photos.length; });
    var list = $("#journeys-list");
    if (list) {
      if (!J.length) { (list.closest("[data-hide-empty]") || list).hidden = true; }
      else list.innerHTML = J.map(function (j) {
        var main = j.photos[0], rest = j.photos.slice(1);
        return '<article class="journey">' +
          '<button type="button" class="journey-main" data-lightbox="' + esc(main.src) + '" data-alt="' + esc(main.alt) + '"><img src="' + esc(main.thumb || main.src) + '" srcset="' + esc(main.thumb || main.src) + ' 640w, ' + esc(main.src) + ' 1280w" sizes="(max-width: 800px) 100vw, 60vw" alt="' + esc(main.alt) + '" loading="lazy" width="1280" height="854"></button>' +
          '<div class="journey-body">' + (j.date ? '<span class="card-when">' + esc(j.date) + "</span>" : "") +
          "<h3>" + esc(j.title) + "</h3>" + '<p class="journey-place">' + I.pin + esc(j.place) + "</p>" +
          (j.description ? "<p>" + esc(j.description) + "</p>" : "") +
          (rest.length ? '<div class="gallery journey-thumbs">' + rest.map(function (p) {
            return '<button type="button" data-lightbox="' + esc(p.src) + '" data-alt="' + esc(p.alt) + '"><img src="' + esc(p.thumb || p.src) + '" alt="' + esc(p.alt) + '" loading="lazy" width="320" height="320"></button>';
          }).join("") + "</div>" : "") +
          (j.credit ? '<p class="credit">' + esc(j.credit) + "</p>" : "") + "</div></article>";
      }).join("");
    }
    var teaser = $("#home-journey");
    if (teaser) {
      if (!J.length) { teaser.hidden = true; return; }
      var j = J[0], img = $("img", teaser);
      if (img) { img.src = j.photos[0].thumb || j.photos[0].src; img.alt = j.photos[0].alt; }
      var t = $("[data-journey-title]", teaser); if (t) t.textContent = j.title + ": " + j.place;
    }
  }

  function renderHasbyRobby() {
    var H = S.hasbyRobby; if (!H) return;
    headerImage(".page-hero[data-hero='hasby']", H.headerImage);
    renderSchedule($("#hr-times"), H.mosque && H.mosque.times);
    renderCards($("#hr-activities"), H.activities, function (a) {
      return '<article class="card">' + (filled(a.image) ? '<img src="' + esc(a.image) + '" alt="' + esc(a.title) + '" loading="lazy">' : "") +
        '<div class="card-body">' + (a.when ? '<span class="card-when">' + esc(a.when) + "</span>" : "") +
        "<h3>" + esc(a.title) + "</h3>" + (a.description ? "<p>" + esc(a.description) + "</p>" : "") + "</div></article>";
    });
    renderGallery($("#hr-gallery"), H.gallery);
    $all("[data-prayer-book]").forEach(function (a) { if (filled(H.prayerBook)) a.href = H.prayerBook; });
    $all("[data-maps='hasby']").forEach(function (a) { if (filled(H.mosque && H.mosque.mapsUrl)) a.href = H.mosque.mapsUrl; });
    $all("[data-whatsapp]").forEach(function (a) { if (filled(H.whatsapp)) a.href = H.whatsapp; });
  }
  function renderMadrasah() {
    var M = S.madrasah; if (!M) return;
    headerImage(".page-hero[data-hero='madrasah']", M.headerImage);
    renderCards($("#md-programmes"), M.programmes, function (p) {
      return '<article class="card"><div class="card-body">' + (p.schedule ? '<span class="card-when">' + esc(p.schedule) + "</span>" : "") +
        "<h3>" + esc(p.name) + "</h3>" + (p.description ? "<p>" + esc(p.description) + "</p>" : "") + "</div></article>";
    });
    renderGallery($("#md-gallery"), M.gallery);
    $all("[data-maps='madrasah']").forEach(function (a) { if (filled(M.mapsUrl)) a.href = M.mapsUrl; });
  }


  /* ---------- prayer book reader ---------- */
  function renderPrayerBook() {
    var H = S.hasbyRobby || {};
    $all(".pb-size").forEach(function (el) { if (filled(H.prayerBookSize)) el.textContent = "(" + H.prayerBookSize + ")"; });
    var box = $("#pb-pages");
    if (!box) return;
    var n = parseInt(H.prayerBookPages || 0, 10);
    if (!n) { box.innerHTML = '<p class="empty-note">The online reader is not available yet.</p>'; return; }
    var html = "", opts = "";
    for (var i = 1; i <= n; i++) {
      var num = (i < 10 ? "0" : "") + i;
      html += '<figure class="pb-page" id="page-' + i + '" style="margin:0">' +
        '<img src="assets/prayer-book/page-' + num + '.webp" width="1003" height="1423" alt="Prayer book, page ' + i + '"' +
        (i <= 2 ? "" : ' loading="lazy"') + ' decoding="async">' +
        '<figcaption class="pb-num">Page ' + i + " of " + n + "</figcaption></figure>";
      opts += '<option value="' + i + '">' + i + "</option>";
    }
    box.innerHTML = html;
    var sel = $("#pb-jump"), total = $("#pb-total");
    if (total) total.textContent = n;
    if (sel) {
      sel.innerHTML = opts;
      sel.addEventListener("change", function () {
        var t = $("#page-" + sel.value);
        if (t) t.scrollIntoView({ behavior: "auto", block: "start" }); // instant jump: skipped pages are not downloaded
      });
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { if (en.isIntersecting) sel.value = en.target.id.replace("page-", ""); });
        }, { rootMargin: "-45% 0px -50% 0px" });
        $all(".pb-page", box).forEach(function (p) { io.observe(p); });
      }
    }
  }

  /* ---------- picture on a homepage card ---------- */
  function renderPanelImages() {
    $all("[data-panel-image]").forEach(function (el) {
      var src = get(el.getAttribute("data-panel-image"));
      if (!filled(src)) return;
      el.insertAdjacentHTML("beforeend", '<img src="' + esc(src) + '" alt="" loading="lazy">');
      var mark = $(".panel-mark", el); if (mark) mark.hidden = true;
    });
  }

  /* ---------- homepage extras ---------- */
  function renderHomeExtras() {
    var st = $("#home-stats");
    if (st && S.home && S.home.stats && S.home.stats.length) {
      st.hidden = false;
      $(".stats", st).innerHTML = S.home.stats.map(function (s) {
        return '<div><div class="stat-value">' + esc(s.value) + '</div><div class="stat-label">' + esc(s.label) + "</div></div>";
      }).join("");
    }
    var qb = $("#home-quote");
    if (qb && S.home && S.home.quote && (filled(S.home.quote.arabic) || filled(S.home.quote.english))) qb.hidden = false;
  }

  /* ---------- tabs (lectures page) ---------- */
  function initTabs() {
    $all("[role='tablist']").forEach(function (list) {
      var tabs = $all("[role='tab']", list);
      function select(tab) {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute("aria-selected", String(on));
          t.tabIndex = on ? 0 : -1;
          $("#" + t.getAttribute("aria-controls")).hidden = !on;
        });
      }
      tabs.forEach(function (t, i) {
        t.addEventListener("click", function () { select(t); });
        t.addEventListener("keydown", function (e) {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            var n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
            select(n); n.focus();
          }
        });
      });
      if (location.hash === "#audio") { var a = $("#tab-audio"); if (a) select(a); }
    });
  }

  /* ---------- decoration ---------- */
  function decorate() {
    $all("[data-pattern]").forEach(function (el) { el.insertAdjacentHTML("afterbegin", pattern()); });
    $all("[data-icon]").forEach(function (el) { var k = el.getAttribute("data-icon"); if (I[k]) el.innerHTML = I[k]; });
    $all(".arch").forEach(function (el) {
      if (!$(".arch-frame", el)) el.insertAdjacentHTML("beforeend", archFrame("f1") + archFrame("f2") + '<span class="arch-star">' + I.star + "</span>");
    });
    $all("[data-divider]").forEach(function (el) { el.innerHTML = I.star; });
  }

  /* ---------- gentle reveal on scroll ---------- */
  function initReveal() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    $all("main .section > .container > *").forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }

  /* ---------- start ---------- */
  buildHeader();
  buildFooter();
  initTheme();
  initMenu();
  decorate();
  bindContent();
  initEmail();
  initWhatsApp();
  renderSocial();
  initEmbeds();
  renderFeaturedAudio();
  renderLectureItems();
  renderBooks();
  renderHasbyRobby();
  renderMadrasah();
  renderJourneys();
  renderPrayerBook();
  renderHomeExtras();
  renderPanelImages();
  initTabs();
  initLightbox();
  initReveal();
})();
