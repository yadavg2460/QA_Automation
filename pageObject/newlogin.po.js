const { expect } = require('@playwright/test');

class LoginPage {

  constructor(page) {
    this.page = page;

    // Locators
    this.usernameInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#submit');

    // Validation locators (ADD THESE)
    this.contactListHeader = page.locator('h1'); // adjust selector as per your app
    this.errorMessage = page.locator('//span[@id="error"]'); // adjust selector
    
}

  // 🔐 Login function
  async login(username, password) {
    await this.usernameInput.fill(username);  // use parameter
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // ✅ Valid login verify
  async verifyValidLogin() {
    await expect(this.contactListHeader).toBeVisible();
  }

  // ❌ Invalid login verify
  async verifyInvalidLogin() {
    await expect(this.errorMessage).toBeVisible();
  }
  
}

module.exports = { LoginPage };