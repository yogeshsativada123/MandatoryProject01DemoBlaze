import { Given, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';
import { LoginPage } from '../pages/loginPage';
import { ConfigReader } from '../utils/config-reader';
import { TestDataReader } from '../utils/test-data-reader';

let homePage: HomePage;
let configReader: ConfigReader;
let testDataReader: TestDataReader;

Given('User navigates to Demoblaze homepage', async function () {
    configReader = new ConfigReader();
    testDataReader = new TestDataReader();
    
    homePage = new HomePage(this.page);
    this.homePage = homePage;
    this.testDataReader = testDataReader;
    
    await homePage.navigateToHome();
});

When('User clicks on login button in home page', async function () {
    await this.homePage.clickLogin();
});

When('User enters existing user name and password', async function () {
    const userData = this.testDataReader.getUserData('existingUser');
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.login(userData.username, userData.password);
});