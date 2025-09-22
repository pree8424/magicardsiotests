import { expect, test } from '@playwright/test';

test.describe('Magic Cards IO - API Tests', () => {
  const baseURL = 'https://api.magicthegathering.io/v1';

  test('should fetch cards from API', async ({ request }) => {
    const response = await request.get(`${baseURL}/cards`);
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data.cards).toBeDefined();
    expect(Array.isArray(data.cards)).toBeTruthy();
  });

  test('should search for specific card via API', async ({ request }) => {
    const cardName = 'Lightning Bolt';
    const response = await request.get(`${baseURL}/cards?name="${cardName}"`);
    
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data.cards).toBeDefined();
    expect(data.cards.length).toBeGreaterThan(0);
    
    // Verify the card name matches
    const firstCard = data.cards[0];
    expect(firstCard.name).toContain('Lightning Bolt');
  });

  test('should fetch cards by set', async ({ request }) => {
    const setCode = 'LEA'; // Limited Edition Alpha
    const response = await request.get(`${baseURL}/cards?set=${setCode}`);
    
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    expect(data.cards).toBeDefined();
    expect(data.cards.length).toBeGreaterThan(0);
    
    // Verify all cards are from the specified set
    data.cards.forEach((card: any) => {
      expect(card.set).toBe(setCode);
    });
  });

  test('should handle API rate limiting gracefully', async ({ request }) => {
    // Make multiple rapid requests to test rate limiting
    const promises = [];
    for (let i = 0; i < 5; i++) {
      promises.push(request.get(`${baseURL}/cards?page=${i + 1}`));
    }
    
    const responses = await Promise.all(promises);
    
    // Check that requests either succeed or return appropriate rate limit status
    responses.forEach(response => {
      expect([200, 429, 503]).toContain(response.status());
    });
  });

  test('should return proper card structure', async ({ request }) => {
    const response = await request.get(`${baseURL}/cards?pageSize=1`);
    expect(response.ok()).toBeTruthy();
    
    const data = await response.json();
    const card = data.cards[0];
    
    // Verify card has expected properties
    expect(card).toHaveProperty('name');
    expect(card).toHaveProperty('manaCost');
    expect(card).toHaveProperty('type');
    expect(card).toHaveProperty('rarity');
  });
});
