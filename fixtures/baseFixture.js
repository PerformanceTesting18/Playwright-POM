const { test: base, expect } = require('@playwright/test');

const { HomePage } = require('../pages/Homepage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { OrderPage } = require('../pages/OrderPage');

const test = base.extend({

    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },

    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },

    checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page));
    },

    orderPage: async ({ page }, use) => {
        await use(new OrderPage(page));
    }

});

module.exports = { test, expect };