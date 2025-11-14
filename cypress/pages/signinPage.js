import { SIGNIN_LOCATORS as LOC } from '../locators/signinLocators';
import { SIGNIN_CONTENT as MSG } from '../fixtures/contents/signinContent';
import { HeaderComponent, headerLinks } from '../components/HeaderComponent';
import { HomePage } from './HomePage';
import { assertUrlIncludes } from '../utils/assert';

const header = new HeaderComponent();
const home = new HomePage();

export class SigninPage {

    getForm() {
        return cy.get(LOC.form).contains(MSG.returningCustomerTitle).parent();
    }

    fillEmail(email) {
        this.getForm().find(LOC.emailInput).clear().type(email);
    }

    fillPassword(password) {
        this.getForm().find(LOC.passwordInput).clear().type(password);
    }

    fillCredentials(user) {
        this.fillEmail(user.email);
        this.fillPassword(user.password);
    }

    submit() {
        this.getForm().find(LOC.loginButton).click();
    }

    verifyLoginSuccess(returnUrl = null) {
        header.getHeaderLink(headerLinks.logOut.label);
        if (returnUrl) {
            assertUrlIncludes(returnUrl);
        } else {
            home.isHomePage();
        }
    }

    verifyErrorMessage() {
        cy.get(LOC.errorMessage)
            .should('contain.text', MSG.errorMessage)
            .and('contain.text', MSG.notFoundCredentialMessage);
    }

    verifyIncorrectCredentials() {
        cy.get(LOC.errorMessage)
            .should('contain.text', MSG.errorMessage)
            .and('contain.text', MSG.inCorrectCredentialsMessage);
    }

    verifyRequiredMessage(field) {
        let selector;
        let msg;

        switch (field.toLowerCase()) {
            case 'email':
                selector = LOC.emailError;
                msg = MSG.requiredField;
                break;
            case 'password':
                selector = LOC.passwordError;
                msg = MSG.requiredField;
                break;
            default:
                throw new Error(`Unknown field: ${field}`);
        }

        cy.get(selector)
            .should('be.visible')
            .and('contain.text', msg);
    }

    verifyInvalidEmailMessage() {
        cy.get(LOC.emailError)
            .should('be.visible')
            .and('contain.text', MSG.invalidEmail);
    }
}
