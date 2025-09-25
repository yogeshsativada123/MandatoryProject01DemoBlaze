import { Page, Locator } from '@playwright/test';

export class BasePage {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateTo(url: string): Promise<void> {
        await this.page.goto(url);
    }

    async waitForTimeout(milliseconds: number): Promise<void> {
        await this.page.waitForTimeout(milliseconds);
    }

    async getTitle(): Promise<string> {
        return await this.page.title();
    }

    async waitForLoadState(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
    }
}