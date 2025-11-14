import { SEARCH_LOCATORS as LOC } from '../locators/searchLocators';

export class SearchComponent {

    fillSearchTerm(term) {
        cy.get(LOC.searchInput).clear().type(term);
    }

    clickSearchButton() {
        cy.get(LOC.searchButton).click();
    }

    search(term) {
        this.fillSearchTerm(term);
        this.clickSearchButton();
    }

    verifyProductInResults(productCards, products) {
        products.forEach(product => {
            productCards.verifyProduct(product.id, product.name, product.rate, product.price);
        });
    }
}
