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

const headFilm = document.querySelector('.scroll-film-head');
const panFilm = document.querySelector('.scroll-film-pan');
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
