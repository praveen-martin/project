require('dotenv').config();
const { test, expect } = require('@playwright/test');
const LoginScreenForRecruitersPage = require('../pages/LoginScreenForRecruitersPage.js');

/**
 * Test Spec  : Project — LoginScreenForRecruiters
 * Generated  : 2026-05-08 16:19
 */
test.describe('Project - LoginScreenForRecruiters Tests', () => {

  test('should load the page successfully', async ({ page }) => {
    const loginScreenForRecruiters = new LoginScreenForRecruitersPage(page);
    await loginScreenForRecruiters.navigate(process.env.BASE_URL);
    await expect(page).not.toHaveURL('about:blank');
  });

  test('should perform main workflow actions', async ({ page }) => {
    const loginScreenForRecruiters = new LoginScreenForRecruitersPage(page);
    await loginScreenForRecruiters.navigate(process.env.BASE_URL);
    
    // Workflow call sequence (derived from Excel steps)
    await loginScreenForRecruiters.step1_1();
    await loginScreenForRecruiters.step1_2();
  });

});
