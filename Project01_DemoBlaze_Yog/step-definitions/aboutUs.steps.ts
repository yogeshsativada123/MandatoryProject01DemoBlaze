import { When, Then } from '@cucumber/cucumber';
import { AboutUsPage } from '../pages/aboutusPage';

let aboutUsPage: AboutUsPage;

When('User clicks on about us button', async function () {
    await this.homePage.clickAboutUs();
});

When('User plays and closes the video', async function () {
    aboutUsPage = new AboutUsPage(this.page);
    await aboutUsPage.interactWithVideo();
});