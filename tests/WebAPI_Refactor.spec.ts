import { test, expect, request } from '@playwright/test';
import { customtest } from '../utils/fixtures';

customtest('UI Test via API', async ({ page,createOrder }) => {
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, createOrder.token);
    await page.goto('https://rahulshettyacademy.com/client/');
    console.log(createOrder.orderID);
    await page.locator('button[routerlink="/dashboard/myorders" ]').click();
    await page.locator('tbody tr').first().waitFor();
    const orderRow = await page.locator('tbody tr');
    await page.locator('tbody tr').filter({hasText: createOrder.orderID})
    .getByRole('button', { name: 'View' }).click();
    const orderIdDetails = await page.locator('div[class="col-text -main"]').textContent();
    expect(createOrder.orderID?.includes(orderIdDetails ?? '')).toBeTruthy();
    console.log("OrderID match:", orderIdDetails);
});