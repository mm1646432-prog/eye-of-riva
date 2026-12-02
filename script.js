document.documentElement.classList.add('js');

// Nav: solid background on scroll + mobile menu
const nav = document.getElementById('nav');
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const setMenu = (open) => {
  links.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.style.overflow = open ? 'hidden' : '';
};
toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  io.observe(el);
});

// Expedition rail arrows
const rail = document.getElementById('rail');
document.querySelectorAll('.rail-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = rail.querySelector('.card');
    const step = card ? card.getBoundingClientRect().width + 20 : 320;
    rail.scrollBy({ left: step * Number(btn.dataset.dir), behavior: 'smooth' });
  });
});

// Lightbox for the gala mosaic
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');
document.querySelectorAll('.m').forEach(m => {
  m.addEventListener('click', () => {
    lbImg.src = m.dataset.full;
    lbImg.alt = m.querySelector('img').alt;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  });
});
const closeLb = () => { lb.hidden = true; document.body.style.overflow = ''; };
lb.addEventListener('click', (e) => { if (e.target !== lbImg) closeLb(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeLb(); setMenu(false); } });

// Inquiry form (front-end only: connect to email/CRM before launch)
const form = document.getElementById('inquiryForm');
const note = document.getElementById('formNote');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('[required]').forEach(input => {
    const valid = input.value.trim() && (input.type !== 'email' || /^\S+@\S+\.\S+$/.test(input.value));
    input.closest('.field').classList.toggle('invalid', !valid);
    if (!valid) ok = false;
  });
  if (!ok) { note.textContent = 'Please add your name and a valid email.'; return; }
  note.textContent = 'Thank you. Our team will be in touch personally.';
  form.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
