import { Before, After, BeforeAll, AfterAll } from '@cucumber/cucumber';
import { chromium, firefox, webkit, Browser, BrowserContext, Page } from '@playwright/test';
import { ConfigReader } from '../utils/config-reader';

let browser: Browser;
let context: BrowserContext;
let page: Page;
const configReader = new ConfigReader();

BeforeAll(async function () {
  const browserType = process.env.BROWSER || 'chromium';
  switch (browserType) {
    case 'firefox':
      browser = await firefox.launch({
        headless: configReader.isHeadless(),
        slowMo: configReader.getSlowMo()
      });
      break;
    case 'webkit':
      browser = await webkit.launch({
        headless: configReader.isHeadless(),
        slowMo: configReader.getSlowMo()
      });
      break;
    default:
      browser = await chromium.launch({
        headless: configReader.isHeadless(),
        slowMo: configReader.getSlowMo()
      });
  }
});

Before(async function () {
  context = await browser.newContext({
    viewport: configReader.getViewport()
  });
  page = await context.newPage();
  this.page = page;
  this.browser = browser;
  this.context = context;
});

After(async function ({ result }) {
  if (result?.status === 'FAILED') {
    const screenshot = await this.page.screenshot();
    await this.attach(screenshot, 'image/png');
  }
  await this.context?.close();
});

AfterAll(async function () {
  await browser?.close();
});