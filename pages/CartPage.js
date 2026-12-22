
class CartPage {
    constructor(page) {
        this.page = page;

        this.checkoutButton = page.getByRole('button', {
            name: 'PROCEED TO CHECKOUT'
        });
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }
}

module.exports = { CartPage };
