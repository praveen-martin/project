// src/tests/loginscreenforrecruiters.spec.js
require('dotenv').config();
const { test, expect } = require('@playwright/test');
const LoginScreenForRecruitersPage = require('../pages/LoginScreenForRecruitersPage');

test('Login Screen for Recruiters', async ({ page }) => {
  const obj = new LoginScreenForRecruitersPage(page);

  await obj.navigate();
  await obj.verifyEmailFieldVisible();
  await obj.verifyPasswordFieldVisible();
  await obj.verifyShowHidePasswordOptionVisible();
  
  await obj.enterEmail();
  await obj.enterPassword();
  
  await obj.verifyLoginButtonEnabled();
  
  await obj.clickLogin();
  
  // Assuming valid credentials are used for this test
  await obj.verifyRedirectToDashboard();
});