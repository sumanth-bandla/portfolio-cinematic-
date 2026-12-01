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

const subject = document.querySelector('.portrait-motion');
let subjectScrollStart = 0;
let subjectScrollEnd = 1;
let scrubFrame = 0;

const measureSubjectRange = () => {
  const rect = subject.getBoundingClientRect();
  const subjectTop = window.scrollY + rect.top;
  const scrollTravel = Math.max(1, Math.min(rect.height * 0.5, window.innerHeight * 0.35));
  subjectScrollStart = Math.max(0, subjectTop - window.innerHeight * 0.28);
  subjectScrollEnd = subjectScrollStart + scrollTravel;
};

const scrubSubject = () => {
  scrubFrame = 0;
  if (subject.readyState < HTMLMediaElement.HAVE_METADATA || !Number.isFinite(subject.duration)) return;

  const progress = Math.max(0, Math.min((window.scrollY - subjectScrollStart) / (subjectScrollEnd - subjectScrollStart), 1));
  const targetTime = progress * subject.duration;
  if (Math.abs(subject.currentTime - targetTime) > 1 / 60) subject.currentTime = targetTime;
};

const queueSubjectScrub = () => {
  if (!scrubFrame) scrubFrame = requestAnimationFrame(scrubSubject);
};

subject.pause();
subject.addEventListener('loadeddata', () => {
  subject.currentTime = 0;
  subject.pause();
  subject.classList.add('ready');
  measureSubjectRange();
  queueSubjectScrub();
}, { once: true });
subject.addEventListener('error', () => subject.classList.remove('ready'));
if (subject.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) subject.classList.add('ready');
measureSubjectRange();
window.addEventListener('scroll', queueSubjectScrub, { passive: true });
window.addEventListener('resize', () => {
  measureSubjectRange();
  queueSubjectScrub();
});
queueSubjectScrub();
