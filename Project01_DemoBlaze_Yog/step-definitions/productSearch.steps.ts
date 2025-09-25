import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ProductPage } from '../pages/productPage';

let productPage: ProductPage;

When('User clicks on Laptops category', async function () {
    productPage = new ProductPage(this.page);
    await productPage.clickLaptopsCategory();
});

When('User views all product names and prints them', async function () {
    await productPage.printAllProductNames();
});

When('User clicks on required product name', async function () {
    const productData = this.testDataReader.getProductData();
    const requiredProduct = productData.requiredProduct;
    console.log(`Clicking on product: ${requiredProduct}`);
    
    await productPage.clickProductByName(requiredProduct);
});

Then('User should see correct product name and description on product page', async function () {
    const productData = this.testDataReader.getProductData();
    const requiredProduct = productData.requiredProduct;
    
    // Verify product details
    const productDetailsCorrect = await productPage.verifyProductDetails(requiredProduct);
    expect(productDetailsCorrect).toBe(true);
    
    // Additional verification
    const productTitle = await productPage.getProductPageTitle();
    const productDescription = await productPage.getProductDescription();
    
    expect(productTitle).toContain(requiredProduct);
    expect(productDescription.length).toBeGreaterThan(0);
    expect(productDescription).not.toBe('Product description');
});

When('User clicks on add to cart button', async function () {
    // Set up alert handler before clicking add to cart
    await productPage.clickAddToCart();
});
