# ShopSphere — Assignment No. 3

**Student:** Zarran Rasheed  
**Registration No.:** BCS241104  
**Program:** BS Computer Science, Capital University of Science and Technology (CUST)  
**Course:** Web Application Development — Assignment No. 3  
**Deadline:** 27 December 2026

## Overview
ShopSphere is a responsive e-commerce storefront built with Vite and React. Users can browse live products, search by keyword, filter by category, inspect product details, and manage a cart shared across routes. Cart data persists in the browser using localStorage.

## Features
- Live product and category data from DummyJSON.
- Search by product title, description, or brand.
- Category filtering and clear-filter behavior.
- Product detail route with rating, price, description, and add-to-cart action.
- Shared cart state using React Context.
- Add, remove, and change item quantities.
- Subtotal, shipping, and order total calculations.
- Cart persistence with localStorage.
- Responsive desktop and mobile layouts.
- Loading, retryable error, empty search, and empty-cart states.
- Controlled checkout/inquiry form with client-side validation and confirmation.

## Concepts checklist
| Requirement | Implementation |
|---|---|
| Functions and arrow functions | API helpers, component handlers, cart actions |
| Arrays and objects | Product data, categories, cart items |
| `map()` | Product cards, categories, cart rows |
| `filter()` | Search and category filtering |
| `find()` | Product lookup and cart item lookup |
| Destructuring | Component props, API responses, context values |
| Spread operator | Immutable cart updates |
| JSX and reusable components | All files under `src/components` and `src/pages` |
| Props and keys | `ProductCard`, mapped lists with stable keys |
| `useState` | Search, filters, forms, API states, cart state |
| Controlled inputs and events | Search, category selector, quantity and checkout form |
| `useEffect` | API loading and localStorage persistence |
| React Router | `/`, `/product/:id`, `/cart` |
| Context API | `src/context/CartContext.jsx` |

## API
Products and categories are loaded from the public DummyJSON REST API:
- `https://dummyjson.com/products?limit=100`
- `https://dummyjson.com/products/categories`

The API is public and does not require an API key. Product images and availability depend on the external service.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite, usually `http://localhost:5173`.

## Verify production build
```bash
npm run build
npm run preview
```
The production output is created in `dist/`. The build command is the verification step; run it in your own environment before submission.

## Deploy to Vercel
1. Create a GitHub repository and push this project.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep Framework Preset as **Vite**.
5. Set Build Command to `npm run build` and Output Directory to `dist`.
6. Deploy. `vercel.json` rewrites application routes to `index.html`, so nested routes work on refresh.
7. Open the deployed URL and test `/`, `/cart`, and a product detail page directly.

## Deploy to Netlify
Alternatively, import the GitHub repository in Netlify. Set Build command to `npm run build` and Publish directory to `dist`. The included `public/_redirects` file provides SPA fallback routing.

## GitHub upload
```bash
git init
git add .
git commit -m "Build ShopSphere React storefront"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/shopsphere-assignment-03.git
git push -u origin main
```
Replace the remote URL with your own repository URL.

## Student information
Zarran Rasheed — BCS241104  
BS Computer Science, Capital University of Science and Technology (CUST)  
Web Application Development — Assignment No. 3  
Deadline: 27 December 2026
