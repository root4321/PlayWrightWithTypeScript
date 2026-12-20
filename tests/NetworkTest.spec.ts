import { customtest } from '../utils/fixtures.js';


const fakePayloadOrder = {"data":[],"message":"No Orders"};

customtest("Network test demo", async ({ authenticatedPage }) => {
     // Browser send request -> API gives response -> {} -> Response renders on browser

    await authenticatedPage.route(
        "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {

            const response = await route.fetch();

            await route.fulfill({
                response,
                json: fakePayloadOrder
            });
        }
    );

    await authenticatedPage.locator("button[routerlink*='myorders']").click();

    await authenticatedPage.waitForResponse(
        "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*"
    );

    console.log(
        await authenticatedPage.locator(".mt-4").textContent()
    );

});