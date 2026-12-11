/* ==========================================================================
   AFT-Ouroboros Research — Client Runtime (Zero Dependencies)
   Aligned with site-commercial/assets/theme.js:
   - Dynamic Light/Dark mode (prefers-color-scheme + localStorage 'aft-theme')
   - Accessible responsive mobile navigation drawer
   - One-click clipboard helpers (academic email & BibTeX citation)
   - Epistemic Evidential Matrix filter chips (All / [MEASURED] / [VERIFIED])
   - Bilingual Institutional Abstract switcher (ES / EN)
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'aft-theme';
  var root = document.documentElement;
  var mql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function getStoredTheme() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch (e) {
      return null;
    }
  }

  function setStoredTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      /* Storage disabled — degrade gracefully */
    }
  }

  function getResolvedTheme() {
    var stored = getStoredTheme();
    if (stored) return stored;
    return mql && mql.matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;

    var toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      var isDark = theme === 'dark';
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      var label = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
      toggleBtn.setAttribute('aria-label', label);
      toggleBtn.setAttribute('title', label);
    }
  }

  function initTheme() {
    applyTheme(getResolvedTheme());

    var toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        var next = current === 'dark' ? 'light' : 'dark';
        setStoredTheme(next);
        applyTheme(next);
      });
    }

    if (mql) {
      var onSystemChange = function (event) {
        if (!getStoredTheme()) {
          applyTheme(event.matches ? 'dark' : 'light');
        }
      };
      if (typeof mql.addEventListener === 'function') {
        mql.addEventListener('change', onSystemChange);
      } else if (typeof mql.addListener === 'function') {
        mql.addListener(onSystemChange);
      }
    }
  }

  function initMobileNav() {
    var menuBtn = document.getElementById('nav-toggle');
    var drawer = document.getElementById('mobile-drawer');
    if (!menuBtn || !drawer) return;

    function setOpen(open) {
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
      drawer.setAttribute('data-open', String(open));
      drawer.hidden = !open;
    }

    setOpen(false);

    menuBtn.addEventListener('click', function () {
      var isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawer.addEventListener('click', function (event) {
      var link = event.target.closest('a');
      if (link) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        menuBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1120 && menuBtn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
      }
    });
  }

  function fallbackCopy(text, onDone) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      if (typeof onDone === 'function') onDone();
    } catch (e) {
      /* Clipboard unavailable */
    }
  }

  function copyText(text, triggerEl) {
    if (!text) return;

    function showCopied() {
      if (!triggerEl) return;
      var original = triggerEl.getAttribute('data-original-label') || triggerEl.textContent;
      triggerEl.setAttribute('data-original-label', original);
      triggerEl.textContent = 'Copiado';
      window.setTimeout(function () {
        triggerEl.textContent = original;
      }, 2200);
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(showCopied).catch(function () {
        fallbackCopy(text, showCopied);
      });
    } else {
      fallbackCopy(text, showCopied);
    }
  }

  function initCopyButtons() {
    var buttons = document.querySelectorAll('[data-copy], [data-copy-target]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var direct = btn.getAttribute('data-copy');
        if (direct) {
          copyText(direct, btn);
          return;
        }
        var targetId = btn.getAttribute('data-copy-target');
        if (targetId) {
          var targetEl = document.getElementById(targetId);
          if (targetEl) copyText(targetEl.textContent.trim(), btn);
        }
      });
    });
  }

  function initAbstractToggle() {
    var buttons = document.querySelectorAll('[data-abstract-lang]');
    var esPanel = document.getElementById('abstract-es');
    var enPanel = document.getElementById('abstract-en');
    if (!buttons.length || !esPanel || !enPanel) return;

    function setLang(lang) {
      var isEn = lang === 'en';
      esPanel.hidden = isEn;
      enPanel.hidden = !isEn;
      buttons.forEach(function (btn) {
        var active = btn.getAttribute('data-abstract-lang') === lang;
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLang(btn.getAttribute('data-abstract-lang'));
      });
    });
  }

  function initMatrixFilter() {
    var buttons = document.querySelectorAll('[data-filter-status]');
    var table = document.getElementById('results-table');
    var statusEl = document.getElementById('matrix-filter-status');
    if (!buttons.length || !table) return;

    var rows = Array.prototype.slice.call(table.querySelectorAll('tbody tr'));
    var total = rows.length;

    function applyFilter(filterKey) {
      var visibleCount = 0;
      rows.forEach(function (row) {
        var tags = (row.getAttribute('data-epistemic') || '').split(/\s+/);
        var match = filterKey === 'all' || tags.indexOf(filterKey) !== -1;
        row.hidden = !match;
        if (match) visibleCount += 1;
      });

      buttons.forEach(function (btn) {
        var active = btn.getAttribute('data-filter-status') === filterKey;
        btn.setAttribute('aria-pressed', String(active));
      });

      if (statusEl) {
        statusEl.textContent = 'Mostrando ' + visibleCount + ' de ' + total + ' registros';
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter-status') || 'all');
      });
    });
  }

  function init() {
    initTheme();
    initMobileNav();
    initCopyButtons();
    initAbstractToggle();
    initMatrixFilter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
