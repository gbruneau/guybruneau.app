const translations = {
  en: {
    subtitle: 'A collection of small tools and references.',
    bestmap: 'Combine multiple map sources in a single application.',
    colorpkr: 'Pick and manage color palettes with multiple tools.',
    policycle: 'Document insurance policy transaction use cases.',
    archimate32: 'Visual reference for the ArchiMate 3.2 notation.',
    archimate4: 'Cheat sheet for the ArchiMate 4 notation.',
    cartepapa: "Interactive map tracing Gustave Bruneau's World War II journey.",
    lorem: 'Lorem ipsum placeholder text generator.',
    oblique: 'Oblique Strategies: creative prompt cards by Brian Eno and Peter Schmidt.',
    scale: 'Compare real-world sizes by scaling objects up or down.',
    lifehex: 'Game of Life on an endless plane of hexagons.',
    achats: "Shopping list sorted by category, in the order of your store's aisles.",
    grandeur: 'Your measurements at hand when you shop: furniture, windows, doors, rooms, shoe sizes…',
    blogName: 'The Quebec Lantern',
    blog: 'My blog: science, history, maths, film, music and whatever else comes to mind.',
    blogUrl: 'https://blog.guybruneau.app/',
    support: "These tools are free and ad-free. If you find them useful, please help support my work:",
    supportBtn: "Support me on Ko-fi",
  },
  fr: {
    subtitle: "Une collection de petits outils et de références.",
    bestmap: "Combine plusieurs sources de cartes dans une seule application.",
    colorpkr: "Choisissez et gérez des palettes de couleurs avec plusieurs outils.",
    policycle: "Documentez des cas d'usage de transactions de polices d'assurance.",
    archimate32: 'Référence visuelle pour la notation ArchiMate 3.2.',
    archimate4: 'Aide-mémoire pour la notation ArchiMate 4.',
    cartepapa: 'Carte interactive retraçant le parcours de Gustave Bruneau pendant la Seconde Guerre mondiale.',
    lorem: 'Générateur de texte de remplissage lorem ipsum.',
    oblique: "Stratégies obliques : cartes d'inspiration créative de Brian Eno et Peter Schmidt.",
    scale: "Comparez des tailles réelles en mettant des objets à l'échelle.",
    lifehex: "Jeu de la vie sur un plan infini d'hexagones.",
    achats: "Liste d'achats classée par catégorie, dans l'ordre des allées de votre magasin.",
    grandeur: 'Vos mesures sous la main quand vous magasinez : meubles, fenêtres, portes, pièces, pointures…',
    blogName: 'La lanterne de Québec',
    blog: 'Mon blogue : sciences, histoire, maths, cinéma, musique et tout ce qui me passe par la tête.',
    blogUrl: 'https://blog.guybruneau.app/fr/',
    support: "Ces outils sont gratuits et sans publicité. S'ils vous sont utiles, aidez-moi à soutenir mon travail :",
    supportBtn: "Soutenez-moi sur Ko-fi",
  },
  es: {
    subtitle: 'Una colección de pequeñas herramientas y referencias.',
    bestmap: 'Combina varias fuentes de mapas en una sola aplicación.',
    colorpkr: 'Elige y gestiona paletas de colores con varias herramientas.',
    policycle: 'Documenta casos de uso de transacciones de pólizas de seguro.',
    archimate32: 'Referencia visual para la notación ArchiMate 3.2.',
    archimate4: 'Chuleta de referencia para la notación ArchiMate 4.',
    cartepapa: 'Mapa interactivo que traza el recorrido de Gustave Bruneau durante la Segunda Guerra Mundial.',
    lorem: 'Generador de texto de relleno lorem ipsum.',
    oblique: 'Estrategias oblicuas: tarjetas de inspiración creativa de Brian Eno y Peter Schmidt.',
    scale: 'Compara tamaños reales escalando objetos.',
    lifehex: 'Juego de la vida en un plano infinito de hexágonos.',
    achats: 'Lista de compras ordenada por categoría, en el orden de los pasillos de su tienda.',
    grandeur: 'Sus medidas a mano cuando va de compras: muebles, ventanas, puertas, habitaciones, tallas…',
    blog: 'Mi blog: ciencia, historia, matemáticas, cine, música y todo lo que se me ocurra.',
    support: "Estas herramientas son gratuitas y sin publicidad. Si te resultan útiles, ayúdame a apoyar mi trabajo:",
    supportBtn: "Apóyame en Ko-fi",
  },
};

const SUPPORTED_LANGS = Object.keys(translations);
const STORAGE_KEY = 'lang';

function detectLang() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
  const browserLang = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return SUPPORTED_LANGS.includes(browserLang) ? browserLang : 'en';
}

function applyLang(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    el.textContent = translations[lang][key] ?? translations.en[key];
  });
  document.querySelectorAll('[data-i18n-href]').forEach((el) => {
    const key = el.getAttribute('data-i18n-href');
    el.href = translations[lang][key] ?? translations.en[key];
  });
  document.querySelectorAll('.lang-switch button').forEach((button) => {
    button.classList.toggle('active', button.dataset.lang === lang);
  });
}

let currentLang = detectLang();
applyLang(currentLang);

document.querySelectorAll('.lang-switch button').forEach((button) => {
  button.addEventListener('click', () => {
    currentLang = button.dataset.lang;
    localStorage.setItem(STORAGE_KEY, currentLang);
    applyLang(currentLang);
  });
});

const THEME_STORAGE_KEY = 'theme';

function detectTheme() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

let currentTheme = detectTheme();
applyTheme(currentTheme);

document.querySelector('.theme-toggle').addEventListener('click', () => {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
  applyTheme(currentTheme);
});
