document.addEventListener('DOMContentLoaded', () => {
  // Desktop Platform dropdown
  document.querySelectorAll('[data-dropdown]').forEach((dropdown) => {
    const trigger = dropdown.querySelector('[data-dropdown-trigger]');
    const menu = dropdown.querySelector('[data-dropdown-menu]');
    const chevron = dropdown.querySelector('[data-dropdown-chevron]');
    if (!trigger || !menu) return;

    const setOpen = (open) => {
      trigger.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('hidden', !open);
      if (chevron) chevron.style.transform = open ? 'rotate(180deg)' : '';
    };

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    dropdown.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        trigger.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) setOpen(false);
    });
  });

  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', String(!isOpen));
      mobileMenu.classList.toggle('hidden', isOpen);
      iconOpen?.classList.toggle('hidden', !isOpen);
      iconClose?.classList.toggle('hidden', isOpen);
    });
  }

  // FAQ Accordions
  document.querySelectorAll('[data-faq-accordion]').forEach((accordion) => {
    accordion.querySelectorAll('[data-faq-trigger]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        const icon = trigger.querySelector('[data-faq-icon]');
        trigger.setAttribute('aria-expanded', String(!expanded));
        panel?.classList.toggle('hidden', expanded);
        icon?.classList.toggle('is-open', !expanded);
      });
    });
  });

  // Back to top button
  const topBtn = document.getElementById('back-to-top');
  if (topBtn) {
    const onScroll = () => {
      topBtn.classList.toggle('is-visible', window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Contact Form Local Validation + mailto: draft helper
  const form = document.getElementById('operator-contact-form');
  if (form) {
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const orgInput = document.getElementById('contact-org');
    const needInput = document.getElementById('contact-need');

    const errName = document.getElementById('error-name');
    const errEmail = document.getElementById('error-email');
    const errOrg = document.getElementById('error-org');
    const errNeed = document.getElementById('error-need');
    const statusBox = document.getElementById('form-status');
    const mailtoLink = document.getElementById('mailto-link');

    const setFieldError = (el, input, msg) => {
      if (!el || !input) return;
      if (msg) {
        el.textContent = msg;
        el.classList.remove('hidden');
        input.setAttribute('aria-invalid', 'true');
      } else {
        el.textContent = '';
        el.classList.add('hidden');
        input.removeAttribute('aria-invalid');
      }
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const org = orgInput.value.trim();
      const need = needInput.value.trim();

      let valid = true;
      if (!name) {
        setFieldError(errName, nameInput, 'Please enter your name.');
        valid = false;
      } else {
        setFieldError(errName, nameInput, '');
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email) {
        setFieldError(errEmail, emailInput, 'Please enter your work email.');
        valid = false;
      } else if (!emailPattern.test(email)) {
        setFieldError(errEmail, emailInput, 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError(errEmail, emailInput, '');
      }

      if (!org) {
        setFieldError(errOrg, orgInput, 'Please enter your organisation.');
        valid = false;
      } else {
        setFieldError(errOrg, orgInput, '');
      }

      if (!need) {
        setFieldError(errNeed, needInput, 'Please describe the workflow you have in mind.');
        valid = false;
      } else {
        setFieldError(errNeed, needInput, '');
      }

      statusBox.classList.remove('hidden');
      if (!valid) {
        statusBox.style.background = 'rgba(199, 107, 103, 0.1)';
        statusBox.style.borderColor = 'rgba(199, 107, 103, 0.45)';
        statusBox.innerHTML =
          '<p style="font-weight:500;color:var(--ink);">Please complete all required fields above.</p>' +
          '<p style="color:var(--ink-muted);font-size:0.75rem;margin-top:0.25rem;">Nothing was sent. This form only checks fields locally in your browser.</p>';
        mailtoLink?.classList.add('hidden');
        return;
      }

      const subject = encodeURIComponent(`Operator workflow discussion — ${org}`);
      const body = encodeURIComponent(
        `Name: ${name}\nWork email: ${email}\nOrganisation: ${org}\n\nWorkflow notes:\n${need}`
      );
      if (mailtoLink) {
        mailtoLink.href = `mailto:?subject=${subject}&body=${body}`;
        mailtoLink.classList.remove('hidden');
      }

      statusBox.style.background = 'rgba(61, 149, 120, 0.1)';
      statusBox.style.borderColor = 'rgba(61, 149, 120, 0.45)';
      statusBox.innerHTML =
        '<p style="font-weight:500;color:var(--ink);">Fields checked locally in your browser.</p>' +
        '<p style="color:var(--ink-muted);margin-top:0.25rem;">This form does not send email. Submitting it only checks that the fields are filled in. Nothing is delivered to an inbox. You can optionally open a draft in your own mail client via the mailto link above.</p>';
    });
  }
});
