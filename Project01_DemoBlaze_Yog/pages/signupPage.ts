import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class SignUpPage extends BasePage {

    private signUpModal: Locator;
    private signUpLink: Locator;
    private usernameInput: Locator;
    private passwordInput: Locator;
    private signUpButton: Locator;

    constructor(page: Page) {
        super(page);
        
        this.signUpModal = this.page.locator('//*[@id="signInModal"]/div/div');
        this.signUpLink = this.page.locator('#signin2');
        this.usernameInput = this.page.locator('#sign-username');
        this.passwordInput = this.page.locator('#sign-password');
        this.signUpButton = this.page.locator('button:has-text("Sign up")');
    }

    async signUp(username: string, password: string): Promise<void> {

        
        await this.signUpLink.click();
        await this.signUpModal.waitFor({ state: 'visible' });
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.signUpButton.click();
        await this.waitForTimeout(2000);
    }

    async acceptAlert(): Promise<void> {
        this.page.on('dialog', async (dialog) => {``
            await dialog.accept();
        });
    }
}