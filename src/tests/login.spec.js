// src/tests/login.spec.js
require('dotenv').config();

const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('Login Flow for Recruiters', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate(process.env.BASE_URL);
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
  await loginPage.isLoginButtonDisabled();

  await loginPage.enterEmail(process.env.EMAIL);
  await loginPage.enterPassword(process.env.PASSWORD);
  await loginPage.isLoginButtonEnabled();
});