import { Locator, Page } from '@playwright/test';

class OrdersHistoryPage {
  private readonly orderRows: Locator;
  private readonly orderDetailsId: Locator;

  constructor(page: Page) {
    this.orderRows = page.locator('tbody tr');
    this.orderDetailsId = page.locator('div[class="col-text -main"]');
  }

  async viewOrder(orderId: string) {
    await this.orderRows.first().waitFor();
    const count = await this.orderRows.count();
    for (let i = 0; i < count; i++) {
      const row = this.orderRows.nth(i);
      const rowOrderId = (await row.locator('th').textContent())?.trim();
      if (rowOrderId && orderId.includes(rowOrderId)) {
        await row.locator('button:has-text("View")').click();
        return;
      }
    }
    throw new Error(`Order not found in history: ${orderId}`);
  }

  async getOrderDetailsId() {
    await this.orderDetailsId.waitFor();
    const orderId = await this.orderDetailsId.textContent();
    if (!orderId?.trim()) {
      throw new Error('Order details did not contain an order ID');
    }
    return orderId;
  }
}

export default OrdersHistoryPage;
