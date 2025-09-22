import { Locator, Page } from '@playwright/test';

export class SearchResultsPage {
  readonly page: Page;
  readonly cardResults: Locator;
  readonly cardImages: Locator;
  readonly cardTitles: Locator;
  readonly paginationNext: Locator;
  readonly paginationPrevious: Locator;
  readonly resultsCount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cardResults = page.locator('[data-testid="card-result"]');
    this.cardImages = page.locator('[data-testid="card-image"]');
    this.cardTitles = page.locator('[data-testid="card-title"]');
    this.paginationNext = page.locator('[data-testid="pagination-next"]');
    this.paginationPrevious = page.locator('[data-testid="pagination-previous"]');
    this.resultsCount = page.locator('[data-testid="results-count"]');
  }

  async getCardCount(): Promise<number> {
    await this.cardResults.first().waitFor({ timeout: 10000 });
    return await this.cardResults.count();
  }

  async clickCardByIndex(index: number) {
    await this.cardResults.nth(index).click();
  }

  async getCardTitleByIndex(index: number): Promise<string | null> {
    return await this.cardTitles.nth(index).textContent();
  }

  async goToNextPage() {
    await this.paginationNext.click();
  }

  async goToPreviousPage() {
    await this.paginationPrevious.click();
  }
}
