import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Register' }).click();
  await expect(page.locator('body')).toContainText('Your Personal Details');
  await expect(page.locator('body')).toContainText('Your Password Password: * Confirm password: *');
});