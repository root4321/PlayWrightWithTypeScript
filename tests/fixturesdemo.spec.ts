import { test, expect, request } from '@playwright/test';
import { customtest } from '../utils/fixtures.js';



customtest("Fixtures demo",async({authenticatedPage,createOrder,testDataForOrder})=>{


    await authenticatedPage.goto('https://rahulshettyacademy.com/client');
     await authenticatedPage.locator('button[routerlink="/dashboard/myorders" ]').click();
    await authenticatedPage.locator('tbody tr').first().waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderID)).toBeVisible();


    console.log(testDataForOrder.productName);


    

})