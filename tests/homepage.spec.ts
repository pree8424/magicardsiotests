import { expect, test } from '@playwright/test';
import { HomePage } from '../src/pages/HomePage';

test.describe('Magic Cards IO - Homepage Tests', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  test('should load the homepage successfully', async ({ page }) => {
    await expect(page).toHaveTitle(/Magic Cards/i);
    await homePage.waitForPageLoad();
  });

  test('should display the main navigation elements', async ({ page }) => {
    // Check if key elements are visible
    await expect(homePage.logo).toBeVisible();
    await expect(homePage.navigationMenu).toBeVisible();
  });

  test('should have a search functionality', async ({ page }) => {
    // Test search input visibility and functionality
    await expect(homePage.searchInput).toBeVisible();
    await expect(homePage.searchButton).toBeVisible();
    
    // Test search functionality
    await homePage.search('Lightning Bolt');
    
    // Wait for navigation or results
    await page.waitForLoadState('networkidle');
  });

  test('should handle empty search gracefully', async ({ page }) => {
    await homePage.search('');
    
    // Should handle empty search without errors
    await page.waitForLoadState('networkidle');
  });

  test('should be responsive on mobile devices', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    await homePage.goto();
    await homePage.waitForPageLoad();
    
    // Check if elements are still accessible on mobile
    await expect(homePage.searchInput).toBeVisible();
  });
});
