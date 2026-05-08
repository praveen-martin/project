// src/tests/login.spec.js
require('dotenv').config();

const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('Login Flow for Recruiters', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto(process.env.BASE_URL + '/session/welcome');
  await loginPage.goToSignin();

  await loginPage.enterEmail(process.env.EMAIL);
  await loginPage.enterPassword(process.env.PASSWORD);
  await loginPage.togglePasswordVisibility();
  await loginPage.clickLogin();
  await loginPage.verifyDashboard();

  await loginPage.enterEmail('invalid@example.com');
  await loginPage.enterPassword('wrongpassword');
  await loginPage.clickLogin();
  await loginPage.verifyErrorMessage();

  await loginPage.enterEmail('');
  await loginPage.enterPassword('');
  const isEnabled = await loginPage.isLoginButtonEnabled();
  expect(isEnabled).toBe(false);

  await loginPage.enterEmail(process.env.EMAIL);
  await loginPage.enterPassword(process.env.PASSWORD);
  const isEnabledAfterFill = await loginPage.isLoginButtonEnabled();
  expect(isEnabledAfterFill).toBe(true);
});