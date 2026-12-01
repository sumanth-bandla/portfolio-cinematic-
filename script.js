const projectDetails = {
  aegis: {
    kicker: '01 — INTELLIGENCE / AI',
    title: 'AEGIS X',
    description: 'An AI-powered data investigation agent concept focused on connecting information across sources, surfacing useful signals, and helping people move from complex data to informed next steps.',
    tags: ['Artificial intelligence', 'Data investigation', 'Agent systems'],
  },
  medivision: {
    kicker: '02 — HEALTHCARE / COMPUTER VISION',
    title: 'MediVision AI',
    description: 'A medical image analysis interface concept exploring how computer vision can support clearer, more approachable imaging workflows. The visual is a portfolio concept, not a clinical diagnostic tool.',
    tags: ['AI for good', 'Medical imaging', 'Computer vision'],
  },
  kkps: {
    kicker: '03 — DIGITAL EXPERIENCE / TRAVEL',
    title: 'KKPS Travels',
    description: 'A travel platform concept shaped around discovery, inviting people to explore destinations and imagine their next journey through a warm, editorial web experience.',
    tags: ['Web experience', 'Travel', 'Product concept'],
  },
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.13 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
document.querySelector('#year').textContent = new Date().getFullYear();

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

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.site-film, .journey-photo video').forEach((video) => {
  video.addEventListener('canplay', () => video.classList.add('ready'), { once: true });
  video.addEventListener('error', () => video.classList.remove('ready'));
  if (motionPreference.matches) {
    video.removeAttribute('autoplay');
    video.pause();
  }
});

const siteFilm = document.querySelector('.site-film');
if (!motionPreference.matches) {
  let currentProgress = 0;
  let targetProgress = 0;
  let filmFrame = 0;

  const animateFilm = () => {
    currentProgress += (targetProgress - currentProgress) * 0.08;
    siteFilm.style.setProperty('--film-x', `${((currentProgress - 0.5) * 30).toFixed(2)}px`);
    siteFilm.style.setProperty('--film-y', `${((currentProgress - 0.5) * 46).toFixed(2)}px`);
    siteFilm.style.setProperty('--film-scale', (1.07 + currentProgress * 0.06).toFixed(3));

    if (Math.abs(targetProgress - currentProgress) > 0.001) {
      filmFrame = requestAnimationFrame(animateFilm);
    } else {
      currentProgress = targetProgress;
      filmFrame = 0;
    }
  };

  const updateFilmTarget = () => {
    const scrollRange = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetProgress = Math.max(0, Math.min(window.scrollY / scrollRange, 1));
    if (!filmFrame) filmFrame = requestAnimationFrame(animateFilm);
  };

  window.addEventListener('scroll', updateFilmTarget, { passive: true });
  window.addEventListener('resize', updateFilmTarget);
  updateFilmTarget();
}
