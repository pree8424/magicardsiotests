import { Locator, Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly logo: Locator;
  readonly navigationMenu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('[data-testid="search-input"]').first();
    this.searchButton = page.locator('[data-testid="search-button"]').first();
    this.logo = page.locator('.logo').first();
    this.navigationMenu = page.locator('nav').first();
  }

  async goto() {
    await this.page.goto('/');
  }

  async search(cardName: string) {
    await this.searchInput.fill(cardName);
    await this.searchButton.click();
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }
}
