// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

document.getElementById('year').textContent = new Date().getFullYear();

// Gallery lightbox
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const items = [...document.querySelectorAll('.gallery button')];
  const img = lightbox.querySelector('img');
  let index = 0;
  const show = (i) => {
    index = (i + items.length) % items.length;
    const thumb = items[index].querySelector('img');
    img.src = items[index].dataset.full;
    img.alt = thumb.alt;
  };
  items.forEach((btn, i) => btn.addEventListener('click', () => { show(i); lightbox.showModal(); }));
  lightbox.querySelector('.lb-close').addEventListener('click', () => lightbox.close());
  lightbox.querySelector('.lb-prev').addEventListener('click', () => show(index - 1));
  lightbox.querySelector('.lb-next').addEventListener('click', () => show(index + 1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.open) return;
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
}

// Contact form: sends through Formspree once configured, otherwise falls back to email
const form = document.getElementById('contact-form');
if (form) {
  const success = document.getElementById('form-success');
  const EMAIL = 'houseofangels_bby@hotmail.com';
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    if (data.get('_gotcha')) return; // spam bot
    const button = form.querySelector('button[type="submit"]');

    if (form.action.includes('YOUR_FORM_ID')) {
      const subject = encodeURIComponent('Daycare inquiry from ' + data.get('name'));
      const body = encodeURIComponent(`${data.get('message') || ''}\n\n${data.get('name')}\n${data.get('email')}`);
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      return;
    }

    button.disabled = true;
    button.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error('Request failed');
      form.hidden = true;
      success.hidden = false;
      success.focus();
    } catch {
      button.disabled = false;
      button.textContent = 'Contact Us';
      alert(`Sorry, your message could not be sent. Please email us at ${EMAIL} or call (778) 881-2693.`);
    }
  });
}
