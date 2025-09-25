import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class LoginPage extends BasePage {

    private usernameInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;

    constructor(page: Page) {
        super(page);
        
        this.usernameInput = this.page.locator('#loginusername');
        this.passwordInput = this.page.locator('#loginpassword');
        this.loginButton = this.page.locator('button:has-text("Log in")');

    }

    async login(username: string, password: string): Promise<void> {
        
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        await this.waitForTimeout(2000);
    }

    async acceptAlert(): Promise<void> {
        this.page.on('dialog', async (dialog) => {
            await dialog.accept();
        });
    }
}