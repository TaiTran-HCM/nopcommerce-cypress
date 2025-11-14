export const SIGNUP_LOCATORS = {
    form: 'div.page.registration-page',
    resultPage: 'div.page.registration-result-page',
    firstName: '#FirstName',
    lastName: '#LastName',
    email: '#Email',
    password: '#Password',
    confirmPassword: '#ConfirmPassword',
    registerBtn: '#register-button',
    gender: {
        male: '#gender-male',
        female: '#gender-female'
    },
    validationMsg: {
        firstName: '[data-valmsg-for="FirstName"]',
        lastName: '[data-valmsg-for="LastName"]',
        email: '[data-valmsg-for="Email"]',
        password: '[data-valmsg-for="Password"]',
        confirmPassword: '[data-valmsg-for="ConfirmPassword"]',
        summaryError: '.message-error.validation-summary-errors'
    },
    successMessage: '.result'
};
