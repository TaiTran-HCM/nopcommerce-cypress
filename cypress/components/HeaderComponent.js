import { assertUrlIncludes } from '../utils/assert';
import { HEADER_LOCATORS as LOC } from '../locators/headerLocators';

export const headerLinks = {
    register: { label: 'Register', url: '/register', requireLogin: false, alwaysVisible: false },
    login: { label: 'Log in', url: '/login', requireLogin: false, alwaysVisible: false },
    cart: { label: 'Shopping cart', url: '/cart', requireLogin: false, alwaysVisible: true },
    wishlist: { label: 'Wishlist', url: '/wishlist', requireLogin: false, alwaysVisible: true },
    myAccount: { label: 'My account', url: '/customer/info', requireLogin: true, alwaysVisible: false },
    logOut: { label: 'Log out', url: '/', requireLogin: true, alwaysVisible: false },
};

export class HeaderComponent {
    constructor(homePage) {
        this.homePage = homePage;
    }

    getHeaderLink(label) {
        return cy.get(LOC.links)
            .contains(label)
            .should('exist')
            .should('be.visible');
    }

    clickHeaderLink(label) {
        this.getHeaderLink(label).click({ force: true });
    }

    clickHeaderLinkAndAssert(label, expectedUrl) {
        this.clickHeaderLink(label);
        assertUrlIncludes(expectedUrl);
    }

    verifyHeader() {
        cy.get(LOC.upper).should('be.visible');
        this.verifyHeaderLinks();
        cy.get(LOC.lower).should('be.visible');
        this.verifyHeaderLower();
    }

    verifyHeaderLower() {
        this.verifyHeaderLogo();
    }

    verifyHeaderLogo() {
        cy.get(LOC.logo)
            .should('be.visible')
            .within(() => {
                cy.get('a img')
                    .should('be.visible')
                    .should('have.attr', 'src')
                    .and('include', Cypress.env('headerLogoUrl'));

                cy.get('a').click();
            });

        this.homePage.isHomePage();
    }

    verifyHeaderLinks(isLogin = false) {
        const visibleLinks = Object.values(headerLinks).filter(link => {
            return link.alwaysVisible || (isLogin ? link.requireLogin : !link.requireLogin);
        });

        visibleLinks.forEach(link => {
            this.clickHeaderLinkAndAssert(link.label, link.url);
            cy.go('back');
            this.homePage.isHomePage();
        });
    }
}
