import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CartPage } from '../pages/cartPage';

let cartPage: CartPage;

When('User clicks on cart button', async function () {
    cartPage = new CartPage(this.page);
    await cartPage.navigateToCart();
});

When('User verifies product name in cart page', async function () {
    const productData = this.testDataReader.getProductData();
    const requiredProduct = productData.requiredProduct;
    
    await this.page.waitForSelector('tbody tr.success', { timeout: 5000 });
    
    const productNames = this.page.locator('tbody tr.success td:nth-child(2)');
    const count = await productNames.count();
    
    let productFound = false;
    for (let i = 0; i < count; i++) {
        const name = await productNames.nth(i).textContent();
        if (name && name.toLowerCase().includes(requiredProduct.toLowerCase())) {
            productFound = true;
            console.log(`✓ Product found in cart: ${name}`);
            break;
        }
    }
    
    expect(productFound).toBe(true);
});

When('User clicks on delete button', async function () {
    const productData = this.testDataReader.getProductData();
    const requiredProduct = productData.requiredProduct;
    
    console.log(`Deleting product: ${requiredProduct}`);
    await cartPage.deleteProduct(requiredProduct);
});