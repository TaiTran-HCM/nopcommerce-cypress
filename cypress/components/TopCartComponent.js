import { HEADER_LOCATORS as LOC } from '../locators/headerLocators';

export class TopCartComponent {

    getQty() {
        return cy.get(LOC.topCartQty)
            .invoke('text')
            .then(text => parseInt(text.match(/\d+/)[0]));
    }

    verifyQty(expectedQty) {
        cy.get(LOC.topCartQty).should('have.text', `(${expectedQty})`);
    }

    addProductAndVerify(productCardComponent, productId) {
        this.getQty().then(qty => {
            productCardComponent.clickAddToCard(productId);
            this.verifyQty(qty + 1);
        });
    }
}
