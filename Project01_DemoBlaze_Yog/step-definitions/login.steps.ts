import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

let loginPage: LoginPage;

Then('User verify user name after successful login', async function () {
    await this.page.waitForTimeout(3000);
    
    const isWelcomeVisible = await this.homePage.isWelcomeMessageVisible();
    expect(isWelcomeVisible).toBe(true);
    
    const welcomeMessage = await this.homePage.getWelcomeMessage();
    const userData = this.testDataReader.getUserData('existingUser');
    
    expect(welcomeMessage).toContain('Welcome');
    expect(welcomeMessage).toContain(userData.username);
});