import { test } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';
import { HomePage } from '../../pages/HomePage';
import { ProductPage } from '../../pages/ProductPage';
import cartData from '../../test-data/cart-data.json';

// spec: specs/add-to-cart.plan.md
// seed: tests/seed.spec.ts

test.describe('Add to cart', () => {
  test('Add a single product and verify it appears in the cart', async ({ page }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    // 1. Navigate to the Demoblaze home page with an empty cart.
    await homePage.navigateToHome();

    // 2. Click the Samsung galaxy s6 product to open its details page.
    await homePage.openProduct(cartData.productName);

    // 3. Verify the product title, price and Add to cart button.
    await productPage.verifyProductDetails(cartData.productName, cartData.price);

    // 4. Click Add to cart and verify the "Product added" alert is accepted.
    await productPage.addToCart(cartData.expectedAlertMessage);

    // 5. Open the Cart page.
    await homePage.openCart();

    // 6. Verify exactly one matching row and that the total equals the product price.
    await cartPage.verifySingleProductInCart(cartData.productName, cartData.price);
  });
});
