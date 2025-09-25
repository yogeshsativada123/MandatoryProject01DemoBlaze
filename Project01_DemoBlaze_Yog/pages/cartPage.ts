import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class CartPage extends BasePage {
    private cartItems: Locator;
    private deleteButton: Locator;

    constructor(page: Page) {
        super(page);
        
        this.cartItems = this.page.locator('tbody tr.success');   //need to check
        this.deleteButton = this.page.locator('(//*[@id="tbodyid"]/tr/td[4]/a)[1]');
    }

    async navigateToCart(): Promise<void> {
        await this.page.locator('#cartur').click();
        await this.waitForTimeout(3000);
    }

    async deleteProduct(productName: string): Promise<void> {
            await this.deleteButton.click();
            console.log(`Deleted product: ${productName}`);
    }
    }