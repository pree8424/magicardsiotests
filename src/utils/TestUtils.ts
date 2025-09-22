import { Page } from '@playwright/test';

export class TestUtils {
  /**
   * Wait for an element to be visible with a custom timeout
   */
  static async waitForElement(page: Page, selector: string, timeout: number = 10000) {
    await page.waitForSelector(selector, { state: 'visible', timeout });
  }

  /**
   * Take a screenshot with timestamp
   */
  static async takeScreenshot(page: Page, name: string) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    await page.screenshot({ 
      path: `screenshots/${name}-${timestamp}.png`,
      fullPage: true 
    });
  }

  /**
   * Generate random card search terms for testing
   */
  static getRandomCardNames(): string[] {
    return [
      'Lightning Bolt',
      'Black Lotus',
      'Ancestral Recall',
      'Time Walk',
      'Mox Pearl',
      'Forest',
      'Island',
      'Mountain',
      'Plains',
      'Swamp',
      'Sol Ring',
      'Counterspell',
      'Giant Growth',
      'Dark Ritual',
      'Healing Salve'
    ];
  }

  /**
   * Get a random card name for testing
   */
  static getRandomCardName(): string {
    const cards = this.getRandomCardNames();
    return cards[Math.floor(Math.random() * cards.length)];
  }

  /**
   * Wait for network to be idle
   */
  static async waitForNetworkIdle(page: Page, timeout: number = 30000) {
    await page.waitForLoadState('networkidle', { timeout });
  }

  /**
   * Scroll to element if it's not in viewport
   */
  static async scrollToElement(page: Page, selector: string) {
    await page.locator(selector).scrollIntoViewIfNeeded();
  }

  /**
   * Generate test data for card searches
   */
  static generateCardSearchTestData() {
    return [
      { name: 'Lightning Bolt', expectedResults: true },
      { name: 'Black Lotus', expectedResults: true },
      { name: 'NonExistentCard12345', expectedResults: false },
      { name: '', expectedResults: false },
      { name: 'Forest', expectedResults: true },
      { name: 'Jace, the Mind Sculptor', expectedResults: true }
    ];
  }
}
