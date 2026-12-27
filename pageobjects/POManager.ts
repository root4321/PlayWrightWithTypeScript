import LoginPage from './LoginPage';
import DashboardPage from './DashboardPage';

class POManager {
  page:any
  loginPage:LoginPage
  dashboardPage:DashboardPage

  constructor(page:any) {
    this.page = page;
    this.loginPage = new LoginPage(page);
    this.dashboardPage = new DashboardPage(page);
  }

  getLoginPage() {
    return this.loginPage;
  }

  getDashboardPage() {
    return this.dashboardPage;
  }
}
export default POManager;