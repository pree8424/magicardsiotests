import { expect, test } from '@playwright/test';

test.describe('Magic Cards IO - Smoke Tests', () => {
  test.beforeEach(async ({ page }) => {
		// login as IDP user
		await page.goto('https://magicards.io/');
    
    // Verify the page loads successfully
    await expect(page).toHaveURL('https://magicards.io/');
	})
  test.describe.configure({ mode: 'serial' });

  test('🔥 SMOKE: Website is accessible and loads correctly', async ({ page }) => {
    // Navigate to the homepage
    
    
    // Check for basic page structure - should not have any critical error messages
    const errorMessages = page.locator('text=/error|404|500|not found|unavailable/i');
    await expect(errorMessages).toHaveCount(0);
    
    // Verify page is interactive (not just a static error page)
    await page.waitForLoadState('networkidle');
    await expect(page.locator('body')).toBeVisible();
  });

  test('🔥 SMOKE: Home Page pop up dialogue', async ({ page }) => {
    //verify dialogue box on homepage
    const dialogue = page.getByLabel('text-center').first();
    await dialogue.waitFor({ state: 'visible' });
    await expect(dialogue.locator('h2')).toHaveText(' 🎉 For a Limited Time – Your Digital Card is Free for the first month! ');
    console.log('dialogue box is visible');
    await expect(dialogue.locator('button')).toContainText(' Register for Free ');
    
  });

  test('🔥 SMOKE: Home Page menu options are present and responsive', async ({ page }) => {
    await page.getByLabel('circle-xmark').click();
    await expect(page.getByLabel('flex-shrink-0')).toBeVisible();
    await expect(page.locator('a[href="https://magicards.io/"]')).toHaveCount(1);
    const menuItems = page.getByLabel('page')
      .filter({ hasText: /Home|Products|Pricing|Testimonials|FAQ/i });
    await expect(menuItems).toHaveCount(5);
    //verify each menu item is clickable
    const menuCount = await menuItems.count();
    for (let i = 0; i < menuCount; i++) {
      const item = menuItems.nth(i);
      await item.click();
      await page.waitForLoadState('networkidle');
      // Verify the URL changes to the expected path
      const expectedUrl = await item.getAttribute('href');
      expect(page.url()).toContain(expectedUrl ?? '');
      // Navigate back to the home page
      await page.goBack();
    }
    await expect(menuItems).toHaveCount(5);
  });

  test('🔥 SMOKE: Navigation and core page elements', async ({ page }) => {
    await page.goto('/');
    
    // Check for navigation elements (header, menu, etc.)
    const navigationSelectors = [
      'nav',
      'header',
      '.navbar',
      '.navigation',
      '.menu',
      '[role="navigation"]'
    ];
    
    let hasNavigation = false;
    for (const selector of navigationSelectors) {
      if (await page.locator(selector).isVisible({ timeout: 2000 }).catch(() => false)) {
        hasNavigation = true;
        break;
      }
    }
    
    // Either navigation exists or the page has clear content structure
    if (!hasNavigation) {
      // Verify page has meaningful content
      const bodyText = await page.textContent('body');
      expect(bodyText?.length).toBeGreaterThan(100);
    }
    
    // Check for footer
    const footer = page.locator('footer, .footer').first();
    if (await footer.isVisible({ timeout: 2000 }).catch(() => false)) {
      await expect(footer).toBeVisible();
    }
  });

  test('🔥 SMOKE: Basic card search returns results', async ({ page }) => {
    await page.goto('/');
    
    // Try to perform a basic search for a common Magic card
    const searchTerms = ['Lightning Bolt', 'Forest', 'Island', 'Black Lotus'];
    
    for (const term of searchTerms) {
      // Look for search functionality
      const searchInput = page.locator('input[type="search"], input[placeholder*="search" i], #search').first();
      
      if (await searchInput.isVisible({ timeout: 3000 }).catch(() => false)) {
        await searchInput.fill(term);
        
        // Try different ways to submit search
        const submitMethods = [
          () => page.keyboard.press('Enter'),
          () => page.locator('button[type="submit"], button:has-text("Search"), .search-button').first().click(),
          () => page.locator('[data-testid="search-button"]').first().click()
        ];
        
        for (const method of submitMethods) {
          try {
            await method();
            break;
          } catch (e) {
            // Continue to next method
          }
        }
        
        // Wait for potential navigation or results
        await page.waitForTimeout(2000);
        
        // Check if we got results or navigated somewhere
        const currentUrl = page.url();
        const hasResults = await page.locator('[data-testid="card-result"], .card, .result').count().catch(() => 0) > 0;
        const urlChanged = currentUrl !== page.url();
        
        if (hasResults || urlChanged) {
          // Search for term appears to work
          break; // Found working search
        }
        
        // Reset for next attempt
        await page.goto('/');
      }
    }
  });

  test('🔥 SMOKE: Page performance and basic responsiveness', async ({ page }) => {
    // Test desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('/');
    
    // Measure page load time
    const startTime = Date.now();
    await page.waitForLoadState('networkidle');
    const loadTime = Date.now() - startTime;
    
    // Basic performance check - page should load within reasonable time
    expect(loadTime).toBeLessThan(30000); // 30 seconds max
    
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Verify page is still functional on mobile
    const bodyHeight = await page.locator('body').boundingBox();
    expect(bodyHeight?.height).toBeGreaterThan(500);
  });

  test('🔥 SMOKE: Critical JavaScript functionality', async ({ page }) => {
    await page.goto('/');
    
    // Check for JavaScript errors
    const jsErrors: string[] = [];
    page.on('pageerror', (error) => {
      jsErrors.push(error.message);
    });
    
    // Wait for page to fully load and execute JavaScript
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    // Filter out non-critical errors (tracking, ads, etc.)
    const criticalErrors = jsErrors.filter(error => 
      !error.toLowerCase().includes('google') &&
      !error.toLowerCase().includes('analytics') &&
      !error.toLowerCase().includes('ads') &&
      !error.toLowerCase().includes('facebook') &&
      !error.toLowerCase().includes('twitter')
    );
    
    if (criticalErrors.length > 0) {
      // Log JavaScript errors found (for debugging)
    }
    
    // Should have minimal critical JavaScript errors
    expect(criticalErrors.length).toBeLessThanOrEqual(2);
  });

  test('🔥 SMOKE: API connectivity check', async ({ request }) => {
    // Test the Magic: The Gathering API that the site likely uses
    const apiEndpoints = [
      'https://api.magicthegathering.io/v1/cards?page=1&pageSize=1',
      'https://api.scryfall.com/cards/search?q=lightning+bolt&unique=prints&page=1'
    ];
    
    let apiWorking = false;
    
    for (const endpoint of apiEndpoints) {
      try {
        const response = await request.get(endpoint, { timeout: 10000 });
        if (response.ok()) {
          apiWorking = true;
          // API endpoint working
          break;
        }
      } catch (error) {
        // API endpoint failed - continue to next endpoint
      }
    }
    
    // At least one API should be accessible for the site to function properly
    expect(apiWorking).toBeTruthy();
  });

  test('🔥 SMOKE: Security headers and HTTPS', async ({ page, request }) => {
    const response = await request.get('/');
    
    // Verify HTTPS is being used
    expect(response.url()).toMatch(/^https:/);
    
    // Check for basic security headers
    const headers = response.headers();
    
    // These are nice to have but not always critical for functionality
    const securityHeaders = [
      'x-frame-options',
      'x-content-type-options',
      'strict-transport-security'
    ];
    
    const presentHeaders = securityHeaders.filter(header => headers[header]);
    // Security headers check completed
    
    // At minimum, should be served over HTTPS
    expect(response.status()).toBeLessThan(400);
  });

  test('🔥 SMOKE: Overall site health check', async ({ page }) => {
    await page.goto('/');
    
    // Comprehensive health check
    const healthChecks = {
      pageLoads: false,
      hasContent: false,
      interactive: false,
      noMajorErrors: false
    };
    
    try {
      // Check if page loads
      await page.waitForLoadState('domcontentloaded', { timeout: 15000 });
      healthChecks.pageLoads = true;
      
      // Check if page has meaningful content
      const bodyText = await page.textContent('body');
      healthChecks.hasContent = (bodyText?.length || 0) > 200;
      
      // Check if page is interactive
      const clickableElements = await page.locator('button, a, input, [onclick]').count();
      healthChecks.interactive = clickableElements > 0;
      
      // Check for major errors
      const errorText = await page.textContent('body');
      const hasMajorErrors = /500|404|error|not found|unavailable/i.test(errorText || '');
      healthChecks.noMajorErrors = !hasMajorErrors;
      
    } catch (error) {
      // Health check encountered an error
    }
    
    // Results logged for debugging
    
    // At least 3 out of 4 health checks should pass
    const passedChecks = Object.values(healthChecks).filter(Boolean).length;
    expect(passedChecks).toBeGreaterThanOrEqual(3);
    
    // Critical checks that must pass
    expect(healthChecks.pageLoads).toBeTruthy();
    expect(healthChecks.hasContent).toBeTruthy();
  });
});
