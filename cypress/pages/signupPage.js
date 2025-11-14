import { SIGNUP_LOCATORS as LOC } from '../locators/signupLocators';
import { SIGNUP_CONTENT as MSG } from '../fixtures/contents/signupContent';

export class SignupPage {

    getForm() {
        return cy.get(LOC.form);
    }

    fillForm(user) {
        this.selectGender(user.gender || 'male');
        this.fillFirstName(user.firstName);
        this.fillLastName(user.lastName);
        this.fillEmail(user.email);
        this.fillPassword(user.password);
        this.fillConfirmPassword(user.password);
    }

    fillFirstName(firstName) { this.getForm().find(LOC.firstName).clear().type(firstName); }
    fillLastName(lastName) { this.getForm().find(LOC.lastName).clear().type(lastName); }
    fillEmail(email) { this.getForm().find(LOC.email).clear().type(email); }
    fillPassword(password) { this.getForm().find(LOC.password).clear().type(password); }
    fillConfirmPassword(password) { this.getForm().find(LOC.confirmPassword).clear().type(password); }
    submit() { this.getForm().find(LOC.registerBtn).click(); }

    selectGender(gender) {
        this.getForm().find(LOC.gender[gender.toLowerCase()])
            .should('be.visible')
            .check({ force: true });
    }

    verifySuccessMessage() {
        cy.get(LOC.resultPage).within(() => {
            cy.get(LOC.successMessage).should('contain', MSG.successMessage);
        });
    }

    verifyInvalidEmailMessage() {
        this.getForm().find(LOC.validationMsg.email)
            .should('be.visible')
            .and('contain.text', MSG.invalidEmail);
    }

    verifyEmailAlreadyExists() {
        this.getForm().find(LOC.validationMsg.summaryError)
            .should('contain', MSG.emailAlreadyExists);
    }

    verifyWeakPasswordMessage() {
        this.getForm().find(LOC.validationMsg.password)
            .should('be.visible')
            .and('contain.text', MSG.weakPassword);
    }

    verifyNotMatchPasswordMessage() {
        this.getForm().find(LOC.validationMsg.confirmPassword)
            .should('be.visible')
            .and('contain.text', MSG.notMatchPassword);
    }

    verifyRequiredMessage(fieldName) {
        const selectorMap = {
            'First name': LOC.validationMsg.firstName,
            'Last name': LOC.validationMsg.lastName,
            'Email': LOC.validationMsg.email,
            'Password': LOC.validationMsg.password,
            'Confirm password': LOC.validationMsg.confirmPassword
        };

        const selector = selectorMap[fieldName];
        const message = MSG.requiredMessages[fieldName];

        if (!selector || !message) {
            throw new Error(`Field name "${fieldName}" not exists in verifyRequiredMessage()`);
        }

        this.getForm().find(selector).should('contain.text', message);
    }
}
