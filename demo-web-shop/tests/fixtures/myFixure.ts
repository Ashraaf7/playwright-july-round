import { test as base } from '@playwright/test';
import { LoginPage } from '../../pages/login-page';
import { HomePage } from '../../pages/home-page';
import loginData from '../../test-data/loginData.json';
import products from '../../test-data/products.json';
import { CartPage } from '../../pages/cart-page';
import { logger } from '../../utils/logger';

type fixures = {
    login: LoginPage;
    home: HomePage;
    cart: CartPage;
}


export const test = base.extend<fixures>({
    login: async ({ page }, use) => {
        logger.info('Fixture login: starting login precondition');
        const loginPage = new LoginPage(page);
        await loginPage.navigateTo();
        await loginPage.login(loginData.email, loginData.password);
        await loginPage.expectUserLabelVisible(loginData.email);

        await use(loginPage);

        logger.info('Fixture login: starting logout postcondition');
        const homePage = new HomePage(page);
        await homePage.logout();
        await homePage.expectUserLoggedOut();
    },

    home: async ({ login, page }, use) => {
        logger.info('Fixture home: adding product before the test');
        const homePage = new HomePage(page);
        await homePage.addToCart(products.productName);


        await use(homePage); //test case executuion

        logger.info('Fixture home: clearing cart after the test');
        const cartPage = new CartPage(page);
        await cartPage.navigateTo();
        await cartPage.clearCart();
        await cartPage.validateCartToBeEmpty();
    }

});