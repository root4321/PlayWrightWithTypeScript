import { Locator, Page } from '@playwright/test';

class LoginPage {
  private readonly page: Page;
  private readonly username: Locator;
  private readonly password: Locator;
  private readonly loginbtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.locator('#userEmail');
    this.password = page.locator('#userPassword');
    this.loginbtn = page.locator('[value="Login"]');
  }

  async launchURL() {
    await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  }

  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginbtn.click();
    await this.page.waitForLoadState('networkidle');
  }
}

export default LoginPage;