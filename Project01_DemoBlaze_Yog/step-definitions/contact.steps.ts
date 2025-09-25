import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ContactPage } from '../pages/contactPage';

let contactPage: ContactPage;

When('User clicks on contact button', async function () {
    await this.homePage.clickContact();
});

When('User fills contact form with valid data', async function () {
    const contactData = this.testDataReader.getContactData();
    contactPage = new ContactPage(this.page);
    
    await contactPage.openContactModal();
    await contactPage.fillContactForm(
        contactData.contactEmail,
        contactData.contactName,
        contactData.message
    );
});

Then('User clicks on send message button', async function () {
    // Set up alert handler before sending message
    await contactPage.sendMessage();
     contactPage.acceptAlert();
});