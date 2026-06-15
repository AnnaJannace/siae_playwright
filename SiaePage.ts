import { Page, Locator } from '@playwright/test';

export class SiaePage {
  readonly page: Page;
  readonly homeLink: Locator;
  readonly searchBox: Locator;
  readonly cookieAccept: Locator;
  readonly navigationMenu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.homeLink = page.locator('a[href="/"]');
    this.searchBox = page.locator('input[type="search"]');
    this.cookieAccept = page.locator('button:has-text("Accetta")');
    this.navigationMenu = page.locator('nav');
  }

  async goto() {
    await this.page.goto('https://www.siae.it');
  }

  async acceptCookies() {
    const cookieButton = this.page.locator('button:has-text("Accetta")');
    if (await cookieButton.isVisible()) {
      await cookieButton.click();
    }
  }

  async searchFor(query: string) {
    await this.searchBox.fill(query);
    await this.page.keyboard.press('Enter');
  }
}