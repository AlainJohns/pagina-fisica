/* ==========================================================================
   Portafolio Docente en Física — Script principal
   - Navegación móvil, Scroll-spy y Reveal
   - Filtros TIC y Copiado de correo institucional
   - Renderizado KaTeX con fallback seguro
   - Visor modal de documentos del portafolio
   ========================================================================== */

(() => {
  'use strict';

  document.documentElement.classList.add('js-enabled');

  /* ------------------------------------------------------------------------
     1. Navegación móvil, Scroll-Spy y Reveal
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));

  function setMenuOpen(isOpen) {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    primaryNav.classList.toggle('is-open', isOpen);
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const nextState = navToggle.getAttribute('aria-expanded') !== 'true';
      setMenuOpen(nextState);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    });
  }

  // Scroll-spy para resaltar la sección activa
  const trackedSections = ['presentacion', 'propuesta', 'recursos', 'metodologias', 'tic', 'contacto']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (trackedSections.length > 0 && 'IntersectionObserver' in window) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          navLinks.forEach((link) => {
            const matches = link.dataset.section === activeId;
            link.classList.toggle('is-active', matches);
          });
        });
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0.01 }
    );

    trackedSections.forEach((sec) => spyObserver.observe(sec));
  }

  // Scroll-reveal con fallback seguro
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     2. Filtros de herramientas TIC
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const ticCards = Array.from(document.querySelectorAll('.tic-card'));
  const ticCount = document.getElementById('ticCount');

  function applyTicFilter(category) {
    let visible = 0;
    ticCards.forEach((card) => {
      const show = category === 'all' || card.dataset.category === category;
      card.classList.toggle('is-hidden', !show);
      if (show) visible += 1;
    });

    if (ticCount) {
      ticCount.textContent = `Mostrando ${visible} de ${ticCards.length} herramientas`;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      applyTicFilter(category);
    });
  });

  /* ------------------------------------------------------------------------
     3. Botones de copiar correo institucional
     ------------------------------------------------------------------------ */
  const copyButtons = Array.from(document.querySelectorAll('.copy-email-btn'));

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  copyButtons.forEach((btn) => {
    const labelEl = btn.querySelector('.copy-label');
    const originalText = labelEl ? labelEl.textContent : 'Copiar correo';
    let resetTimer = null;

    btn.addEventListener('click', async () => {
      const email = btn.dataset.email || 'juan.ibazeta1@unmsm.edu.pe';
      try {
        await copyText(email);
        btn.classList.add('is-copied');
        if (labelEl) labelEl.textContent = '¡Correo copiado!';
        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          btn.classList.remove('is-copied');
          if (labelEl) labelEl.textContent = originalText;
        }, 2200);
      } catch (_) {
        if (labelEl) labelEl.textContent = email;
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Renderizado seguro de ecuaciones con KaTeX
     ------------------------------------------------------------------------ */
  function renderMathEquations() {
    if (!window.katex || typeof window.katex.render !== 'function') return false;
    const mathNodes = document.querySelectorAll('.math-tex[data-tex]');
    mathNodes.forEach((node) => {
      if (node.dataset.katexRendered === 'true') return;
      const tex = node.dataset.tex || '';
      const displayMode = node.classList.contains('math-block');
      window.katex.render(tex, node, {
        displayMode,
        throwOnError: false,
      });
      node.dataset.katexRendered = 'true';
    });
    return true;
  }

  if (!renderMathEquations()) {
    window.addEventListener('load', renderMathEquations, { once: true });
  }

  /* ------------------------------------------------------------------------
     5. Visor modal de documentos del portafolio
     ------------------------------------------------------------------------ */
  function initDocModal() {
    const modal = document.getElementById('docModal');
    const titleEl = document.getElementById('docModalTitle');
    const frameEl = document.getElementById('docModalFrame');
    const openTabEl = document.getElementById('docModalOpenTab');
    const downloadEl = document.getElementById('docModalDownload');
    const closeBtn = document.getElementById('docModalClose');
    const triggers = Array.from(document.querySelectorAll('[data-doc-preview]'));

    if (!modal || !frameEl || triggers.length === 0) return;

    let lastTrigger = null;

    function openModal(trigger) {
      const previewUrl = trigger.dataset.docPreview;
      if (!previewUrl) return;
      const downloadUrl = trigger.dataset.docDownload || previewUrl;
      const docTitle = trigger.dataset.docTitle || 'Vista previa del documento';

      lastTrigger = trigger;
      if (titleEl) titleEl.textContent = docTitle;
      frameEl.src = previewUrl;
      if (openTabEl) openTabEl.href = previewUrl;
      if (downloadEl) downloadEl.href = downloadUrl;

      modal.hidden = false;
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      if (modal.hidden) return;
      modal.classList.remove('is-open');
      modal.hidden = true;
      frameEl.src = 'about:blank';
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn));
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    modal.querySelectorAll('[data-modal-close]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  initDocModal();
})();
