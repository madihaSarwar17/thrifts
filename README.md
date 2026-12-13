# Thriftts - React Thrift Store

Assignment 2, Introduction to Web Development.

A small thrift store website built with React, TypeScript, React Router and Tailwind CSS.
Pieces are loaded with `fetch` from `public/data/items.json`; pictures are in `public/images/`.

## Features
- Item cards with loading and error messages
- Search with a 500 ms debounce (custom `useDebounce` hook), category chips and price sorting
- Product page with a dynamic route (`/product/:id`)
- Bag using Context API + `useReducer` (add, remove, change quantity, empty), limited by stock
- Navbar shows the number of pieces in the bag
- Bag is saved in `localStorage`

## Folder structure
```
public/data/items.json   list of pieces
public/images/           pictures
src/components/          Header, CategoryChips, ItemCard, Notice
src/hooks/               useDebounce.ts
src/context/             CartContext.tsx
src/pages/               Shop, ItemDetail, Bag
src/lib/shop.ts          data loading helpers
```

## Setup steps
1. Install Node.js (version 18 or newer).
2. Open a terminal in this folder.
3. Run `npm install`
4. Run `npm run dev`
5. Open the address shown in the terminal (usually http://localhost:5173).

## Screenshots
| Shop | Search + category |
|---|---|
| ![Shop](docs/01-home.png) | ![Search](docs/02-search.png) |

| Product page | My Bag |
|---|---|
| ![Detail](docs/03-detail.png) | ![Bag](docs/04-cart.png) |
