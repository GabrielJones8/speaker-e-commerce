I did not use AI

# sōl audio

## Overview

sōl audio is a responsive storefront for a curated collection of home and portable speakers. Visitors can explore products, view speaker details, and manage a shopping bag.

## Features

- Browse and filter the speaker collection by category.
- View product details, ratings, color, and pricing.
- Add products to the shopping bag, change quantities, and remove items.
- Persist the shopping bag in browser local storage.
- Validate an email address in the checkout form.
- Navigate between the home, shop, story, product, and cart pages.
- Use the responsive layout on desktop and mobile screens.

## Tech stack

- React 19
- React Router 7
- Vite
- Vanilla CSS
- Vitest and React Testing Library
- Oxlint

## Setup and development

From this directory, install dependencies and start the development server:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Tests and checks

Run the automated Vitest and React Testing Library suite:

```sh
npm test
```

The tests cover page rendering, navigation, checkout email validation, cart reducer actions, adding a product to the bag, and an unknown route.

Run linting and create a production build with:

```sh
npm run lint
npm run build
```

## Manual test checklist

| Feature | Steps | Expected result | Pass? |
| --- | --- | --- | --- |
| Add to cart | Open a product and click “Add to bag” | Cart count increases by 1 | Pass |
| Empty form submit | Open the cart with an item and submit checkout with the email field blank | An email validation error appears | Pass |
| Bad URL | Visit `/does-not-exist` | The Not Found page shows | Pass |
| Refresh | Add an item, then reload the page | The cart item and count persist from localStorage | Pass |
