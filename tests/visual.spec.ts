import { expect, test } from '@playwright/test';
import { TestUtils } from '../src/utils/TestUtils';

test.describe('Magic Cards IO - Visual Tests', () => {
  test('should maintain visual consistency of homepage', async ({ page }) => {
    await page.goto('/');
    await TestUtils.waitForNetworkIdle(page);
    
    // Take full page screenshot for visual comparison
    await expect(page).toHaveScreenshot('homepage-full.png', {
      fullPage: true,
      threshold: 0.2
    });
  });

  test('should maintain search results visual layout', async ({ page }) => {
    await page.goto('/');
    
    // Search for a consistent card
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    const searchButton = page.locator('button[type="submit"], button:has-text("Search")').first();
    
    if (await searchInput.isVisible()) {
      await searchInput.fill('Lightning Bolt');
      if (await searchButton.isVisible()) {
        await searchButton.click();
      } else {
        await searchInput.press('Enter');
      }
      
      await TestUtils.waitForNetworkIdle(page);
      
      // Screenshot search results for visual regression testing
      await expect(page).toHaveScreenshot('search-results.png', {
        threshold: 0.3
      });
    }
  });

  test('should display properly on different viewport sizes', async ({ page }) => {
    const viewports = [
      { width: 1920, height: 1080, name: 'desktop' },
      { width: 768, height: 1024, name: 'tablet' },
      { width: 375, height: 667, name: 'mobile' }
    ];

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/');
      await TestUtils.waitForNetworkIdle(page);
      
      // Take screenshot for each viewport
      await expect(page).toHaveScreenshot(`homepage-${viewport.name}.png`, {
        threshold: 0.2
      });
    }
  });
});
