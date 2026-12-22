
class HeaderComponent {
    constructor(page) {
        this.page = page;

        this.cartLink = page.getByRole('link', {
            name: 'Cart'
        });

        this.topDealsLink = page.getByRole('link', {
            name: 'Top Deals'
        });
    }

    async openCart() {
        await this.cartLink.click();
    }
}

module.exports = { HeaderComponent };
