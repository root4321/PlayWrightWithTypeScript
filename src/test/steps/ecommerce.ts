import { Given, When, Then } from '@cucumber/cucumber';
import { chromium, expect } from '@playwright/test';
import POManager from '../../../pageobjects/POManager';

Given('a login to Ecommerce application with {string} and {string}',{timeout: 60 * 1000} , async function (username, password) {
    // Write code here that turns the phrase above into concrete actions
    
    const loginPage = this.poManager.getLoginPage();
    await loginPage.launchURL();
    await loginPage.login(username, password);

});

When('Add {string} to Cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.searchAndAddToCart(productName);
    await this.dashboardPage.goToCart();
});

Then('Verify {string} is displayed in the Cart', async function (productName) {
    this.cartPage = this.poManager.getCartPage();
    expect(await this.cartPage.isProductVisible(productName)).toBeTruthy();
    await this.cartPage.checkout();
});

When('Enter valid details and Place the Order',{ timeout: 60_000 }, async function () {
    // Write code here that turns the phrase above into concrete actions
    const ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.enterPaymentDetails('1234 4567 8901 2345', '12', '16', 'Rahul');
    expect(await ordersReviewPage.applyCoupon('rahulshettyacademy')).toEqual('* Coupon Applied');
    await ordersReviewPage.selectCountry('ind', 'India');
    await ordersReviewPage.placeOrder();
    expect(await ordersReviewPage.isOrderConfirmed()).toBeTruthy();
    this.orderId = await ordersReviewPage.getOrderId();
    await ordersReviewPage.goToOrders();
});

Then('Verify order in present in the OrderHistory', async function () {
    // Write code here that turns the phrase above into concrete actions
    const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
    await ordersHistoryPage.viewOrder(this.orderId);
    const orderDetailsId = await ordersHistoryPage.getOrderDetailsId();
    expect(this.orderId.includes(orderDetailsId)).toBeTruthy();
});