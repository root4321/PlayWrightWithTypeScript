import { test, expect } from '@playwright/test';


// test.describe.configure({ mode: 'parallel' });
test('@WebTest More validation test', async ({ page }) => {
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

test('More validation test-2', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    const framepage = page.frameLocator('#courses-iframe');
    console.log(await framepage.locator('li a[href="lifetime-access"]:visible').textContent());
    await framepage.locator('li a[href="lifetime-access"]:visible').click();
});

test('Screen shot and Visual Validation Test', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();

    await page.locator("#displayed-text").screenshot({
        path: "Screenshots/partialScreenshot.png",
    });
    await page.locator("#hide-textbox").click();
    await page.screenshot({ path: "Screenshots/screenshot.png" });
    await expect(page.locator("#displayed-text")).toBeHidden();
});

test('Visual testing', async ({ page }) => {
    await page.goto("https://www.google.com/");
    expect(await page.screenshot()).toMatchSnapshot("landing.png");
});