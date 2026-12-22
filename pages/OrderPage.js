
class OrderPage {
    constructor(page) {
        this.page = page;

        this.countryDropdown = page.getByRole('combobox');

        this.termsCheckbox = page.getByRole('checkbox');

        this.proceedButton = page.getByRole('button', {
            name: 'Proceed'
        });

        this.confirmationMessage = page.getByText(
            'Thank you, your order has',
            { exact: false }
        );
    }

    async selectCountry(country) {
        await this.countryDropdown.selectOption({
            label: country
        });
    }

    async acceptTerms() {
        await this.termsCheckbox.check();
    }

    async proceed() {
        await this.proceedButton.click();
    }
}

module.exports = { OrderPage };
