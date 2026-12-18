// Mobile menu: full height panel, links arrive one after another (timing is in style.css)
const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
function setMenu(open) {
  nav.classList.toggle('open', open);
  document.documentElement.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
window.matchMedia('(min-width: 981px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

// Show which section you are in on the nav
if ('IntersectionObserver' in window) {
  const navLinks = [...links.querySelectorAll('a[href^="#"]:not(.pill)')];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a => {
        if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -55% 0px' });
  document.querySelectorAll('main section[id], .hero').forEach(s => spy.observe(s));
}

// Fit guide
const sizes = [...document.querySelectorAll('#sizes li')];
const out = document.getElementById('fit-result');
const input = document.getElementById('fit-val');
const TOL = 0.9; // mm either side that still counts as a fit

function updateFit() {
  const mode = document.querySelector('input[name="mode"]:checked').value;
  const unit = document.querySelector('input[name="unit"]:checked').value;
  input.placeholder = unit === 'mm' ? (mode === 'd' ? 'e.g. 25.4' : 'e.g. 80') : (mode === 'd' ? 'e.g. 1' : 'e.g. 3.14');
  sizes.forEach(li => li.classList.remove('match'));
  out.classList.remove('good');

  let v = parseFloat(input.value);
  if (!v || v <= 0) { out.textContent = 'Enter a measurement to see your size.'; return; }
  if (unit === 'in') v *= 25.4;
  if (mode === 'c') v /= Math.PI;

  let best = null, gap = Infinity;
  sizes.forEach(li => {
    const d = Math.abs(parseFloat(li.dataset.mm) - v);
    if (d < gap) { gap = d; best = li; }
  });

  const dTxt = `${v.toFixed(1)} mm (${(v / 25.4).toFixed(2)} in)`;
  if (gap <= TOL) {
    best.classList.add('match');
    out.classList.add('good');
    const name = best.querySelector('.size-in').textContent;
    out.innerHTML = `Your tube is about ${dTxt}. Use the ${name} clamp. <a href="${best.dataset.file}" download>Download it</a> <a class="buy-link" href="#buy">or buy one</a>`;
    pickBuySize(best.dataset.mm);
  } else if (v < 20 || v > 34) {
    out.textContent = `Your tube is about ${dTxt}, which is outside the current clamp range (22 to 32 mm).`;
  } else {
    best.classList.add('match');
    const name = best.querySelector('.size-in').textContent;
    out.innerHTML = `Your tube is about ${dTxt}. That's between sizes. The ${name} clamp is closest, so test the fit before you play. <a href="${best.dataset.file}" download>Download it</a> <a class="buy-link" href="#buy">or buy one</a>`;
    pickBuySize(best.dataset.mm);
  }
}
// Buy a ready-made dock
// To take card payments, create a Stripe Payment Link (see README) and paste it here.
// Leave it empty and the order button opens a pre-filled email instead.
const STRIPE_PAYMENT_LINK = '';

const buyForm = document.getElementById('buy-form');
const buyBtn = document.getElementById('buy-btn');
const buySummary = document.getElementById('buy-summary');
const buyNote = document.getElementById('buy-note');
const SIZE_BY_MM = { '22.2': '7-8in', '25.4': '1in', '28.6': '1-1-8in', '31.8': '1-1-4in' };

function pickBuySize(mm) {
  const r = buyForm && buyForm.querySelector(`input[name="buy-size"][value="${SIZE_BY_MM[mm]}"]`);
  if (r) { r.checked = true; updateBuy(); }
}

function updateBuy() {
  if (!buyForm) return;
  const size = buyForm.querySelector('input[name="buy-size"]:checked');
  const color = buyForm.querySelector('input[name="buy-color"]:checked');
  const sizeTxt = size.value === 'unsure' ? 'clamp size to be confirmed' : `${size.dataset.label} clamp`;
  buySummary.textContent = `${color.dataset.label} PickleDock, ${sizeTxt}. $20, shipped.`;

  if (STRIPE_PAYMENT_LINK) {
    const url = new URL(STRIPE_PAYMENT_LINK);
    url.searchParams.set('client_reference_id', `${size.value}_${color.value}`);
    buyBtn.href = url.toString();
    buyBtn.textContent = 'Buy now · $20';
    buyBtn.target = '_blank';
    buyBtn.rel = 'noopener';
    buyNote.innerHTML = size.value === 'unsure'
      ? 'Checkout is secure through Stripe. Since you\'re not sure of your size, I\'ll email you to check it before I print.'
      : 'Checkout is secure through Stripe. You can change the quantity there. I\'ll email you when it ships.';
  } else {
    const body = [
      'Hi Soroush,', '',
      'I would like to order a PickleDock.', '',
      `Clamp size: ${size.dataset.label}`,
      `Color: ${color.dataset.label}`,
      'Quantity: 1', '',
      'Ship to (name and address):', '', '',
      size.value === 'unsure' ? 'My tube measures (if you know it):\n\n' : '',
      'Thanks!'
    ].join('\n');
    buyBtn.href = 'mailto:soroush@trypickledock.com?subject=' + encodeURIComponent('PickleDock order') + '&body=' + encodeURIComponent(body);
  }
}
if (buyForm) {
  buyForm.querySelectorAll('input').forEach(el => el.addEventListener('change', updateBuy));
  updateBuy();
}

document.querySelectorAll('.fit-form input').forEach(el => el.addEventListener('input', updateFit));
updateFit();

// Lightbox
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');
const lbClose = lb.querySelector('.lb-close');
let lbOpener = null;
document.querySelectorAll('.g-item').forEach(b => b.addEventListener('click', () => {
  lbOpener = b;
  lbImg.src = b.dataset.full;
  lbImg.alt = b.querySelector('img').alt;
  lb.hidden = false;
  lbClose.focus();
}));
const closeLb = () => {
  lb.hidden = true;
  lbImg.removeAttribute('src');
  if (lbOpener) lbOpener.focus();
};
lb.addEventListener('click', e => { if (e.target !== lbImg) closeLb(); });
lb.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); lbClose.focus(); } });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!lb.hidden) closeLb();
  else if (nav.classList.contains('open')) { setMenu(false); toggle.focus(); }
});

// Sections rise and fade in once as they enter the screen
if ('IntersectionObserver' in window) {
  const els = document.querySelectorAll('.section > *, .hero > *');
  els.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(el => io.observe(el));
}
