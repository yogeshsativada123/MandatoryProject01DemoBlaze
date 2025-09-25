import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class ProductPage extends BasePage {

    private laptopsCategory: Locator;
    private monitorsCategory: Locator;
    private phonesCategory: Locator;
    private productNames: Locator;
    private productPageTitle: Locator;
    private productDescription: Locator;
    private productPrice: Locator;
    private addToCartButton: Locator;
    private cartLink: Locator;

    constructor(page: Page) {
        super(page);
        
        this.laptopsCategory = this.page.locator('a:has-text("Laptops")');
        this.monitorsCategory = this.page.locator('a:has-text("Monitors")');
        this.phonesCategory = this.page.locator('a:has-text("Phones")');
        this.productNames = this.page.locator('//h4');
        this.productPageTitle = this.page.locator('.name');
        this.productDescription = this.page.locator('//*[@id="more-information"]/p');
        this.productPrice = this.page.locator('.price-container');
        this.addToCartButton = this.page.locator('a:has-text("Add to cart")');
        this.cartLink = this.page.locator('#cartur');
    }

    async clickLaptopsCategory(): Promise<void> {
        await this.laptopsCategory.click();
        await this.waitForTimeout(2000);
    }

    async clickMonitorsCategory(): Promise<void> {
        await this.monitorsCategory.click();
        await this.waitForTimeout(2000);
    }

    async clickPhonesCategory(): Promise<void> {
        await this.phonesCategory.click();
        await this.waitForTimeout(2000);
    }

    async getAllProductNames(): Promise<string[]> {
        await this.productNames.first().waitFor({ state: 'visible' });
        const count = await this.productNames.count();
        const names: string[] = [];
        
        for (let i = 0; i < count; i++) {
            const name = await this.productNames.nth(i).textContent();
            if (name) {
                names.push(name.trim());
            }
        }
        return names;
    }

    async printAllProductNames(): Promise<void> {
        const productNames = await this.getAllProductNames();
        console.log('=== Available Products ===');
        productNames.forEach((name, index) => {
            console.log(`${index + 1}. ${name}`);
        });
        console.log('===========================');
    }

    async clickProductByName(productName: string): Promise<void> {
        const productLink = this.page.locator(`a:has-text("${productName}")`).first();
        
        if (await productLink.isVisible()) {
            await productLink.click();
        } else {
            const productCard = this.page.locator('.card', { has: this.page.locator(`:has-text("${productName}")`) }).first();
            await productCard.click();
        }
        
        await this.waitForTimeout(2000);
    }

    async getProductPageTitle(): Promise<string> {
        return await this.productPageTitle.textContent() || '';
    }

    async getProductDescription(): Promise<string> {
        return await this.productDescription.textContent() || '';
    }

    async getProductPrice(): Promise<string> {
        return await this.productPrice.textContent() || '';
    }

    async verifyProductDetails(expectedProduct: string): Promise<boolean> {
        const actualTitle = await this.getProductPageTitle();
        const description = await this.getProductDescription();
        
        console.log(`Product Title: ${actualTitle}`);
        console.log(`Product Description: ${description}`);
        
        return actualTitle.includes(expectedProduct) && description.length > 0;
    }

    async clickAddToCart(): Promise<void> {
        await this.addToCartButton.click();
        await this.waitForTimeout(2000);
    }


    async clickCart(): Promise<void> {
        await this.cartLink.click();
        await this.waitForTimeout(2000);
    }

    async acceptAlert(): Promise<void> {
        this.page.once('dialog', async (dialog) => {
            console.log('Alert message:', dialog.message());
            await dialog.accept();
        });
    }

    async verifyProductAddedAlert(): Promise<boolean> {
        return new Promise((resolve) => {
            this.page.once('dialog', async (dialog) => {
                const message = dialog.message();
                console.log('Alert message received:', message);
                await dialog.accept();
                resolve(message.includes('Product added'));
            });
            
            setTimeout(() => {
                resolve(false);
            }, 3000);
        });
    }
  
}