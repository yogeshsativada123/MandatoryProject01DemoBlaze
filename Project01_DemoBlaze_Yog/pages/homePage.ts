import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';
import { ConfigReader } from '../utils/config-reader';

export class HomePage extends BasePage {
    private configReader: ConfigReader;

    private signUpLink: Locator;
    private loginLink: Locator;
    private welcomeMessage: Locator;
    private contactLink: Locator;
    private aboutUsLink: Locator;
    private cartLink: Locator;
    private homeLink: Locator;

    constructor(page: Page) {
        super(page);
        this.configReader = new ConfigReader();
        
        this.signUpLink = this.page.locator('#signin2');
        this.loginLink = this.page.locator('#login2');
        this.welcomeMessage = this.page.locator('#nameofuser');
        this.contactLink = this.page.locator('a[data-target="#exampleModal"]');
        this.aboutUsLink = this.page.locator('a[data-target="#videoModal"]');
        this.cartLink = this.page.locator('#cartur');
        this.homeLink = this.page.locator('//*[@id="navbarExample"]/ul/li[1]/a');
    }

    async navigateToHome(): Promise<void> {
        const baseUrl = this.configReader.getBaseUrl();
        await this.navigateTo(baseUrl);
        await this.waitForLoadState();
    }

    async clickSignUp(): Promise<void> {
        await this.signUpLink.click();
        await this.waitForTimeout(1000);
    }

    async clickLogin(): Promise<void> {
        await this.loginLink.click();
        await this.waitForTimeout(1000);
    }

    async clickContact(): Promise<void> {
        await this.contactLink.click();
        await this.waitForTimeout(1000);
    }

    async clickAboutUs(): Promise<void> {
        await this.aboutUsLink.click();
        await this.waitForTimeout(1000);
    }

    async clickCart(): Promise<void> {
        await this.cartLink.click();
        await this.waitForTimeout(1000);
    }

    async clickHome(): Promise<void> {
        await this.homeLink.click();
        await this.waitForTimeout(1000);
    }

    async getWelcomeMessage(): Promise<string> {
        return await this.welcomeMessage.textContent() || '';
    }

    async isWelcomeMessageVisible(): Promise<boolean> {
        return await this.welcomeMessage.isVisible();
    }

    async isUserLoggedIn(): Promise<boolean> {
        return await this.isWelcomeMessageVisible();
    }
}