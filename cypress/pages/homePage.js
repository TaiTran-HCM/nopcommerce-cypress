import { assertUrlEquals } from '../utils/assert';
import { HeaderComponent, headerLinks } from '../components/HeaderComponent';

const header = new HeaderComponent();

export class HomePage {
    visit() {
        cy.visit('/');
    }

    clickRegister() {
        header.clickHeaderLink(headerLinks.register.label);
    }

    clickLogin() {
        header.clickHeaderLink(headerLinks.login.label);
    }

    verifyTitle() {
        cy.title().should('include', Cypress.env('homePageTitle'));
    }

    verifyUrl() {
        assertUrlEquals(Cypress.config('baseUrl') + '/');
    }

    isHomePage() {
        this.verifyTitle();
        this.verifyUrl();
    }
}
