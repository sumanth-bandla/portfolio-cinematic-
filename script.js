const projectDetails = {
  aegis: {
    kicker: '01 — AI / DATA INVESTIGATION',
    title: 'AEGIS X',
    description: 'Calculate with Code. Explain with AI. Verify with Evidence. An open AI data-investigation agent project. Gemini 2.5 Flash and Google AI Studio are listed in the project brief. CSV and GitHub Raw inputs, evidence IDs and fingerprints, and investigation scoring are described as planned directions; this portfolio does not claim that each feature is live.',
    tags: ['Gemini 2.5 Flash', 'Google AI Studio', 'Planned features'],
    link: 'https://aegis-x-iota.vercel.app/',
  },
  medivision: {
    kicker: '02 — MEDICAL IMAGING / RESEARCH',
    title: 'MediVision AI',
    description: 'Under development as an educational and research project. Planned work includes X-ray and MRI image classification, ResNet50 and VGG16 comparison, a custom CNN, preprocessing, augmentation, dataset imbalance handling, Python development, and Supabase authentication. It is not clinically validated and is not a diagnostic system.',
    tags: ['Under development', 'Educational research', 'Not clinically validated'],
  },
  kkps: {
    kicker: '03 — TRAVEL / WEB FRONTEND',
    title: 'KKPS Travels',
    description: 'A travel marketplace and website concept. The frontend has been developed with HTML, CSS and JavaScript, including a local admin frontend. Backend integration is pending.',
    tags: ['Frontend developed', 'Backend pending', 'Travel'],
  },
  resqai: {
    kicker: '04 — REACT / MAPPING',
    title: 'ResQAI',
    description: 'An experimental project built with React, TypeScript, Vite, Supabase and OpenStreetMap.',
    tags: ['Experimental', 'React', 'OpenStreetMap'],
  },
  truthlens: {
    kicker: '05 — AI / EXPLORATION',
    title: 'TruthLens',
    description: 'An AI-assisted experimental project exploring Ollama and Gemini. Its specific capabilities are not described as complete here.',
    tags: ['Experimental', 'Ollama', 'Gemini'],
  },
};

document.querySelector('#year').textContent = new Date().getFullYear();
document.documentElement.classList.add('js');

const contactForm = document.querySelector('#contact-form');
const contactFormStatus = document.querySelector('#contact-form-status');
contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const formData = Object.fromEntries(new FormData(contactForm).entries());
  submitButton.disabled = true;
  contactFormStatus.textContent = 'Sending…';
  contactFormStatus.dataset.state = 'pending';
  try {
    const response = await fetch('api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    let result;
    try {
      result = await response.json();
    } catch {
      throw new Error('The Python backend is not connected. Run this portfolio with python app.py to enable messages.');
    }
    if (!response.ok) throw new Error(result.error || 'The message could not be sent.');
    contactForm.reset();
    contactFormStatus.textContent = result.message;
    contactFormStatus.dataset.state = 'success';
  } catch (error) {
    contactFormStatus.textContent = error.message === 'Failed to fetch'
      ? 'The Python backend is not connected. Run this portfolio with python app.py to enable messages.'
      : error.message;
    contactFormStatus.dataset.state = 'error';
  } finally {
    submitButton.disabled = false;
  }
});

const aegisState = document.querySelector('.visual-topline .live-dot')?.parentElement;
if (aegisState) aegisState.textContent = 'CONCEPT PREVIEW';
const aegisHeading = document.querySelector('.dashboard-heading > .mono');
if (aegisHeading) aegisHeading.textContent = 'AI DATA INVESTIGATION / CONCEPT';
document.querySelector('.dash-pill')?.remove();
const medivisionLabel = document.querySelector('.scan-label > span:first-child');
if (medivisionLabel) medivisionLabel.textContent = 'MV / EDUCATIONAL RESEARCH';
const medivisionFooter = document.querySelector('.medi-footer span:last-child');
if (medivisionFooter) medivisionFooter.textContent = 'NOT CLINICALLY VALIDATED';

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  mobileNav.classList.toggle('open', !isOpen);
});
mobileNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
  mobileNav.classList.remove('open');
}));

const sectionNavigation = [...document.querySelectorAll('.desktop-nav a, .mobile-nav a, .header-cta')];
const navigationSections = sectionNavigation
  .map((link) => document.querySelector(link.hash))
  .filter(Boolean);
const setActiveSection = (sectionId) => {
  sectionNavigation.forEach((link) => {
    if (link.hash === `#${sectionId}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
};
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const active = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (active) setActiveSection(active.target.id);
  }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.15, 0.4, 0.7] });
  navigationSections.forEach((section) => sectionObserver.observe(section));
}

const revealItems = document.querySelectorAll('.reveal');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reducedMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('visible'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealItems.forEach((item) => revealObserver.observe(item));
}

const dialog = document.querySelector('.project-dialog');
const closeDialog = () => {
  dialog.close();
  document.body.classList.remove('dialog-open');
};
document.querySelectorAll('.project-card').forEach((card) => {
  const openProject = () => {
    const project = projectDetails[card.dataset.project];
    if (!project) return;
    document.querySelector('#dialog-kicker').textContent = project.kicker;
    document.querySelector('#dialog-title').textContent = project.title;
    document.querySelector('#dialog-description').textContent = project.description;
    const projectLink = document.querySelector('#dialog-project-link');
    projectLink.hidden = !project.link;
    projectLink.href = project.link || '#';
    const tags = document.querySelector('#dialog-tags');
    tags.replaceChildren(...project.tags.map((tag) => {
      const item = document.createElement('span');
      item.textContent = tag;
      return item;
    }));
    dialog.showModal();
    document.body.classList.add('dialog-open');
  };
  card.addEventListener('click', openProject);
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openProject();
    }
  });
});
dialog.querySelector('.dialog-close').addEventListener('click', closeDialog);
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) closeDialog();
});
dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));

const headFilm = document.querySelector('.scroll-film-head');
const panFilm = document.querySelector('.scroll-film-pan');
const scrollProgress = document.querySelector('.scroll-progress');
let pageScrollRange = 1;
let filmFrame = 0;

const clampProgress = (value) => Math.max(0, Math.min(value, 1));
const smoothCrossfade = (value) => {
  const progress = clampProgress(value);
  return progress * progress * (3 - 2 * progress);
};

const measurePageScroll = () => {
  pageScrollRange = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
};

const seekFilm = (video, progress) => {
  if (video.readyState < HTMLMediaElement.HAVE_METADATA || !Number.isFinite(video.duration)) return;
  const targetTime = clampProgress(progress) * video.duration;
  if (Math.abs(video.currentTime - targetTime) > 1 / 60) video.currentTime = targetTime;
};

const updateFilmsForScroll = () => {
  filmFrame = 0;
  const pageProgress = clampProgress(window.scrollY / pageScrollRange);
  const fadeProgress = smoothCrossfade((pageProgress - 0.48) / 0.04);

  if (scrollProgress) {
    scrollProgress.style.setProperty('--scroll-progress', `${pageProgress * 100}%`);
    scrollProgress.setAttribute('aria-valuenow', String(Math.round(pageProgress * 100)));
  }
  headFilm.style.opacity = String(1 - fadeProgress);
  panFilm.style.opacity = String(fadeProgress);
  seekFilm(headFilm, pageProgress / 0.5);
  seekFilm(panFilm, (pageProgress - 0.5) / 0.5);
};

const queueFilmUpdate = () => {
  if (!filmFrame) filmFrame = requestAnimationFrame(updateFilmsForScroll);
};

[headFilm, panFilm].forEach((video) => {
  video.pause();
  video.addEventListener('loadedmetadata', queueFilmUpdate, { once: true });
  video.addEventListener('error', queueFilmUpdate);
});

measurePageScroll();
window.addEventListener('scroll', queueFilmUpdate, { passive: true });
window.addEventListener('resize', () => {
  measurePageScroll();
  queueFilmUpdate();
});
document.fonts?.ready.then(() => {
  measurePageScroll();
  queueFilmUpdate();
});
queueFilmUpdate();
