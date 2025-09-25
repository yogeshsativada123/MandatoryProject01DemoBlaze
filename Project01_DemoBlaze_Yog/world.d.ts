import { Page, Browser, BrowserContext } from '@playwright/test';
import { HomePage } from './pages/homePage';
import { LoginPage } from './pages/loginPage';
import { NavigationPage } from './pages/navigationPage';
import { TestDataReader } from './utils/test-data-reader';

declare module '@cucumber/cucumber' {
  interface World {
    page: Page;
    browser: Browser;
    context: BrowserContext;
    homePage: HomePage;
    loginPage: LoginPage;
    navigationPage: NavigationPage;
    testDataReader: TestDataReader;
  }
}