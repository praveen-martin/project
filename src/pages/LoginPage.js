// src/pages/LoginPage.js
const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async goToSignin() {
    const currentUrl = this.page.url();
    if (currentUrl.includes('signin') || currentUrl.includes('login')) return;

    const getStartedBtn = this.page.getByRole('button', { name: /Get Started/i })
      .or(this.page.getByRole('link', { name: /Get Started/i }))
      .or(this.page.getByText('Get Started', { exact: false }))
      .first();

    await getStartedBtn.waitFor({ state: 'visible' });
    await getStartedBtn.scrollIntoViewIfNeeded();
    await getStartedBtn.click({ force: true });

    const orgBtn = this.page.getByText('Continue as Organization', { exact: false })
      .or(this.page.getByRole('button', { name: /Continue as Organization/i }))
      .first();

    if (await orgBtn.isVisible({ timeout: 5000 })) {
      await orgBtn.scrollIntoViewIfNeeded();
      await orgBtn.click({ force: true });
    }
    await this.page.waitForURL(/signin|login|organization-signup/i, { timeout: 15000 });
  }

  async enterEmail(email) {
    const el = this.page.getByPlaceholder(/email/i)
      .or(this.page.locator('input[type="email"]'))
      .or(this.page.locator('#email'))
      .first();
    await el.waitFor({ state: 'visible' });
    await el.scrollIntoViewIfNeeded();
    await el.fill(email);
  }

  async enterPassword(password) {
    const el = this.page.getByPlaceholder(/password/i)
      .or(this.page.locator('input[type="password"]'))
      .or(this.page.locator('#password'))
      .first();
    await el.waitFor({ state: 'visible' });
    await el.scrollIntoViewIfNeeded();
    await el.fill(password);
  }

  async togglePasswordVisibility() {
    const toggleBtn = this.page.getByRole('button', { name: /Show\/Hide Password/i })
      .or(this.page.locator('.toggle-password-visibility'))
      .first();
    await toggleBtn.waitFor({ state: 'visible' });
    await toggleBtn.scrollIntoViewIfNeeded();
    await toggleBtn.click({ force: true });
  }

  async clickLogin() {
    const btn = this.page.getByRole('button', { name: /Login|Sign in/i })
      .or(this.page.locator('[type="submit"]'))
      .first();
    await btn.waitFor({ state: 'visible' });
    await btn.scrollIntoViewIfNeeded();
    await btn.click({ force: true });
    await this.page.waitForLoadState('networkidle');
  }

  async verifyDashboard() {
    await expect(this.page).toHaveURL(/dashboard|home/i, { timeout: 30000 });
  }

  async verifyErrorMessage() {
    const errorMsg = this.page.locator('.error-message');
    await errorMsg.waitFor({ state: 'visible' });
    await expect(errorMsg).toHaveText('Incorrect email or password.');
  }

  async isLoginButtonEnabled() {
    const btn = this.page.getByRole('button', { name: /Login|Sign in/i })
      .or(this.page.locator('[type="submit"]'))
      .first();
    await btn.waitFor({ state: 'visible' });
    return await btn.isEnabled();
  }
}

module.exports = LoginPage;