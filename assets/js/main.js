/*==================== MENU SHOW & HIDDEN ====================*/
const navMenu = document.getElementById('nav-menu'),
  navToggle = document.getElementById('nav-toggle'),
  navClose = document.getElementById('nav-close');

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if (navToggle) {
  navToggle.addEventListener('click', () => navMenu.classList.add('show-menu'));
}

/*===== MENU HIDE =====*/
/* Validate if constant exists */
if (navClose) {
  navClose.addEventListener('click', () => navMenu.classList.remove('show-menu'));
}

/*==================== REMOVE MENU MOBILE ====================*/
document.querySelectorAll('.nav__link').forEach((link) =>
  link.addEventListener('click', () => navMenu.classList.remove('show-menu'))
);

/*==================== HEADER BG & SCROLL UP ====================*/
const header = document.getElementById('header'),
  scrollUp = document.getElementById('scroll-up');

const onScrollUi = () => {
  header.classList.toggle('scroll-header', window.scrollY >= 50);
  scrollUp.classList.toggle('show-scroll', window.scrollY >= 400);
};
window.addEventListener('scroll', onScrollUi);
onScrollUi();

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
  const scrollY = window.scrollY;

  sections.forEach((section) => {
    const top = section.offsetTop - 120,
      height = section.offsetHeight,
      link = document.querySelector(`.nav__list a[href="#${section.id}"]`);

    if (!link) return;
    link.classList.toggle('active-link', scrollY >= top && scrollY < top + height);
  });
};
window.addEventListener('scroll', scrollActive);
scrollActive();

/*==================== COUNTERS ====================*/
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target,
        target = +el.dataset.target,
        duration = 1500,
        start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        el.textContent = Math.floor(progress * target);
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      };
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  },
  { threshold: 0.6 }
);
counters.forEach((c) => counterObserver.observe(c));

/*==================== PORTFOLIO VIDEOS (play on hover) ====================*/
document.querySelectorAll('.portfolio__card').forEach((card) => {
  const video = card.querySelector('video');
  if (!video) return;

  card.addEventListener('mouseenter', () => {
    video.play().then(() => card.classList.add('is-playing')).catch(() => {});
  });
  card.addEventListener('mouseleave', () => {
    video.pause();
    card.classList.remove('is-playing');
  });
});

/*==================== ACCORDION ====================*/
const resumeItems = document.querySelectorAll('.resume__item');

const setAccordionHeight = (item, open) => {
  const content = item.querySelector('.resume__content');
  content.style.height = open ? content.scrollHeight + 'px' : '0';
};

resumeItems.forEach((item) => {
  // Initialise heights (first item starts open)
  setAccordionHeight(item, item.classList.contains('accordion-open'));

  item.querySelector('.resume__header').addEventListener('click', () => {
    const isOpen = item.classList.contains('accordion-open');

    resumeItems.forEach((other) => {
      other.classList.remove('accordion-open');
      setAccordionHeight(other, false);
    });

    if (!isOpen) {
      item.classList.add('accordion-open');
      setAccordionHeight(item, true);
    }
  });
});

window.addEventListener('resize', () => {
  document
    .querySelectorAll('.resume__item.accordion-open')
    .forEach((item) => setAccordionHeight(item, true));
});

/*==================== TESTIMONIALS ====================*/
const testimonialsSwiper = new Swiper('.testimonials__swiper', {
  loop: true,
  grabCursor: true,
  spaceBetween: 24,
  slidesPerView: 1,
  speed: 600,

  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  navigation: {
    nextEl: '.testimonials__next',
    prevEl: '.testimonials__prev',
  },

  breakpoints: {
    768: { slidesPerView: 2 },
    1150: { slidesPerView: 2, spaceBetween: 32 },
  },
});

/*==================== DARK LIGHT THEME ====================*/
const themeButton = document.getElementById('theme-button'),
  lightTheme = 'light-theme',
  themeIcon = themeButton.querySelector('i');

const applyTheme = (theme) => {
  const isLight = theme === 'light';
  document.body.classList.toggle(lightTheme, isLight);
  themeIcon.className = isLight ? 'ri-moon-line' : 'ri-sun-line';
};

applyTheme(localStorage.getItem('selected-theme') || 'dark');

themeButton.addEventListener('click', () => {
  const next = document.body.classList.contains(lightTheme) ? 'dark' : 'light';
  applyTheme(next);
  localStorage.setItem('selected-theme', next);
});

/*==================== PRICING MODAL ====================*/
const modal = document.getElementById('pricing-modal'),
  modalClose = document.getElementById('modal-close'),
  modalPlan = document.getElementById('modal-plan'),
  modalPrice = document.getElementById('modal-price'),
  modalContact = document.getElementById('modal-contact'),
  subjectInput = document.querySelector('.contact__form [name="subject"]');

const openModal = (plan, price) => {
  modalPlan.textContent = plan;
  modalPrice.textContent = price;
  modal.classList.add('show-modal');
  modal.setAttribute('aria-hidden', 'false');
  modalClose.focus();
};

const closeModal = () => {
  modal.classList.remove('show-modal');
  modal.setAttribute('aria-hidden', 'true');
};

document.querySelectorAll('.pricing__button').forEach((btn) =>
  btn.addEventListener('click', () => openModal(btn.dataset.plan, btn.dataset.price))
);

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
modalContact.addEventListener('click', () => {
  if (subjectInput) subjectInput.value = `${modalPlan.textContent} plan enquiry`;
  closeModal();
});

/*==================== CONTACT FORM ====================*/
const contactForm = document.getElementById('contact-form'),
  contactMessage = document.getElementById('contact-message');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const required = contactForm.querySelectorAll('[required]');
  let valid = true;

  required.forEach((field) => {
    const empty = !field.value.trim(),
      badEmail = field.type === 'email' && !/^\S+@\S+\.\S+$/.test(field.value);
    const invalid = empty || badEmail;
    field.classList.toggle('is-invalid', invalid);
    if (invalid) valid = false;
  });

  contactMessage.className = 'contact__message';

  if (!valid) {
    contactMessage.textContent = 'Please fill in all required fields with valid details.';
    contactMessage.classList.add('error');
    return;
  }

  // No backend is connected: plug in EmailJS, Formspree, etc. here.
  contactMessage.textContent = 'Thanks! Your message has been sent. I\u2019ll reply soon ✔';
  contactMessage.classList.add('success');
  contactForm.reset();

  setTimeout(() => (contactMessage.textContent = ''), 5000);
});

/*==================== FOOTER YEAR ====================*/
document.getElementById('year').textContent = new Date().getFullYear();

/*==================== SCROLL REVEAL ANIMATION ====================*/
if (typeof ScrollReveal !== 'undefined') {
  const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
    reset: false,
  });

  sr.reveal('.home__data, .section__subtitle, .section__title');
  sr.reveal('.home__image', { origin: 'bottom', delay: 500 });
  sr.reveal('.home__stats', { origin: 'bottom', delay: 700 });
  // Reveal containers (not cards) so inline transforms don't block card hover effects
  sr.reveal('.services__container, .portfolio__container, .pricing__container', { origin: 'bottom' });
  sr.reveal('.about__image', { origin: 'left' });
  sr.reveal('.about__data', { origin: 'right' });
  sr.reveal('.testimonials__swiper', { origin: 'bottom' });
  sr.reveal('.resume__item', { interval: 120, origin: 'bottom' });
  sr.reveal('.contact__info', { origin: 'left' });
  sr.reveal('.contact__form', { origin: 'right' });
}
