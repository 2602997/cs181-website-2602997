# Blush & Bloom – Cosmetics & Beauty Store

- **Name:** Aleeza Saif
- **Roll number:** 2602997
- **Section:** BSCS-1A
- **Course:** CS-181 Application of ICT, Assignment 3

**Topic:** A pastel cosmetics and beauty store.

**Description:** Blush & Bloom is a responsive multi-page e-commerce demo featuring beauty and cosmetic products.
Visitors can explore product categories, search the catalog and view product details.

**Live site:** https://2602997.github.io/cs181-website-2602997/

**Repository:** https://github.com/2602997/cs181-website-2602997

## Features

| Feature | Course week |
|---|---|
| Four linked pages with shared navigation, semantic HTML, lists and tables | Week 9 |
| Labeled enquiry form (HTML form) with JavaScript validation (no alert) | Weeks 9 and 12 |
| External stylesheet, selectors, box model, LVHA link states | Week 10 |
| Flexbox navigation and CSS Grid product layout | Week 11 |
| Mobile-first media queries (600px and 900px) and sticky header | Week 11 |
| Mobile menu using classList.toggle | Week 13 |
| Products loaded with fetch, async/await and try/catch from data/items.json | Weeks 12 and 13 |
| Cards built with createElement and textContent; search and category filter using filter | Weeks 12 and 13 |
| Product details dialog and demo shopping bag (reduce for the total) | Weeks 12 and 13 |
| Dark mode saved with localStorage | Week 13 |
| Footer year and back-to-top button (BOM) | Week 13 |
| Deployed on GitHub Pages | Week 9 |

## Screenshots

Desktop:

![Desktop screenshot](images/screenshot-desktop.png)

Mobile:

![Mobile screenshot](images/screenshot-mobile.png)

W3C HTML validator result:

![W3C validation result](images/w3c-validation.png)

## Testing

- Browsers: Google Chrome and Microsoft Edge on Windows
- DevTools device mode checked at 360px wide (screenshot above)
- Local testing with VS Code Live Server; live site checked on GitHub Pages
- HTML validation: index.html and about.html passed the W3C validator (validator.w3.org) with no errors. products.html and contact.html could not be checked there because the service was unavailable (503 error), so I checked all four pages with the Nu HTML Checker offline instead, with no errors.


## Credits and AI disclosure


Product photos: free stock photos from the sites allowed in the assignment (Unsplash, Pexels and Pixabay), used for the eight product images in `images/`:

| Product | Image file |
|---|---|
| Lipstick | images/lipstick.jpg |
| Blush | images/blush.jpg |
| Serum | images/serum.webp |
| Nail polish | images/nailpaint.jpg |
| Face cream | images/cream.jpg |
| Perfume | images/perfume.jpg |
| Eyeshadow palette | images/eyeshadow.jpg |
| Makeup brushes | images/brushes.jpg |

I did not record the individual photographer names and photo page links when I downloaded these photos, so I cannot list them here. I will add them if I can recover them.

- The home page hero image (images/hero.svg) and the other .svg files in images/ are original illustrations created with the help of an AI assistant (Claude by Anthropic).
- Fonts: Cormorant Garamond and Nunito Sans from Google Fonts.
- The HTML, CSS and JavaScript were produced with the help of Claude (Anthropic) acting as a coding tutor. I added the files step by step, tested them and can explain the code. I chose the store topic, picked and added the photos myself, and fixed the file organisation and image names.
- All store text and product details are fictional.