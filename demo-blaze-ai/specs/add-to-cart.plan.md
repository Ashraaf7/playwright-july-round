# Demoblaze - Add to Cart Test Plan

## Application Overview

Demoblaze (https://www.demoblaze.com/) is a demo e-commerce store. The home page lists products by category (Phones, Laptops, Monitors). A product page has an "Add to cart" button that triggers a browser alert ("Product added"). The Cart page (`/cart.html`) lists added products in a table (Pic, Title, Price) with a Delete link and a "Place Order" button.

Scope: add a single product and verify it exists in the cart. Placing an order is out of scope.

## Seed

`tests/seed.spec.ts` (uses `LoginPage.navigateToHome()`; no login is required for this feature).

## Conventions (per AGENTS.md)

- New Page Objects: `pages/HomePage.ts`, `pages/ProductPage.ts`, `pages/CartPage.ts`. Locators and assertions live in the Page Objects.
- Product data in `test-data/cart-data.json` (not hardcoded in the spec).
- Spec file: `tests/ui/add-to-cart.spec.ts`.
- Use `getByRole` / `getByText` locators, verified against the live page before implementation.
- Register the dialog handler before clicking "Add to cart", and assert the alert text.

## Test Scenarios

### 1. Add to Cart

**Seed:** `tests/seed.spec.ts`

#### 1.1 Add a single product and verify it appears in the cart

**Steps:**
1. Navigate to https://www.demoblaze.com/ with a fresh browser context (empty cart).
   - expect: The home page loads and the product list is visible.
2. Click a product from the list (for example "Samsung galaxy s6").
   - expect: The product details page opens.
   - expect: The product title and price are displayed.
   - expect: The "Add to cart" button is visible.
3. Register a dialog handler, then click "Add to cart".
   - expect: An alert with the text "Product added" appears and is accepted.
4. Click "Cart" in the top navigation bar.
   - expect: The Cart page opens (URL contains `cart.html`).
5. Wait for the cart table to load.
   - expect: Exactly one row is in the cart.
   - expect: The row title matches the product added in step 2.
   - expect: The row price matches the price shown on the product page.
   - expect: The total price equals the product price.

**Notes:** Stop after verifying the cart contents. Do not click "Place Order" or fill the order form.

## Assumptions and Risks

- The cart is stored per session/user, so each test must start in a new context to keep tests independent.
- The cart table loads asynchronously. Use web-first assertions, with no hardcoded waits.
- The "Product added" alert appears only if the dialog handler is registered before the click.
- Product names and prices are on the live site and may change. Keep them in `test-data/cart-data.json`.
