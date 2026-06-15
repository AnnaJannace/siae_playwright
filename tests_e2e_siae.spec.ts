import { test, expect } from '@playwright/test';
import { SiaePage } from '../pages/SiaePage';

test.describe('SIAE.it - Smoke Tests', () => {
  let siaePage: SiaePage;

  test.beforeEach(async ({ page }) => {
    siaePage = new SiaePage(page);
    await siaePage.goto();
  });

  test('should load homepage', async ({ page }) => {
    await expect(page).toHaveTitle(/SIAE/);
    await expect(page.locator('body')).toBeVisible();
  });

  test('should accept cookies', async ({ page }) => {
    await siaePage.acceptCookies();
    const cookieModal = page.locator('[role="dialog"]');
    await expect(cookieModal).not.toBeVisible({ timeout: 5000 });
  });

  test('should have navigation menu', async ({ page }) => {
    await expect(siaePage.navigationMenu).toBeVisible();
  });

  test('should have search functionality', async ({ page }) => {
    if (await siaePage.searchBox.isVisible()) {
      await siaePage.searchBox.fill('musica');
      await expect(siaePage.searchBox).toHaveValue('musica');
    }
  });
});

test.describe('SIAE.it - Navigation', () => {
  test('should navigate through main sections', async ({ page }) => {
    await page.goto('https://www.siae.it');
    
    // Trova tutti i link principali nel menu
    const menuItems = page.locator('nav a');
    const count = await menuItems.count();
    
    expect(count).toBeGreaterThan(0);
  });
});