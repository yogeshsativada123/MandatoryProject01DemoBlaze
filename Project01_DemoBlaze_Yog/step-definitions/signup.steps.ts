import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { SignUpPage } from '../pages/signupPage';

let signUpPage: SignUpPage;

When('User signs up with username and password', async function () {
    const userData = this.testDataReader.getUserData('validUser');
    signUpPage = new SignUpPage(this.page);
    await signUpPage.signUp(userData.username, userData.password);
});

Then('User should see success message in popup', async function () {
    await signUpPage.acceptAlert();
});