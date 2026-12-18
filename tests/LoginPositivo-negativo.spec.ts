import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login exitoso', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const username = 'Ricardo Daza Hernandez'; 
  const password = 'Password123';
  await page.goto('https://www.demoblaze.com/index.html');

  await loginPage.open();
  const welcomeText = await loginPage.login(username, password);
  expect(welcomeText).toBe(`Welcome ${username}`);
  
})

test('Escenario 2 Flujo Negativo: Login con credenciales incorrectas', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const username = 'usuario_incorrecto';
  const password = 'contraseña_incorrecta';
  await page.goto('https://www.demoblaze.com/index.html');
    
  await loginPage.open();
  const alertMessage = await loginPage.loginExpectingAlert(username, password);
  expect(alertMessage).toBe('User does not exist.');
});
