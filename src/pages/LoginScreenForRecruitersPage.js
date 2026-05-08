// src/pages/LoginScreenForRecruitersPage.js
const { expect } = require('@playwright/test');

class LoginScreenForRecruitersPage {
  constructor(page) {
    this.page = page;
  }

  async navigate(path = '') {
    const url = path
      ? new URL(path, process.env.BASE_URL).toString()
      : process.env.BASE_URL;
    await this.page.goto(url);
  }

  async enterEmail() {
    await this.page.getByLabel(/email id/i).fill(process.env.EMAIL);
  }

  async enterPassword() {
    await this.page.getByLabel(/password/i).fill(process.env.PASSWORD);
  }

  async clickLogin() {
    await this.page.getByRole('button', { name: /log\s*in|sign\s*in/i }).click();
  }

  async verifyErrorMessage() {
    await expect(this.page.getByText(/incorrect email or password/i)).toBeVisible();
  }

  async verifyLoginButtonEnabled() {
    const loginButton = this.page.getByRole('button', { name: /log\s*in|sign\s*in/i });
    await expect(loginButton).toBeEnabled();
  }

  async verifyEmailFieldVisible() {
    await expect(this.page.getByLabel(/email id/i)).toBeVisible();
  }

  async verifyPasswordFieldVisible() {
    await expect(this.page.getByLabel(/password/i)).toBeVisible();
  }

  async verifyShowHidePasswordOptionVisible() {
    await expect(this.page.getByRole('button', { name: /show\/hide password/i })).toBeVisible();
  }

  async verifyRedirectToDashboard() {
    await expect(this.page).toHaveURL(/<expected-dashboard-url>/); // Replace with actual expected URL if specified
  }
}

module.exports = LoginScreenForRecruitersPage;