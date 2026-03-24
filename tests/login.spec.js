import { test, expect } from '@playwright/test';

test('Login with valid credentials', async ({ page }) => {

  await page.goto('https://thinking-tester-contact-list.herokuapp.com/');

  await page.fill('#email', 'yadavg2460@gmail.com');
  await page.fill('#password', 'Ganga@1234');

  await page.click('#submit');

  await expect(page).toHaveURL(/contactList/);
});


test('Login with invalid email', async ({ page }) => {

  await page.goto('https://thinking-tester-contact-list.herokuapp.com/');

  await page.fill('#email', 'yadavg@email.com');
  await page.fill('#password', 'Ganga@1234');

  await page.click('#submit');

  await expect(page.locator('body')).toContainText('Incorrect username or password');
});


test('Login with invalid password', async ({ page }) => {

  await page.goto('https://thinking-tester-contact-list.herokuapp.com/');

  await page.fill('#email', 'yadavg2460@gmail.com');
  await page.fill('#password', 'Ganga@123');

  await page.click('#submit');

  await expect(page.locator('body')).toContainText('Incorrect username or password');
});


test('Login with empty fields', async ({ page }) => {

  await page.goto('https://thinking-tester-contact-list.herokuapp.com/');

  await page.click('#submit');

  await expect(page.locator('body')).toContainText('Incorrect username or password');
});


test('Login with empty password', async ({ page }) => {

  await page.goto('https://thinking-tester-contact-list.herokuapp.com/');

  await page.fill('#email', 'yadavg2460@gmail.com');
  await page.click('#submit');

  await expect(page.locator('body')).toContainText('Incorrect username or password');
});