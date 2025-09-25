import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class AboutUsPage extends BasePage {
    
    private aboutUsModal: Locator;
    private videoPlayer: Locator;
    private closeButton: Locator;

    constructor(page: Page) {
        super(page);
        
        this.aboutUsModal = this.page.locator('//*[@id="videoModalLabel"]');
        this.videoPlayer = this.page.locator('//*[@id="example-video"]/div[5]/div');
        this.closeButton = this.page.locator('//*[@id="videoModal"]/div/div/div[3]/button');

    }

    async openAboutUsModal(): Promise<void> {
        await this.aboutUsModal.waitFor({ state: 'visible' });
        await this.waitForTimeout(1000);
    }

    async closeModal(): Promise<void> {
        
        await this.aboutUsModal.waitFor({ state: 'hidden' });
        await this.waitForTimeout(1000);
    }

    async interactWithVideo(): Promise<void> {
        await this.openAboutUsModal();
        await this.videoPlayer.click();
       await this.closeButton.click();

    }
}