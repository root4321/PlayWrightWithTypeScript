class LoginPage {
username: any;
password: any;
loginbtn: any;
page: any;

constructor(page: any) {
this.page = page;
this.username = page.locator('#userEmail');
this.password = page.locator('#userPassword');
this.loginbtn = page.locator('[value="Login"]');

}

async launchURL(){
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