import { test, expect, request } from '@playwright/test';

let token = '';
let orderID = '';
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

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login', {
        data: loginPayload
    });
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    console.log(loginResponseJson);
    token = loginResponseJson.token;
    console.log(token);
    const orderResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order', {
        data: orderPayload,
        headers: {
            'Authorization': token,
            'Content-Type': 'application/json'
        }
    });

    expect(orderResponse.ok()).toBeTruthy();
    const orderResponseJson = await orderResponse.json();
    console.log(orderResponseJson);
    orderID = orderResponseJson.orders[0];

});

test.beforeEach(async()=>{
    console.log("Running before each test with token:", token);
})


test('UI Test via API', async ({ page }) => {
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token);
    await page.goto('https://rahulshettyacademy.com/client/');
    console.log(orderID);
    await page.locator('button[routerlink="/dashboard/myorders" ]').click();
    await page.locator('tbody tr').first().waitFor();
    const orderRow = await page.locator('tbody tr');
    console.log("Order Row Count:" + await orderRow.count());
    for (let i = 0; i < await orderRow.count(); ++i) {
        console.log("Checking order row:", await orderRow.nth(i).textContent());
        const rowOrderID = await orderRow.nth(i).locator('th').textContent();
        console.log(rowOrderID);
        if (orderID?.includes(rowOrderID ?? '')) {
            console.log('Order found:', rowOrderID);
            await orderRow.nth(i).locator('button:has-text("View")').click();
            break;
        }
    }
    await page.locator('div[class="col-text -main"]').waitFor();
    const orderIDmatch = await page.locator('div[class="col-text -main"]').textContent();
    expect(orderID?.includes(orderIDmatch ?? '')).toBeTruthy();
    console.log("OrderID match:", orderIDmatch);
});

test('UI1 Test via API', async ({ page }) => {
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token);
    await page.goto('https://rahulshettyacademy.com/client/');
    console.log(orderID);
    await page.locator('button[routerlink="/dashboard/myorders" ]').click();
    await page.locator('tbody tr').first().waitFor();
    const orderRow = await page.locator('tbody tr');
    console.log("Order Row Count:" + await orderRow.count());
    for (let i = 0; i < await orderRow.count(); ++i) {
        console.log("Checking order row:", await orderRow.nth(i).textContent());
        const rowOrderID = await orderRow.nth(i).locator('th').textContent();
        console.log(rowOrderID);
        if (orderID?.includes(rowOrderID ?? '')) {
            console.log('Order found:', rowOrderID);
            await orderRow.nth(i).locator('button:has-text("View")').click();
            break;
        }
    }
    await page.locator('div[class="col-text -main"]').waitFor();
    const orderIDmatch = await page.locator('div[class="col-text -main"]').textContent();
    expect(orderID?.includes(orderIDmatch ?? '')).toBeTruthy();
    console.log("OrderID match:", orderIDmatch);
});