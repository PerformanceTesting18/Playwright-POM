
class ProductComponent {
    constructor(page) {
        this.page = page;

        this.products = page.locator('.products .product');
    }

    getProduct(productName) {
        return this.products.filter({
            hasText: productName
        });
    }

    async addProduct(productName) {
        const product = this.getProduct(productName);

        await product.getByRole('button', {
            name: 'ADD TO CART'
        }).click();
    }

  //  getAddedButton(productName) {
    //    return this.getProduct(productName).getByRole('button', {
        //    name: '✔ ADDED'
      //  });
    //}
}

module.exports = { ProductComponent };
