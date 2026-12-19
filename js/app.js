'use strict';

/* ===== Shared settings and state ===== */
const THEME_KEY = 'blushBloomTheme';
const money = (amount) => `Rs ${amount.toLocaleString('en-US')}`; // arrow function + template literal

let products = [];        // filled from data/items.json
let bag = [];             // demo shopping bag
let activeCategory = 'All';
let searchText = '';
let currentProduct = null; // product shown in the details dialog

/* ===== Small-screen menu (classList.toggle) ===== */
function setupMenu() {
  const button = document.querySelector('#menu-btn');
  const nav = document.querySelector('#site-nav');
  if (button === null || nav === null) { return; }
  button.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
  });
}

/* ===== Dark mode remembered with localStorage ===== */
function setupTheme() {
  const button = document.querySelector('#theme-btn');
  if (button === null) { return; }
  let saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (error) { saved = null; }
  if (saved === 'dark') { document.body.classList.add('dark'); }

  const syncButton = () => {
    const isDark = document.body.classList.contains('dark');
    button.textContent = isDark ? 'Light mode' : 'Dark mode';
    button.setAttribute('aria-pressed', String(isDark));
  };
  syncButton();

  button.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    try { localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light'); } catch (error) { /* storage blocked */ }
    syncButton();
  });
}

/* ===== Browser features: footer year and back-to-top button ===== */
function setupFooterAndTop() {
  const year = document.querySelector('#year');
  if (year !== null) { year.textContent = String(new Date().getFullYear()); }
  const top = document.querySelector('#top-btn');
  if (top === null) { return; }
  window.addEventListener('scroll', () => { top.classList.toggle('show', window.scrollY > 400); });
  top.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });
}

/* ===== Load products with fetch + async/await + try/catch ===== */
async function loadProducts() {
  const status = document.querySelector('#load-status');
  try {
    const response = await fetch('data/items.json');
    if (!response.ok) { throw new Error(`HTTP ${response.status}`); }
    products = await response.json();
    return true;
  } catch (error) {
    if (status !== null) {
      status.textContent = `Sorry, the products could not be loaded (${error.message}). Please refresh the page.`;
    }
    return false;
  }
}

/* ===== Build a product card using DOM methods only ===== */
function createCard(product, withActions) {
  const card = document.createElement('article');
  card.className = 'card';

  const media = document.createElement('div');
  media.className = 'card-media';
  const image = document.createElement('img');
  image.src = product.image;
  image.alt = product.alt;
  image.width = 240;
  image.height = 240;
  image.loading = 'lazy';
  media.append(image);

  const title = document.createElement('h3');
  title.textContent = product.name;
  const category = document.createElement('p');
  category.className = 'card-category';
  category.textContent = product.category;
  const tagline = document.createElement('p');
  tagline.textContent = product.tagline;
  const price = document.createElement('p');
  price.className = 'price';
  price.textContent = money(product.price);
  card.append(media, title, category, tagline, price);

  if (withActions) {
    const actions = document.createElement('div');
    actions.className = 'card-actions';
    const detailsBtn = document.createElement('button');
    detailsBtn.type = 'button';
    detailsBtn.className = 'btn btn-quiet';
    detailsBtn.textContent = 'Details';
    detailsBtn.addEventListener('click', () => openDetails(product));
    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn';
    addBtn.textContent = 'Add to bag';
    addBtn.addEventListener('click', () => addToBag(product));
    actions.append(detailsBtn, addBtn);
    card.append(actions);
  }
  return card;
}
