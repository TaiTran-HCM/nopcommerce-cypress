import { HomePage } from '../../pages/HomePage';
import { SigninPage } from '../../pages/SigninPage';
import users from '../../fixtures/data/users.json';

describe('Sign In', () => {
    const home = new HomePage();
    const signin = new SigninPage();

    beforeEach(() => {
        home.visit();
        home.clickLogin();
    });

    context('Successful login', () => {
        it('should login with valid credentials', () => {
            signin.fillCredentials(users.validUser);
            signin.submit();
            signin.verifyLoginSuccess();
        });
    });

    context('Login validation errors', () => {
        it('should show error with invalid credentials', () => {
            signin.fillCredentials({ email: 'wrong@user.com', password: 'wrongpass' });
            signin.submit();
            signin.verifyErrorMessage();
        });

        it('should show required error when email is empty', () => {
            signin.fillPassword('Password123!');
            signin.submit();
            signin.verifyRequiredMessage('Email');
        });

        it('should show error when password is empty', () => {
            signin.fillEmail(users.validUser.email);
            signin.submit();
            signin.verifyIncorrectCredentials();
        });

        it('should show error for invalid email format', () => {
            signin.fillCredentials({ email: 'invalid-email', password: 'Password123!' });
            signin.submit();
            signin.verifyInvalidEmailMessage();
        });
    });
});
