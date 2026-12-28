import { Locator, Page } from '@playwright/test';

class OrdersReviewPage {
  private readonly page: Page;
  private readonly cardNumber: Locator;
  private readonly expiryFields: Locator;
  private readonly cardName: Locator;
  private readonly coupon: Locator;
  private readonly couponMessage: Locator;
  private readonly country: Locator;
  private readonly countryOptions: Locator;
  private readonly confirmation: Locator;
  private readonly orderId: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cardNumber = page.locator('[class="input txt text-validated"]').nth(0);
    this.expiryFields = page.locator('[class="input ddl"]');
    this.cardName = page.locator('[class="input txt"]').nth(0);
    this.coupon = page.locator('[name="coupon"]');
    this.couponMessage = page.locator('p:has-text("* Coupon Applied")');
    this.country = page.locator('input[placeholder="Select Country"]');
    this.countryOptions = page.locator('[class="ta-results list-group ng-star-inserted"]');
    this.confirmation = page.locator('h1:has-text("Thankyou for the order.")');
    this.orderId = page.locator('label[class="ng-star-inserted"]');
  }

  async enterPaymentDetails(cardNumber: string, expiryMonth: string, expiryYear: string, cardName: string) {
    await this.cardNumber.fill('');
    await this.cardNumber.fill(cardNumber);
    await this.expiryFields.nth(0).selectOption(expiryMonth);
    await this.expiryFields.nth(1).selectOption(expiryYear);
    await this.cardName.fill(cardName);
  }

  async applyCoupon(coupon: string) {
    await this.coupon.fill(coupon);
    await this.page.locator('button:has-text("Apply Coupon")').click();
    await this.couponMessage.waitFor();
    return this.couponMessage.textContent();
  }

  async selectCountry(search: string, countryName: string) {
    await this.country.pressSequentially(search, { delay: 100 });
    await this.countryOptions.waitFor();
    await this.countryOptions.getByRole('button')
      .filter({ has: this.page.getByText(countryName, { exact: true }) })
      .click();
  }

  async placeOrder() {
    await this.page.locator('a:has-text("Place Order")').click();
    await this.page.waitForLoadState('networkidle');
  }

  async isOrderConfirmed() {
    await this.confirmation.waitFor();
    return this.confirmation.isVisible();
  }

  async getOrderId() {
    const orderId = await this.orderId.textContent();
    if (!orderId?.trim()) {
      throw new Error('Order confirmation did not contain an order ID');
    }
    return orderId;
  }

  async goToOrders() {
    await this.page.locator('button[routerlink="/dashboard/myorders" ]').click();
  }
}

export default OrdersReviewPage;
