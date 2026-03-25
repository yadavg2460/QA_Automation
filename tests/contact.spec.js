import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageObject/newlogin.po.js';
import { ContactPage } from '../pageObject/contact.po.js';

import testData from '../fixtures/loginFixture.json';
import contactData from '../fixtures/contactFixture.json';

test.beforeEach( async ({ page }) => {
    await page.goto('/');
})
test.describe('add new contact',()=>
{
    test('new contact list', async ({page}) => {
        const login = new LoginPage (page);
        const addNewContact = new ContactPage (page);
        await login.login(testData.validUser.userName,
              testData.validUser.password);
        await login.verifyValidLogin();
        await addNewContact.contactAdd (contactData.firstName,contactData.lastName,contactData.birthdate,contactData.email,contactData.phone);


    }
);
}
)

test.describe('verify data input', () => {
    test('validate added contact', async ({page}) => {
        const verifyContact = new ContactPage (page);
        const login = new LoginPage (page);
        await login.login(testData.validUser.userName,
      testData.validUser.password);
     await verifyContact.validateAddedContacts(
            contactData.fName, contactData.lName, contactData.dob, 
            contactData.email, contactData.phone, contactData.address, 
            contactData.city, contactData.state, contactData.zip, contactData.country
        );
    });
});
