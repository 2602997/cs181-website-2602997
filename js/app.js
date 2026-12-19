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
