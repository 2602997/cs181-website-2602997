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
