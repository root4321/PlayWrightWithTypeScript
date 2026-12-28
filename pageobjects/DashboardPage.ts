import { Locator, Page } from '@playwright/test';

class DashboardPage {
  private readonly cardTitle: Locator;
  private readonly products: Locator;
  private readonly cart: Locator;

  constructor(page: Page) {
    this.cardTitle = page.locator('.card-body b');
    this.products = page.locator('.card-body');
    this.cart = page.locator('[routerlink*="cart"]');
  }

  async searchAndAddToCart(productName: string) {
    await this.cardTitle.first().waitFor();
    const allTitles = await this.cardTitle.allTextContents();
    console.log(allTitles);
    console.log(allTitles.forEach((title) => console.log(title)));
    const count = allTitles.length;
    for (let i = 0; i < count; i++) {
      if (await this.products.nth(i).locator('b').textContent() === productName) {
        await this.products.nth(i).locator('text=Add To Cart').click();
        break;
      }
    }
  }

  async goToCart() {
    await this.cart.click();
  }
}

export default DashboardPage;
