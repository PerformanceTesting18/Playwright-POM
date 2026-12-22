
class CheckoutPage {
    constructor(page) {
        this.page = page;

        this.placeOrderButton = page.getByRole('button', {
            name: 'Place Order'
        });
    }

    async placeOrder() {
        await this.placeOrderButton.click();
    }
}

module.exports = { CheckoutPage };
