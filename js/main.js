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

// Contact forms: messages are delivered by email through FormSubmit (formsubmit.co)
const EMAIL = 'houseofangels_bby@hotmail.com';
document.querySelectorAll('form.js-contact').forEach((form) => {
  const success = form.nextElementSibling;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    if (data.get('_honey')) return; // spam bot
    const button = form.querySelector('button[type="submit"]');
    const label = button.textContent;
    button.disabled = true;
    button.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) !== 'true') throw new Error(json.message || 'Request failed');
      form.hidden = true;
      success.hidden = false;
      success.focus();
    } catch (err) {
      console.error(err);
      button.disabled = false;
      button.textContent = label;
      alert(`Sorry, your message could not be sent. Please email us at ${EMAIL} or call (778) 881-2693.`);
    }
  });
});
