import { test, expect } from '@playwright/test';

test('@WebTest Playwright Tests using different locators', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Employed').check();
    await page.getByLabel('Gender').selectOption('Female');
    await page.getByPlaceholder('Password').fill('pwd');
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.getByText('Success! The Form has been submitted successfully!.').isVisible();
    //There is a default timeout for expect assertions, but we can override it with a custom timeout.
    await expect(page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible({ timeout: 8000 });
    await page.getByRole('link', { name: 'Shop' }).click();
    await page.locator('app-card').filter({ hasText: 'Nokia Edge' }).getByRole('button').click();

});

test('@WebTest Playwright Test level wait', async ({ page }) => {

    test.setTimeout(30000); // 30 seconds for the entire test
    const slowexpect = expect.configure({ timeout: 9000 });
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Employed').check();
    await page.getByLabel('Gender').selectOption('Female');
    await page.getByPlaceholder('Password').fill('pwd');
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.getByText('Success! The Form has been submitted successfully!.').isVisible();
    await expect(page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible({ timeout: 8000 });
    //await slowexpect(page.locator(".my-4").first()).toHaveText("Shop");
    await slowexpect(page.getByRole('link', { name: 'Shop' })).toHaveText('Shop');
    await page.getByRole('link', { name: 'Shop' }).click({ timeout: 20000 });
    await page.locator('app-card').filter({ hasText: 'Nokia Edge' }).getByRole('button').click();

});

