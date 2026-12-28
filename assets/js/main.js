/* ==========================================================================
   Vinces, Ecuador — Interacciones mínimas en JavaScript nativo
   - Menú de navegación responsivo accesible
   - Transición del encabezado sobre el hero
   - Filtrado por categoría en Lugares de interés
   - Validación y confirmación del formulario de contacto (modo estático)
   - Revelado suave al desplazarse (respetando prefers-reduced-motion)
   ========================================================================== */

(() => {
  'use strict';

  /* 1. Encabezado sobre el hero */
  const header = document.querySelector('.site-header');
  if (header && header.classList.contains('is-hero')) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* 2. Menú móvil */
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  if (navToggle && siteNav) {
    const closeNav = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Abrir menú de navegación');
      siteNav.classList.remove('is-open');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeNav();
      } else {
        navToggle.setAttribute('aria-expanded', 'true');
        navToggle.setAttribute('aria-label', 'Cerrar menú de navegación');
        siteNav.classList.add('is-open');
        if (header && header.classList.contains('is-hero')) {
          header.classList.add('scrolled');
        }
      }
    });

    siteNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        closeNav();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  /* 3. Filtrado en Lugares de interés */
  const filterButtons = document.querySelectorAll('[data-filter]');
  const placeItems = document.querySelectorAll('[data-category]');
  if (filterButtons.length > 0 && placeItems.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-filter');
        filterButtons.forEach((other) => {
          other.setAttribute('aria-pressed', String(other === btn));
        });
        placeItems.forEach((item) => {
          const cat = item.getAttribute('data-category') || '';
          const match = selected === 'todos' || cat.split(' ').includes(selected);
          item.hidden = !match;
        });
      });
    });
  }

  /* 4. Validación y respuesta del formulario de contacto */
  const contactForm = document.getElementById('contacto-form');
  if (contactForm) {
    const statusBox = document.getElementById('form-status');
    const nameInput = document.getElementById('nombre');
    const emailInput = document.getElementById('correo');
    const subjectInput = document.getElementById('motivo');
    const messageInput = document.getElementById('mensaje');
    const mailtoFallback = document.getElementById('mailto-fallback');

    const setError = (input, text) => {
      const field = input.closest('.form-field');
      const errorEl = field ? field.querySelector('.field-error') : null;
      if (field) field.classList.toggle('has-error', Boolean(text));
      if (errorEl) errorEl.textContent = text;
      input.setAttribute('aria-invalid', text ? 'true' : 'false');
    };

    const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    const validateForm = () => {
      let valid = true;

      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        setError(nameInput, 'Ingresa tu nombre completo.');
        valid = false;
      } else {
        setError(nameInput, '');
      }

      if (!emailInput.value.trim() || !isValidEmail(emailInput.value.trim())) {
        setError(emailInput, 'Ingresa un correo electrónico válido.');
        valid = false;
      } else {
        setError(emailInput, '');
      }

      if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
        setError(messageInput, 'Escribe un mensaje de al menos 10 caracteres.');
        valid = false;
      } else {
        setError(messageInput, '');
      }

      return valid;
    };

    [nameInput, emailInput, messageInput].forEach((input) => {
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') {
          validateForm();
        }
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!validateForm()) {
        statusBox.hidden = false;
        statusBox.className = 'form-status error';
        statusBox.textContent = 'Por favor, revisa los campos marcados antes de enviar tu consulta.';
        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const nombre = nameInput.value.trim();
      const correo = emailInput.value.trim();
      const motivo = subjectInput ? subjectInput.value : 'Información turística';
      const mensaje = messageInput.value.trim();

      const body = encodeURIComponent(
        `Nombre: ${nombre}\nCorreo: ${correo}\nMotivo: ${motivo}\n\nMensaje:\n${mensaje}`
      );
      if (mailtoFallback) {
        mailtoFallback.href = `mailto:turismo@vinces-ejemplo.ec?subject=${encodeURIComponent('Consulta turística — ' + motivo)}&body=${body}`;
        mailtoFallback.hidden = false;
      }

      statusBox.hidden = false;
      statusBox.className = 'form-status success';
      statusBox.innerHTML =
        `<strong>Gracias, ${escapeHtml(nombre)}.</strong> Tu mensaje sobre <em>${escapeHtml(motivo)}</em> fue validado correctamente. ` +
        'Como este es un sitio estático de demostración, el envío al servidor aún no está conectado; puedes usar el enlace «Abrir en tu correo» si deseas enviarlo ahora.';

      contactForm.reset();
    });
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));
  }

  /* 5. Revelado progresivo */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    }
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
