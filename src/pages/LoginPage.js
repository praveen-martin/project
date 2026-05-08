// src/pages/LoginPage.js
const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async goToSignin() {
    const loader = this.page.locator('.matx-loader, .spinner, #loading-overlay, .loader-container').first();
    if (await loader.isVisible()) {
      await loader.waitFor({ state: 'hidden', timeout: 30000 });
    }

    if (await this.page.getByText(/404|Not Found/i).isVisible()) {
      throw new Error("❌ Navigation Failed: Page returned 404 Not Found at " + this.page.url());
    }

    const currentUrl = this.page.url();
    if (currentUrl.includes('signin') || currentUrl.includes('login')) return;

    const getStartedBtn = this.page.getByRole('button', { name: /Get Started/i })
      .or(this.page.getByRole('link', { name: /Get Started/i }))
      .or(this.page.getByText('Get Started', { exact: false }))
      .first();

    if (await getStartedBtn.isVisible({ timeout: 5000 })) {
      await getStartedBtn.scrollIntoViewIfNeeded();
      await getStartedBtn.click({ force: true });

      const orgBtn = this.page.getByText('Continue as Organization', { exact: false })
        .or(this.page.getByRole('button', { name: /Organization/i }))
        .first();

      if (await orgBtn.isVisible({ timeout: 5000 })) {
        await orgBtn.scrollIntoViewIfNeeded();
        await orgBtn.click({ force: true });
      }
    }
    await this.page.waitForURL(/signin|organization-signup|login/i, { timeout: 15000 });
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
    const toggleBtn = this.page.locator('button[aria-label="Show/Hide Password"]').first();
    await toggleBtn.waitFor({ state: 'visible' });
    await toggleBtn.scrollIntoViewIfNeeded();
    await toggleBtn.click();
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
    const errorMessage = this.page.locator('text=Incorrect email or password.');
    await expect(errorMessage).toBeVisible({ timeout: 30000 });
  }

  async isLoginButtonEnabled() {
    const btn = this.page.getByRole('button', { name: /Login|Sign in/i })
      .or(this.page.locator('[type="submit"]'))
      .first();
    return await btn.isEnabled();
  }
}

module.exports = LoginPage;