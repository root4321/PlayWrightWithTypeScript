import { test, expect } from '@playwright/test';
import POManager from '../pageobjects/POManager';




test('Page context playwright Test', async ({ page }) => {
  // playwright code
  const username = 'vinittyagi09@hotmail.com'
  const password = 'passpasswordword'
  const productName = 'ZARA COAT 3'
  
  const poManager = new POManager(page);
  const loginPage = poManager.getLoginPage();
  await loginPage.launchURL();
  await loginPage.login(username,password);
  const dashboardPage = poManager.getDashboardPage();
  await dashboardPage.searchAndAddToCart(productName);
  await dashboardPage.goToCart();

  await page.locator('div li').first().waitFor();
  const bool = await page.locator('h3:has-text("ZARA COAT 3")').isVisible();
  expect(bool).toBeTruthy();
  console.log(bool);
  await page.locator('button:has-text("Checkout")').click();
  await page.locator('[class="input txt text-validated"]').nth(0).fill('');
  await page.locator('[class="input txt text-validated"]').nth(0).fill('1234 4567 8901 2345');
  await page.locator('[class="input ddl"]').nth(0).selectOption('12');
  await page.locator('[class="input ddl"]').nth(1).selectOption('16');
  await page.locator('[class="input txt"]').nth(0).fill('Rahul');
  await page.locator('[name="coupon"]').fill('rahulshettyacademy');
  await page.locator('button:has-text("Apply Coupon")').click();
  await page.locator('p:has-text("* Coupon Applied")').waitFor();
  const coupanText = await page.locator('p:has-text("* Coupon Applied")').textContent();
  console.log(coupanText);
  expect(coupanText).toEqual('* Coupon Applied');
  await page.locator('input[placeholder="Select Country"]').pressSequentially('ind', { delay: 100 });

  const dropDown = await page.locator('[class="ta-results list-group ng-star-inserted"]');
  await dropDown.waitFor();
  const countryOption = await dropDown.locator('button');

  for (let i = 0; i < await countryOption.count(); i++) {
    const countryText = await countryOption.nth(i).textContent();
    if (countryText?.trim() === 'India') {
      console.log(await countryOption.nth(i).textContent());
      await countryOption.nth(i).click();
      break;
    }
  }
  await page.locator('a:has-text("Place Order")').click();
  await page.waitForLoadState('networkidle');
  await page.locator('h1:has-text("Thankyou for the order.")').waitFor();
  const orderConfirmation = await page.locator('h1:has-text("Thankyou for the order.")').isVisible();
  await expect(orderConfirmation).toBeTruthy();

  const orderID = await page.locator('label[class="ng-star-inserted"]').textContent();
  console.log(orderID);
  await page.locator('button[routerlink="/dashboard/myorders" ]').click();
  await page.locator('tbody tr').first().waitFor(); 
  const orderRow = await page.locator('tbody tr');
  console.log("Order Row Count:"+await orderRow.count());
  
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