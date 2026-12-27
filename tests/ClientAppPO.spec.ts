import { test, expect } from '@playwright/test';
import POManager from '../pageobjects/POManager';

test('Page context playwright Test', async ({ page }) => {
  const username = 'vinittyagi09@hotmail.com';
  const password = 'passpasswordword';
  const productName = 'ZARA COAT 3';

  const poManager = new POManager(page);
  const loginPage = poManager.getLoginPage();
  await loginPage.launchURL();
  await loginPage.login(username, password);

  const dashboardPage = poManager.getDashboardPage();
  await dashboardPage.searchAndAddToCart(productName);
  await dashboardPage.goToCart();

  const cartPage = poManager.getCartPage();
  expect(await cartPage.isProductVisible(productName)).toBeTruthy();
  await cartPage.checkout();

  const ordersReviewPage = poManager.getOrdersReviewPage();
  await ordersReviewPage.enterPaymentDetails('1234 4567 8901 2345', '12', '16', 'Rahul');
  expect(await ordersReviewPage.applyCoupon('rahulshettyacademy')).toEqual('* Coupon Applied');
  await ordersReviewPage.selectCountry('ind', 'India');
  await ordersReviewPage.placeOrder();
  expect(await ordersReviewPage.isOrderConfirmed()).toBeTruthy();

  const orderId = await ordersReviewPage.getOrderId();
  await ordersReviewPage.goToOrders();

  const ordersHistoryPage = poManager.getOrdersHistoryPage();
  await ordersHistoryPage.viewOrder(orderId);
  const orderDetailsId = await ordersHistoryPage.getOrderDetailsId();
  expect(orderId.includes(orderDetailsId)).toBeTruthy();
});
