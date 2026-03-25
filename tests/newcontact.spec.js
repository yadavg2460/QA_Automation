import { test, expect } from '@playwright/test';
import { LoginPage } from '../node_modules/pageObject/newlogin.po'; // Path check garnu hola
import { ContactPage } from '../node_modules/pageObject/newcontact.po';

test.describe('Contact Management System', () => {
    let login;
    let contactPage;

    test.beforeEach(async ({ page }) => {
        login = new LoginPage(page);
        contactPage = new ContactPage(page);
        
        await page.goto('/');
        await login.login("testtester21@gmail.com", "test@321");
        // Login verify garne
        await login.verifyValidLogin(); 
    });

    test('Add and Validate New Contact', async ({ page }) => {
        const contactData = {
            fName: "Abhishek",
            lName: "Mishra",
            dob: "2024-12-22",
            email: "abc@xyz12.com",
            phone: "9849124586",
            address: "test address",
            city: "test city",
            state: "test state",
            zip: "987",
            country: "test country"
        };

        // 1. Contact थप्ने
        await contactPage.contactAdd(
            contactData.fName, contactData.lName, contactData.dob, 
            contactData.email, contactData.phone, contactData.address, 
            contactData.city, contactData.state, contactData.zip, contactData.country
        );

        // 2. Contact click garera detail ma jane (Validate garna ko lagi)
        await page.locator(`text=${contactData.fName} ${contactData.lName}`).first().click();

        // 3. Data Check garne
        await contactPage.validateAddedContacts(
            contactData.fName, contactData.lName, contactData.dob, 
            contactData.email, contactData.phone, contactData.address, 
            contactData.city, contactData.state, contactData.zip, contactData.country
        );
    });

    test('Edit existing contact', async ({ page }) => {
        const login = new LoginPage(page);
        const contactPage = new ContactPage(page);
        await login.verifyValidLogin();

        
       await page.locator('tr.contactTableBodyRow').first().click();

        await contactPage.contactEdit(
            "Hari", "Sharma", "1995-05-10", 
            "hari@test.com", "9800000000", "KTM", 
            "Kathmandu", "Bagmati", "44600", "Nepal"
        );

  const fNameLabel = page.locator(contactPage.fName);
        await expect(fNameLabel).toHaveText("Hari", { timeout: 10000 });
        await expect(page.locator(contactPage.lName)).toHaveText("Sharma");
    });

    test('Delete a contact', async ({ page }) => {
        // 1. List ko pahilo contact click garne
        await page.locator('tr.contactTableBodyRow').first().click();

        // 2. Delete method call garne (jasle alert handle garchha)
        await contactPage.contactDelete();
    
    });
});