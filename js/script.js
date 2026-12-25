document.documentElement.classList.add('js');
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
if (menu && nav) {
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
  };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
}

// Accessible gallery lightbox with previous/next controls.
const box = document.querySelector('#lightbox');
if (box) {
  const shots = [...document.querySelectorAll('.shot')];
  let current = 0;
  const show = index => {
    current = (index + shots.length) % shots.length;
    const image = shots[current].querySelector('img');
    Object.assign(box.querySelector('img'), { src: image.src, alt: image.alt });
    box.querySelector('p').textContent = shots[current].dataset.caption;
  };
  shots.forEach((shot, index) => shot.addEventListener('click', () => {
    show(index);
    box.showModal();
  }));
  box.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => show(current + Number(button.dataset.step))));
  box.querySelector('[data-close]').addEventListener('click', () => box.close());
  box.addEventListener('click', event => { if (event.target === box) box.close(); });
  box.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
}

// Client-side validation; opens a pre-filled email rather than claiming to submit to a server.
const form = document.querySelector('#enquiry');
if (form) {
  const rules = {
    name: value => value.length >= 2 || 'Please enter your name.',
    phone: value => (/^[+\d ()-]+$/.test(value) && value.replace(/\D/g, '').length >= 8) || 'Please enter a valid phone number.',
    email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || 'Please enter a valid email address.',
    message: value => value.length >= 10 || 'Please add a little more detail (at least 10 characters).'
  };
  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = {};
    const invalid = [];
    Object.entries(rules).forEach(([id, validate]) => {
      const field = form.querySelector(`#${id}`);
      values[id] = field.value.trim();
      const result = validate(values[id]);
      const valid = result === true;
      form.querySelector(`#${id}-error`).textContent = valid ? '' : result;
      field.setAttribute('aria-invalid', String(!valid));
      field.setAttribute('aria-describedby', `${id}-error`);
      if (!valid) invalid.push(field);
    });
    const status = form.querySelector('#status');
    if (invalid.length) {
      status.textContent = 'Please check the highlighted fields.';
      invalid[0].focus();
      return;
    }
    const body = `${values.message}\n\nName: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}`;
    status.textContent = 'Opening your email application. Review the message and press Send to deliver it. If no email app opens, call 0487 352 452.';
    window.location.href = `mailto:ssecsam@gmail.com?subject=${encodeURIComponent(`Website enquiry from ${values.name}`)}&body=${encodeURIComponent(body)}`;
  });
}

// Clear a field's error as soon as the visitor edits it.
if (form) form.addEventListener('input', ({ target }) => {
  const error = form.querySelector(`#${target.id}-error`);
  if (error) { error.textContent = ''; target.removeAttribute('aria-invalid'); }
});

// If a remote photo fails to load, show a local placeholder instead of a broken image.
document.querySelectorAll('img[src^="https://images.unsplash.com"]').forEach(img => {
  const fallback = () => { img.src = 'assets/images/fallback.svg'; img.alt = 'Photo unavailable'; };
  if (img.complete && !img.naturalWidth) fallback();
  else img.addEventListener('error', fallback, { once: true });
});
