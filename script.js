(() => {
  'use strict';

  /* ---------- Nav ---------- */
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('mobileMenu');

  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  let menuTimer;
  const openMenu = () => {
    clearTimeout(menuTimer);
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('is-visible'));
    nav.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
  };
  const closeMenu = () => {
    menu.classList.remove('is-visible');
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    menuTimer = setTimeout(() => { menu.hidden = true; }, 350);
  };
  toggle.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu()));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth >= 860 && !menu.hidden) closeMenu(); });

  /* ---------- Collection data ---------- */
  const pieces = {
    valet: {
      name: 'The Valet',
      eyebrow: 'Three-Watch Case',
      price: '$485',
      image: 'valet-three',
      alt: 'A compact three-watch case made from a small vintage cigar box, open, with three watches on suede cushions',
      desc: 'Built from smaller cigar boxes, The Valet holds a daily rotation of three watches and closes securely for travel. A natural fit for a bedside table or a carry-on.',
      specs: {
        'Capacity': '3 watches',
        'Dimensions': 'Approx. 11 × 7.5 × 3.5 in (28 × 19 × 9 cm)',
        'Materials': 'Reclaimed Spanish cedar, espresso suede, original brass hardware',
        'Interior': 'Three hand-stitched suede cushions, cedar-lined lid',
        'Availability': 'Made to order, 4–6 weeks'
      }
    },
    collector: {
      name: 'The Collector',
      eyebrow: "Six-Watch Box",
      price: '$795',
      image: 'collector-six',
      alt: "A weathered six-watch collector's box made from a reclaimed cigar box, open, with six watches in two rows",
      desc: "Our signature piece. Built from larger cedar boxes chosen for their patina, with six cushions in two rows and the original label preserved inside the lid.",
      specs: {
        'Capacity': '6 watches',
        'Dimensions': 'Approx. 14 × 10 × 4 in (36 × 25 × 10 cm)',
        'Materials': 'Reclaimed Spanish cedar, espresso suede, original brass clasp',
        'Interior': 'Six hand-stitched suede cushions in two rows',
        'Availability': 'Made to order, 4–6 weeks'
      }
    },
    lounge: {
      name: 'The Lounge Chest',
      eyebrow: 'Eight-Watch Chest',
      price: '$1,150',
      image: 'chest-eight',
      alt: 'A large eight-watch chest made from a reclaimed cigar box with brass corner hardware, holding eight watches',
      desc: 'Made from oversized display boxes, The Lounge Chest holds eight watches across two rows, with a shallow lower drawer for spare straps, links, and a winding key.',
      specs: {
        'Capacity': '8 watches, plus strap drawer',
        'Dimensions': 'Approx. 17 × 11 × 6 in (43 × 28 × 15 cm)',
        'Materials': 'Reclaimed Spanish cedar, dark suede, brass-bound corners',
        'Interior': 'Eight suede cushions, felt-lined drawer',
        'Availability': 'Limited releases, 6–8 weeks'
      }
    },
    bespoke: {
      name: 'Bespoke Commission',
      eyebrow: 'Made for You',
      price: 'From $1,400',
      image: 'hero',
      alt: 'An open reclaimed cigar box watch case holding mechanical watches on a dark leather desk',
      desc: 'A one-of-one piece designed around your collection. Choose the capacity, cushion layout, and lining, or send us a cigar box with meaning to you and we will restore it.',
      specs: {
        'Capacity': 'Custom, typically 2–12 watches',
        'Dimensions': 'Determined by the chosen box',
        'Materials': 'Reclaimed Spanish cedar; suede or velvet lining in your choice of tone',
        'Options': 'Monogrammed card, strap drawer, glass lid insert, customer-supplied box',
        'Availability': 'By consultation, 6–10 weeks'
      }
    }
  };

  /* ---------- Modal ---------- */
  const modal = document.getElementById('modal');
  const dialog = modal.querySelector('.modal__dialog');
  const mImg = document.getElementById('modalImg');
  const mSource = document.getElementById('modalSource');
  const mTitle = document.getElementById('modalTitle');
  const mEyebrow = document.getElementById('modalEyebrow');
  const mPrice = document.getElementById('modalPrice');
  const mDesc = document.getElementById('modalDesc');
  const mSpecs = document.getElementById('modalSpecs');
  const mInquire = document.getElementById('modalInquire');
  let lastFocus = null;
  let currentPiece = null;

  const focusables = () => Array.from(dialog.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])'));

  function openModal(key, trigger) {
    const p = pieces[key];
    if (!p) return;
    currentPiece = key;
    lastFocus = trigger || document.activeElement;
    mSource.srcset = 'images/' + p.image + '.webp';
    mImg.src = 'images/' + p.image + '.jpg';
    mImg.alt = p.alt;
    mTitle.textContent = p.name;
    mEyebrow.textContent = p.eyebrow;
    mPrice.textContent = p.price;
    mDesc.textContent = p.desc;
    mSpecs.innerHTML = '';
    Object.entries(p.specs).forEach(([k, v]) => {
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = v;
      mSpecs.append(dt, dd);
    });
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => modal.classList.add('is-visible'));
    setTimeout(() => modal.querySelector('.modal__close').focus(), 60);
  }

  function closeModal(restoreFocus = true) {
    modal.classList.remove('is-visible');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    setTimeout(() => { modal.hidden = true; }, 350);
    if (restoreFocus && lastFocus) lastFocus.focus();
  }

  document.querySelectorAll('[data-open]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.open, btn));
  });
  modal.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', () => closeModal()));

  document.addEventListener('keydown', (e) => {
    if (!modal.hidden) {
      if (e.key === 'Escape') { closeModal(); return; }
      if (e.key === 'Tab') {
        const f = focusables();
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    } else if (e.key === 'Escape' && !menu.hidden) {
      closeMenu();
      toggle.focus();
    }
  });

  /* ---------- Inquiry form ---------- */
  const form = document.getElementById('inquiryForm');
  const confirmBox = document.getElementById('confirm');
  const interest = document.getElementById('interest');

  const interestFor = {
    valet: 'The Valet (3 watches)',
    collector: 'The Collector (6 watches)',
    lounge: 'The Lounge Chest (8 watches)',
    bespoke: 'Bespoke Commission'
  };

  mInquire.addEventListener('click', () => {
    if (currentPiece && interestFor[currentPiece]) interest.value = interestFor[currentPiece];
    closeModal(false);
    const target = document.getElementById('inquire');
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      const nameField = document.getElementById('name');
      if (!confirmBox.hidden) return;
      nameField.focus({ preventScroll: true });
    }, 700);
  });

  const setError = (input, msg) => {
    const field = input.closest('.field');
    const err = form.querySelector('[data-error-for="' + input.id + '"]');
    field.classList.toggle('is-invalid', Boolean(msg));
    if (err) err.textContent = msg || '';
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };

  const validate = () => {
    let ok = true;
    const name = form.elements.name;
    const email = form.elements.email;
    if (!name.value.trim()) { setError(name, 'Please enter your name.'); ok = false; } else setError(name, '');
    const v = email.value.trim();
    if (!v) { setError(email, 'Please enter your email.'); ok = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { setError(email, 'Please enter a valid email address.'); ok = false; }
    else setError(email, '');
    return ok;
  };

  ['name', 'email'].forEach((id) => {
    const el = form.elements[id];
    el.addEventListener('input', () => { if (el.closest('.field').classList.contains('is-invalid')) validate(); });
  });

  const refCode = () => 'VC-' + new Date().getFullYear() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) {
      const bad = form.querySelector('.is-invalid input');
      if (bad) bad.focus();
      return;
    }
    const first = form.elements.name.value.trim().split(/\s+/)[0];
    const choice = interest.value;
    const text = choice === 'Waitlist'
      ? 'Thank you, ' + first + '. You are on the Stogie Watch Co. waitlist, and we will write to you before the next release.'
      : 'Thank you, ' + first + '. We have received your inquiry about ' + choice.replace(/\s*\(.*\)$/, '') + ' and will reply personally within two business days.';
    document.getElementById('confirmText').textContent = text;
    document.getElementById('confirmRef').textContent = refCode();
    form.hidden = true;
    confirmBox.hidden = false;
    confirmBox.focus({ preventScroll: true });
  });

  document.getElementById('confirmReset').addEventListener('click', () => {
    form.reset();
    confirmBox.hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
