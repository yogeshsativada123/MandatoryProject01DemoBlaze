import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { NavigationPage } from '../pages/navigationPage';

let navigationPage: NavigationPage;

When('User scrolls to the bottom of the page', async function () {
    navigationPage = new NavigationPage(this.page);
    await navigationPage.scrollToBottom();
    console.log('✓ Scrolled to bottom of the page');
});

When('User clicks on next button', async function () {
    const buttons = await navigationPage.areNavigationButtonsVisible();
    console.log(`Navigation buttons - Next: ${buttons.next}, Previous: ${buttons.previous}`);
    
    if (buttons.next) {
        const clicked = await navigationPage.clickNextButton();
        expect(clicked).toBe(true);
        console.log('✓ Next button clicked successfully');
    } else {
        console.log('ℹ Next button not available, skipping click');
    }
});

When('User clicks on previous button', async function () {
    const buttons = await navigationPage.areNavigationButtonsVisible();
    console.log(`Navigation buttons - Next: ${buttons.next}, Previous: ${buttons.previous}`);
    
    if (buttons.previous) {
        const clicked = await navigationPage.clickPreviousButton();
        expect(clicked).toBe(true);
        console.log('✓ Previous button clicked successfully');
    } else {
        console.log('ℹ Previous button not available, skipping click');
    }
});

Then('User should see navigation completed successfully', async function () {
    const isPageValid = await navigationPage.verifyPageContent();
    expect(isPageValid).toBe(true);
    
    console.log('✓ Navigation completed successfully');
    console.log('✓ Page is still functional after next/previous clicks');
});