import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class ContactPage extends BasePage {

    private contactModal: Locator;
    private contactEmailInput: Locator;
    private contactNameInput: Locator;
    private messageInput: Locator;
    private sendMessageButton: Locator;
    private closeButton: Locator;

    constructor(page: Page) {
        super(page);
        
        this.contactModal = this.page.locator('#exampleModal');   //need to check
        this.contactEmailInput = this.page.locator('#recipient-email');
        this.contactNameInput = this.page.locator('#recipient-name');
        this.messageInput = this.page.locator('#message-text');
        this.sendMessageButton = this.page.locator('button[onclick="send()"]');
        this.closeButton = this.page.locator('//*[@id="exampleModal"]/div/div/div[3]/button[1]');
    }

    async openContactModal(): Promise<void> {
        await this.contactModal.waitFor({ state: 'visible' });
        await this.waitForTimeout(1000);
    }

    async fillContactForm(email: string, name: string, message: string): Promise<void> {
        await this.contactEmailInput.waitFor({ state: 'visible' });
        await this.contactNameInput.waitFor({ state: 'visible' });
        await this.messageInput.waitFor({ state: 'visible' });

        await this.contactEmailInput.fill(email);
        await this.contactNameInput.fill(name);
        await this.messageInput.fill(message);
    }

    async sendMessage(): Promise<void> {
        await this.sendMessageButton.click();
        await this.contactModal.waitFor({ state: 'hidden' });
        await this.waitForTimeout(2000);
    }

    async acceptAlert(): Promise<void> {
        this.page.once('dialog', async (dialog) => {
            console.log('Contact dialog message:', dialog.message());
            await dialog.accept();
        });
    }
}