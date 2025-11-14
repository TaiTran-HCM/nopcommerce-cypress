import { PRODUCT_CARD_LOCATORS as LOC } from '../locators/productCardLocators';

export class ProductCardComponent {

    getCard(productId) {
        return cy.get(LOC.card(productId))
            .should('be.visible')
            .scrollIntoView();
    }

    clickAddToCard(productId) {
        this.getCard(productId).find(LOC.addToCartBtn).should('be.visible').click();
    }

    clickAddToWishlist(productId) {
        this.getCard(productId).find(LOC.addToWishlistBtn).should('be.visible').click();
    }

    clickImage(productId) {
        this.getCard(productId)
            .find(LOC.productImage)
            .should('be.visible')
            .click({ force: true });
    }

    clickTitle(productId) {
        this.getCard(productId)
            .find(`${LOC.productTitle} a`)
            .should('be.visible')
            .click({ force: true });
    }

    verifyProduct(productId, productName, productRate, productPrice) {
        this.verifyName(productId, productName);
        this.verifyPrice(productId, productPrice);
        this.verifyRate(productId, productRate);
    }

    verifyName(productId, productName) {
        this.getCard(productId).find(LOC.productTitle).should('contain.text', productName);
    }

    verifyPrice(productId, productPrice) {
        this.getCard(productId).find(LOC.productPrice).should('contain.text', productPrice);
    }

    verifyRate(productId, productRate) {
        this.getCard(productId).find(LOC.productRate)
            .should('have.attr', 'style')
            .and('eq', 'width: ' + productRate);
    }
}
