// Menu mobile : ouverture / fermeture du menu principal
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('#main-nav');
const toggleLabel = navToggle.querySelector('.visually-hidden');

function setMenu(open) {
  mainNav.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  toggleLabel.textContent = open ? 'Fermer le menu' : 'Ouvrir le menu';
}

navToggle.addEventListener('click', () => {
  setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
});

// Ferme le menu après un clic sur un lien d'ancre
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// Ferme le menu avec la touche Échap
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    navToggle.focus();
  }
});
