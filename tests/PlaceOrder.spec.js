
const { test, expect } = require('../fixtures/baseFixture');

test('Verify Brocolli order', async ({
    homePage,
    cartPage,
    checkoutPage,
    orderPage
}) => {

    await homePage.navigate();

    await homePage.addProduct('Brocolli - 1 Kg');

    await expect(
        homePage.getAddedButton('Brocolli - 1 Kg')
    ).toBeVisible();

    await homePage.goToCart();

    await cartPage.proceedToCheckout();

    await checkoutPage.placeOrder();

    await orderPage.selectCountry('Algeria');

    await orderPage.acceptTerms();

    await orderPage.proceed();

    await expect(
        orderPage.confirmationMessage
    ).toBeVisible();

});

test('Verify Cucumber order', async ({
    homePage,
    cartPage,
    checkoutPage,
    orderPage
}) => {

    await homePage.navigate();

    await homePage.addProduct('Cucumber - 1 Kg');

    await expect(
        homePage.getAddedButton('Cucumber - 1 Kg')
    ).toBeVisible();

    await homePage.goToCart();

    await cartPage.proceedToCheckout();

    await checkoutPage.placeOrder();

    await orderPage.selectCountry('India');

    await orderPage.acceptTerms();

    await orderPage.proceed();

    await expect(
        orderPage.confirmationMessage
    ).toBeVisible();

});
