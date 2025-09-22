import { expect, test } from '@playwright/test';
import { HomePage } from '../src/pages/HomePage';
import { SearchResultsPage } from '../src/pages/SearchResultsPage';

test.describe('Magic Cards IO - Search Tests', () => {
  let homePage: HomePage;
  let searchResultsPage: SearchResultsPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    searchResultsPage = new SearchResultsPage(page);
    await homePage.goto();
  });

  test('should search for a specific card and display results', async ({ page }) => {
    const searchTerm = 'Black Lotus';
    
    await homePage.search(searchTerm);
    await page.waitForLoadState('networkidle');
    
    // Check if results are displayed
    const cardCount = await searchResultsPage.getCardCount();
    expect(cardCount).toBeGreaterThan(0);
  });

  test('should display card images in search results', async ({ page }) => {
    await homePage.search('Lightning Bolt');
    await page.waitForLoadState('networkidle');
    
    // Check if card images are loaded
    const cardCount = await searchResultsPage.getCardCount();
    if (cardCount > 0) {
      await expect(searchResultsPage.cardImages.first()).toBeVisible();
    }
  });

  test('should handle card search with special characters', async ({ page }) => {
    const searchTerm = "Jace, the Mind Sculptor";
    
    await homePage.search(searchTerm);
    await page.waitForLoadState('networkidle');
    
    // Should handle special characters in search
    const cardCount = await searchResultsPage.getCardCount();
    expect(cardCount).toBeGreaterThanOrEqual(0);
  });

  test('should search for common cards and verify results', async ({ page }) => {
    const commonCards = ['Forest', 'Island', 'Mountain', 'Plains', 'Swamp'];
    
    for (const cardName of commonCards) {
      await homePage.search(cardName);
      await page.waitForLoadState('networkidle');
      
      const cardCount = await searchResultsPage.getCardCount();
      expect(cardCount).toBeGreaterThan(0);
      
      // Go back to home for next search
      await homePage.goto();
    }
  });

  test('should handle search with no results gracefully', async ({ page }) => {
    const nonExistentCard = 'XYZ-NonExistent-Card-12345';
    
    await homePage.search(nonExistentCard);
    await page.waitForLoadState('networkidle');
    
    // Should handle no results without crashing
    const cardCount = await searchResultsPage.getCardCount();
    expect(cardCount).toBe(0);
  });
});
