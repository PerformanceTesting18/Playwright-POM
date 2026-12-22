
const { HeaderComponent } = require('../components/HeaderComponent');
const { ProductComponent } = require('../components/ProductComponent');

class HomePage {
    constructor(page) {
        this.page = page;
        this.header = new HeaderComponent(page);
        this.product = new ProductComponent(page);
    }

    async navigate() {
        await this.page.goto('/seleniumPractise/#/');
    }

    async addProduct(productName) {
        await this.product.addProduct(productName);
    }

    async goToCart() {
        await this.header.openCart();
    }

    async verifyHomePage() {
        await this.header.topDealsLink.waitFor({
            state: 'visible'
        });
    }

    getAddedButton(productName) {
        return this.product.getAddedButton(productName);
    }
}

module.exports = { HomePage };
