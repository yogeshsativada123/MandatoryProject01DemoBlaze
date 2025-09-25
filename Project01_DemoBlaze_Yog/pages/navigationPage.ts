import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class NavigationPage extends BasePage {
    private nextButton: Locator;
    private previousButton: Locator;

    constructor(page: Page) {
        super(page);
        
        this.nextButton = this.page.locator('//*[@id="next2"]');
        this.previousButton = this.page.locator('//*[@id="prev2"]');
    }

    async scrollToBottom(): Promise<void> {
        await this.page.evaluate(() => {
            window.scrollTo(0, document.body.scrollHeight);
        });
        await this.waitForTimeout(1000);
    }

    async clickNextButton(): Promise<boolean> {
        try {
            const isVisible = await this.nextButton.isVisible();
            if (isVisible) {
                await this.nextButton.click();
                await this.waitForTimeout(1500);
                return true;
            }
            return false;
        } catch (error) {
            console.log('Next button click failed:', error);
            return false;
        }
    }

    async clickPreviousButton(): Promise<boolean> {
        try {
            const isVisible = await this.previousButton.isVisible();
            if (isVisible) {
                await this.previousButton.click();
                await this.waitForTimeout(1500);
                return true;
            }
            return false;
        } catch (error) {
            console.log('Previous button click failed:', error);
            return false;
        }
    }

    async areNavigationButtonsVisible(): Promise<{ next: boolean; previous: boolean }> {
        const nextVisible = await this.nextButton.isVisible();
        const previousVisible = await this.previousButton.isVisible();
        
        return {
            next: nextVisible,
            previous: previousVisible
        };
    }

    async verifyPageContent(): Promise<boolean> {
        const pageTitle = await this.page.title();
        const pageContent = await this.page.content();
        
        return pageTitle.length > 0 && pageContent.length > 0;
    }
}