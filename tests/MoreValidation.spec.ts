import { test, expect } from '@playwright/test';

test('More validation test', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.goto('https://google.com');
    await page.goBack();
    await page.goForward();
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    page.on('dialog', dialog => dialog.accept());
    await page.locator('#confirmbtn').click();
    await page.locator('#mousehover').hover();
    await page.locator('text=Top').click();
    await page.locator('#mousehover').hover();
    await page.locator('text=Reload').click();
});

test.only('More validation test-2', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    const framepage = page.frameLocator('#courses-iframe');
    console.log(await framepage.locator('li a[href="lifetime-access"]:visible').textContent());
    await framepage.locator('li a[href="lifetime-access"]:visible' ).click();
});