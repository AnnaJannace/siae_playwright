import { test, expect } from '@playwright/test';

test('GDPR - Cookie Banner', async ({ page }) => {
  await page.goto('https://www.siae.it');
  
  // Verifica che il banner cookie sia presente
  const cookieBanner = page.locator('[data-testid="cookie-banner"], .cookie-banner, [role="dialog"]');
  await expect(cookieBanner).toBeVisible();
  
  // Accetta cookie
  await page.locator('button:has-text("Accetta")').click();
  await page.waitForTimeout(500);
  
  // Verifica che il banner sia chiuso
  await expect(cookieBanner).not.toBeVisible();
});