import { test } from '@playwright/test';
import { LoginPage } from '../pageObject/login.po';
import { ContactPage } from '../pageObject/contact.po';

const testData = require('../node_modules/fixtures/loginFixtures.json');
const contactTestData = require('../node_modules/fixtures/contactFixtures.json');

const {
  authenticateUser,
  createEntity,
  deleteEntity,
  getEntity,
  validateEntity
} = require('../tests/Utils/helper.spec');

let accessToken;

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await page.goto('/');
  await login.login(testData.validUser.userName, testData.validUser.password);
  await login.verifyValidLogin();
});

test.describe('Contact testcases', () => {

  test('Contact Add test', async ({ page, request }) => {
    const contact = new ContactPage(page);

    await contact.contactAdd(
      contactTestData.contact.firstName,
      contactTestData.contact.lastName
    );

    await contact.viewContact();

    await contact.validateContactCreated(
      contactTestData.contact.firstName,
      contactTestData.contact.lastName
    );

    accessToken = await authenticateUser(
      testData.validUser.userName,
      testData.validUser.password,
      { request }
    );

    const id = await getEntity(accessToken, '/contacts', 200, { request });

    await deleteEntity(accessToken, `/contacts/${id}`, { request });

    await validateEntity(accessToken, `/contacts/${id}`, '404', { request });
  });

});