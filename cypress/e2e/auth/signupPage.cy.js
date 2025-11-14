import { faker } from '@faker-js/faker';
import { HomePage } from '../../pages/HomePage';
import { SignupPage } from '../../pages/SignupPage';

describe('Sign Up', () => {
    const home = new HomePage();
    const signup = new SignupPage();

    beforeEach(() => {
        home.visit();
        home.clickRegister();
    });

    context('Successful registration', () => {
        it('should register a new user successfully', () => {
            const user = {
                firstName: faker.person.firstName(),
                lastName: faker.person.lastName(),
                email: faker.internet.email(),
                password: 'Password123!',
                gender: faker.person.sex(),
            };

            signup.fillForm(user);
            signup.submit();
            signup.verifySuccessMessage();
        });
    });

    context('Validation errors', () => {
        it('should show error when email already exists', () => {
            const user = {
                firstName: faker.person.firstName(),
                lastName: faker.person.lastName(),
                email: 'kaitu27@gmail.com',
                password: 'Password123!',
            };

            signup.fillForm(user);
            signup.submit();
            signup.verifyEmailAlreadyExists();
        });

        it('should show error for weak password', () => {
            signup.fillPassword('123');
            signup.submit();
            signup.verifyWeakPasswordMessage();
        });

        it('should show error when password confirmation does not match', () => {
            signup.fillPassword(faker.internet.password());
            signup.fillConfirmPassword(faker.internet.password());
            signup.submit();
            signup.verifyNotMatchPasswordMessage();
        });

        it('should show error for invalid email format', () => {
            signup.fillEmail('invalidEmail');
            signup.submit();
            signup.verifyInvalidEmailMessage();
        });

        it('should show required field errors', () => {
            signup.submit();

            ['First name', 'Last name', 'Email', 'Confirm password'].forEach(field => {
                signup.verifyRequiredMessage(field);
            });
        });
    });
});

