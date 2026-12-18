import { test, expect } from '@playwright/test';
import { SignUpPage } from '../Pages/SignUpPage';
import { buildRandomUser } from '../helpers/helpersTestData';

test('Registro exitoso con usuario aleatorio', async ({ page }) => {
  const signupPage = new SignUpPage(page);
  const { username, password } = buildRandomUser('qa');

  await page.goto('https://www.demoblaze.com/');
  await signupPage.open();

  const alertMessage = await signupPage.register(username, password);
  expect(alertMessage).toBe('Sign up successful.');
});
