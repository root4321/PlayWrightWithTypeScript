import { test, expect } from '@playwright/test';
import POManager from '../pageobjects/POManager';
import testData from '../utils/testdata/ClientAppPO.json';
import { customtest } from '../utils/testdata/test-base';

for (const data of testData) {
  test(`@WebTest Page context playwright Test - ${data.productName}`, async ({ page }) => {
    const username = data.username;
    const password = data.password;
    const productName = data.productName;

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
};

customtest('Client App login', async ({ page, testDataForOrder }) => {
  const poManager = new POManager(page);
  const loginPage = poManager.getLoginPage();
  await loginPage.launchURL();
  await loginPage.login(
    testDataForOrder.username,
    testDataForOrder.password
  );
  const dashboardPage = poManager.getDashboardPage();
  await dashboardPage.searchAndAddToCart(testDataForOrder.productName);
  await dashboardPage.goToCart();
});