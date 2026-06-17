# ShopZen — E-Commerce Website

A fully responsive, multi-page e-commerce front-end built with **HTML5, CSS3, Bootstrap 5, jQuery,
and Bootstrap Icons**. Features a functional global search, dynamic cart system, order tracking, and a clean, modern UI.

---

##Live Demo
🔗 https://codewithaman-dev.github.io/ShopZen-Ecommerce-Website/

---

## Overview

**ShopZen** is a static, client-side e-commerce website built as a learning/portfolio project. It simulates a complete 
shopping experience — browsing products, filtering by category/price, viewing product details, managing a cart, checking out,
and tracking orders — entirely using vanilla JavaScript, jQuery, and the browser's `localStorage`. No backend or database is required.

This project was built to demonstrate:
- Multi-page static site architecture with a shared, reusable navigation/footer layout
- Client-side state management (cart, orders) using `localStorage`
- Form validation using jQuery
- A functional global search that works across pages via URL query parameters

---

## Features

**Home Page** — hero carousel, shop-by-category grid, latest products, promotional banner
**Global Search** — search any product from the navbar on any page; redirects to a filtered product listing
**Cart System** — add/remove items, adjust quantities, real-time subtotal/shipping/discount/total calculation, persisted via `localStorage`
**Checkout Flow** — shipping information form, payment method selection, order summary
**Order Confirmation** — dynamic order number generation, 5-step order status tracker, estimated delivery date
**Product Filtering** — filter by category and price range, sort by price/rating
**Product Detail Page** — multiple image gallery, star ratings, quantity selector, related products
**Fully Responsive** — mobile-first design with a collapsible navbar, mobile search drawer, and adaptive grid layouts
**FAQ Page** — searchable, categorized accordion of frequently asked questions
**jQuery Form Validation** — real-time validation on the Contact Us form (name, email, phone, subject, message)
**Scroll-to-Top Button** — appears on scroll, present on every page

---

## Tech Stack

* HTML5
* CSS3
* Bootstrap Icons
* JavaScript + jQuery
* Browser `localStorage`
* via Google Fonts
* Hosting - GitHub Pages

---

## Project Structure

shopzen/
├── index.html              # Home page
├── products.html           # Product listing + filters + search results
├── product-view.html       # Single product detail page
├── categories.html         # Category listing page
├── cart.html                # Shopping cart
├── checkout.html            # Checkout / shipping form
├── confirmation.html        # Order confirmation + tracker
├── about.html                # About us page
├── contact.html              # Contact page with validated form
├── faq.html                   # FAQ page
├── css/
│   └── style.css              # All custom styles
├── js/
│   ├── main.js                  # Shared logic: search, cart, validation, nav
│   └── products-data.js         # Mock product dataset
├── favicon/
│   ├── favicon.ico
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── android-chrome-192x192.png
│   └── android-chrome-512x512.png
└── README.md

---

## GitHub Repository

 GitHub: https://github.com/codewithaman-dev

---

⭐ If you like this project, don't forget to give it a star!

