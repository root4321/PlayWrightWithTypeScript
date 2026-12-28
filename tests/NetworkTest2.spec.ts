import { expect, test } from "@playwright/test";



test('QW Security test request intercept', async ({ page }) => {
    // Browser send request -> {} -> API gives response -> Response renders on browser
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("vinittyagi09@hotmail.com");
    await page.locator("#userPassword").fill("passpasswordword");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    await page.locator("button[routerlink*='myorders']").click();


    await page.route(
        "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({
            url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b27ab65e8731b3270e7536b"
        })
    );

    await page.locator("button:has-text('View')").first().click();
    await expect(
        page.getByText("You are not authorize to view this order")
    ).toBeVisible();
    const errorMessage= await page.getByText("You are not authorize to view this order").textContent();
    console.log(errorMessage);

});