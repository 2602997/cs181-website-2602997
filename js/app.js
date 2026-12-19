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

/* ===== Search and category filter (Array.filter + map) ===== */
function renderGrid() {
  const grid = document.querySelector('#product-grid');
  const count = document.querySelector('#result-count');
  const visible = products.filter((product) => {
    const inCategory = activeCategory === 'All' || product.category === activeCategory;
    const searchable = `${product.name} ${product.category} ${product.tagline} ${product.shade}`.toLowerCase();
    return inCategory && searchable.includes(searchText);
  });
  grid.replaceChildren(...visible.map((product) => createCard(product, true)));
  count.textContent = visible.length === 0
    ? 'No products match your search. Try another word or choose All.'
    : `Showing ${visible.length} of ${products.length} products`;
}

function buildFilters() {
  const box = document.querySelector('#filters');
  const search = document.querySelector('#search-box');
  const names = ['All', ...new Set(products.map((product) => product.category))];

  names.forEach((name) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.textContent = name;
    chip.setAttribute('aria-pressed', String(name === activeCategory));
    chip.addEventListener('click', () => {
      activeCategory = name;
      box.querySelectorAll('.chip').forEach((other) => {
        other.setAttribute('aria-pressed', String(other.textContent === name));
      });
      renderGrid();
    });
    box.append(chip);
  });

  search.addEventListener('input', () => {
    searchText = search.value.trim().toLowerCase();
    renderGrid();
  });
}

/* ===== Product details dialog ===== */
function setupDialog() {
  const dialog = document.querySelector('#detail-dialog');
  document.querySelector('#detail-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) { dialog.close(); } // click on the dark backdrop
  });
  document.querySelector('#detail-add').addEventListener('click', () => {
    if (currentProduct !== null) { addToBag(currentProduct); }
    dialog.close();
  });
}

function openDetails(product) {
  currentProduct = product;
  document.querySelector('#detail-title').textContent = product.name;
  const image = document.querySelector('#detail-img');
  image.src = product.image;
  image.alt = product.alt;
  document.querySelector('#detail-meta').textContent = `${product.category} | Shade: ${product.shade} | Size: ${product.size}`;
  document.querySelector('#detail-desc').textContent = product.description;
  document.querySelector('#detail-price').textContent = money(product.price);
  document.querySelector('#detail-dialog').showModal();
}

/* ===== Demo shopping bag (reduce for the total) ===== */
function addToBag(product) {
  const line = bag.find((item) => item.id === product.id);
  if (line === undefined) {
    bag.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  } else {
    line.qty += 1;
  }
  renderBag();
}

function renderBag() {
  const list = document.querySelector('#bag-list');
  const total = document.querySelector('#bag-total');
  const link = document.querySelector('#bag-link');

  list.replaceChildren(...bag.map((item) => {
    const row = document.createElement('li');
    row.textContent = `${item.qty} x ${item.name}: ${money(item.price * item.qty)}`;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'icon-btn';
    remove.textContent = 'Remove';
    remove.addEventListener('click', () => {
      bag = bag.filter((other) => other.id !== item.id);
      renderBag();
    });
    row.append(remove);
    return row;
  }));

  const sum = bag.reduce((running, item) => running + item.price * item.qty, 0);
  const pieces = bag.reduce((running, item) => running + item.qty, 0);
  total.textContent = bag.length === 0 ? 'Your bag is empty.' : `Demo total: ${money(sum)}`;
  link.textContent = `Bag (${pieces})`;
}
/* ===== Contact form validation ===== */
function setupForm() {
  const form = document.querySelector('#enquiry-form');
  if (form === null) { return; }
  const message = document.querySelector('#form-message');
  const fullName = document.querySelector('#fullName');
  const email = document.querySelector('#email');
  const topic = document.querySelector('#topic');
  const details = document.querySelector('#details');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener('submit', (event) => {
    const checks = [
      [fullName, fullName.value.trim().length >= 2, 'Enter your name (at least 2 characters).'],
      [email, emailPattern.test(email.value.trim()), 'Enter a valid email address, like name@example.com.'],
      [topic, topic.value !== '', 'Choose a topic for your enquiry.'],
      [details, details.value.trim().length >= 10, 'Write a message of at least 10 characters.']
    ];
    const problems = [];
    checks.forEach(([field, isValid, text]) => {
      field.classList.toggle('invalid', !isValid);
      field.setAttribute('aria-invalid', String(!isValid));
      if (!isValid) { problems.push(text); }
    });

    event.preventDefault(); // there is no server, so we never send the form

    if (problems.length > 0) {
      const intro = document.createElement('p');
      intro.textContent = 'Please fix these before sending:';
      const list = document.createElement('ul');
      problems.forEach((text) => {
        const item = document.createElement('li');
        item.textContent = text;
        list.append(item);
      });
      message.className = 'msg error';
      message.replaceChildren(intro, list);
      return;
    }

    message.className = 'msg';
    message.textContent = `Thank you, ${fullName.value.trim()}! Your "${topic.value}" enquiry passed all checks. This is a demo form, so nothing was sent.`;
    form.reset();
  });
}

/* ===== Start the page ===== */
async function init() {
  setupMenu();
  setupTheme();
  setupFooterAndTop();
  setupForm();

  const featuredGrid = document.querySelector('#featured-grid');
  const productGrid = document.querySelector('#product-grid');
  if (featuredGrid === null && productGrid === null) { return; }

  const loaded = await loadProducts();
  if (loaded === false) { return; }

  if (featuredGrid !== null) {
    const featured = products.filter((product) => product.featured === true);
    featuredGrid.replaceChildren(...featured.map((product) => createCard(product, false)));
  }
  if (productGrid !== null) {
    buildFilters();
    renderGrid();
    setupDialog();
    renderBag();
    document.querySelector('#bag-clear').addEventListener('click', () => { bag = []; renderBag(); });
  }
}

init();
