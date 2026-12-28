import { Locator, Page } from '@playwright/test';

export class CartPage {
  private readonly cartItems: Locator;
  private readonly checkoutButton: Locator;
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('div li');
    this.checkoutButton = page.locator('button:has-text("Checkout")');
  }

  async isProductVisible(productName: string) {
    await this.cartItems.first().waitFor();
    return this.page.locator('h3').filter({ hasText: productName }).isVisible();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}

// export default CartPage;
