(function () {
  'use strict';

  const config = window.WWW_CONFIG || {};
  const setText = (selector, value) => {
    if (!value) return;
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = value;
    });
  };

  // Shared business details are managed in site-config.js.
  setText('[data-phone]', config.phoneDisplay || '[Your phone number]');
  setText('[data-email]', config.email || '[your-email@example.com]');
  setText('[data-price="setup"]', config.setupPrice || '$899');
  setText('[data-price="monthly"]', config.monthlyPrice || '$99');
  setText('[data-year]', String(new Date().getFullYear()));

  document.querySelectorAll('[data-phone-link]').forEach((link) => {
    const phone = config.phoneLink || '+13035550123';
    link.href = 'tel:' + phone.replace(/[^+\d]/g, '');
  });
  document.querySelectorAll('[data-email-link]').forEach((link) => {
    const email = config.emailLink || 'your-email@example.com';
    link.href = 'mailto:' + email;
  });

  // Accessible mobile navigation.
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('open', !isOpen);
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
        nav.classList.remove('open');
      });
    });
  }

  // Static-hosting-friendly contact form: prepare an email in the visitor's email app.
  const form = document.querySelector('[data-contact-form]');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const status = form.querySelector('.form-status');
      const recipient = config.emailLink || 'your-email@example.com';
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const reply = String(data.get('reply') || '').trim();
      const business = String(data.get('business') || '').trim();
      const type = String(data.get('type') || '').trim();
      const message = String(data.get('message') || '').trim();
      if (!name || !reply || !message) {
        status.textContent = 'Please add your name, email, and a short message.';
        return;
      }
      if (!recipient || recipient.includes('your-email')) {
        status.textContent = 'The business email is still a placeholder. Please update site-config.js before launch.';
        return;
      }
      const subject = 'Website inquiry from ' + name + (business ? ' — ' + business : '');
      const body = [
        'Name: ' + name,
        'Business: ' + (business || 'Not provided'),
        'Reply email: ' + reply,
        'Business type: ' + (type || 'Not provided'),
        '',
        'Project details:',
        message
      ].join('\n');
      const mailto = 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      status.textContent = 'Opening your email app with a draft. Review it and press Send to contact Wild West Websites.';
      window.location.href = mailto;
    });
  }
})();
