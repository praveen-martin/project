// src/tests/loginscreenforrecruiters.spec.js
require('dotenv').config();
const { test, expect } = require('@playwright/test');
const LoginScreenForRecruitersPage = require('../pages/LoginScreenForRecruitersPage');

test('Login Screen for Recruiters', async ({ page }) => {
  const obj = new LoginScreenForRecruitersPage(page);

  await obj.navigate();

  // Verify that the login button is disabled initially
  await obj.verifyLoginButtonDisabled();

  // Enter invalid credentials and verify error message
  await obj.enterEmail();
  await obj.enterPassword();
  await obj.clickLogin();
  await obj.verifyErrorMessage();

  // Enter valid credentials and verify redirection to dashboard
  await obj.enterEmail();
  await obj.enterPassword();
  await obj.verifyLoginButtonEnabled();
  await obj.clickLogin();
  await obj.verifyRedirectToDashboard();
});