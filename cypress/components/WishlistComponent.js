import { HEADER_LOCATORS as LOC } from '../locators/headerLocators';

export class WishlistComponent {

    getQty() {
        return cy.get(LOC.wishlistQty)
            .invoke('text')
            .then(text => parseInt(text.match(/\d+/)[0]));
    }

    verifyQty(expectedQty) {
        cy.get(LOC.wishlistQty).should('have.text', `(${expectedQty})`);
    }

    addProductAndVerify(productCardComponent, productId) {
        this.getQty().then(qty => {
            productCardComponent.clickAddToWishlist(productId);
            this.verifyQty(qty + 1);
        });
    }
}