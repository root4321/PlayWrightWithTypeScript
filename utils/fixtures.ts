import { request } from "@playwright/test";
import type { Page } from "@playwright/test";

import base from '@playwright/test';

const loginPayload = {
    userEmail: 'vinittyagi09@hotmail.com',
    userPassword: 'passpasswordword'
}
const orderPayload = {
    orders: [
        {
            country: "Cuba",
            productOrderedId: "6960eac0c941646b7a8b3e68"
        }
    ]
}

export const customtest = base.extend<{
    authenticatedPage: Page;
    createOrder: { token: string; orderID: string };
    testDataForOrder: {
        productName: string;
        userEmail: string;
        userPassword: string;
    };
}>(
    {

        authenticatedPage: async ({ browser }, use) => {

            const context = await browser.newContext();
            const page = await context.newPage();
            await page.goto('https://rahulshettyacademy.com/client');
            const username = page.locator('#userEmail');
            const password = page.locator('#userPassword');
            const loginbtn = page.locator('[value="Login"]');
            await username.fill('vinittyagi09@hotmail.com');
            await password.fill('passpasswordword');
            await loginbtn.click();
            await page.waitForLoadState('networkidle');
            await use(page);
            await context.close();

        },

        createOrder: async ({ }, use) => {

            const apiContext = await request.newContext();
            const loginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login', {
                data: loginPayload
            });
            const loginResponseJson = await loginResponse.json();
            console.log(loginResponseJson);
            const token = loginResponseJson.token;
            console.log(token);
            const orderResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order', {
                data: orderPayload,
                headers: {
                    'Authorization': token,
                    'Content-Type': 'application/json'
                }
            });
            const orderResponseJson = await orderResponse.json();
            console.log(orderResponseJson);
            const orderID = orderResponseJson.orders[0];
            await use({ token, orderID });
            await apiContext.dispose();

        },

        testDataForOrder: {

            productName: 'ADIDAS ORIGINAL',
            userEmail: 'vinittyagi09@hotmail.com',
            userPassword: 'passpasswordword'


        }

    }
);