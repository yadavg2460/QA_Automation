const { expect } = require('@playwright/test');

class ContactPage {

  constructor(page) {
    this.page = page;

    // Locators
        this.addContact = '//button[@id="add-contact"]';
        this.firstName = '//input[@id="firstName"]';
        this.lastName = '//input[@id="lastName"]';
        this.dob = '//input[@placeholder="yyyy-MM-dd"]';
        this.email = '//input[@id="email"]';
        this.phone = '//input[@id="phone"]';
        this.address = '//input[@placeholder="Address 1"]';
        this.city = '//input[@placeholder="City"]';
        this.state = '//input[@placeholder="State or Province"]';
        this.postal = '//input[@placeholder="Postal Code"]';
        this.country = '//input[@placeholder="Country"]';
        this.save = '//button[contains(text(),"Submit")]';

        this.fName = '//span[@id="firstName"]';
        this.lName = '//span[@id="lastName"]';
        this.dateOfBirth= '//span[@id="birthdate"]';
        this.mail = '//span[@id="email"]';
        this.pNumber = '//span[@id="phone"]';
        this.street = '//span[@id="street1"]';
        this.city1 = '//span[@id="city"]';
        this.province = '//span[@id="stateProvince"]';
        this.postalCode = '//span[@id="postalCode"]';
        this.country1 = '//span[@id="country"]';
        this.edit = '//button[contains(text(),"Edit Contact")]';
        this.delete = '//button[contains(text(),"Delete Contact")]'; 
    
};

    async contactAdd(firstName, lastName, dateOfBirth, email, phone, address, city, state, postal, country) {
        await this.page.locator(this.addContact).click();
        await this.page.locator(this.firstName).fill("Ram");
        await this.page.locator(this.lastName).fill("Sharma");
        await this.page.locator(this.dob).fill("1995-06-15");
        await this.page.locator(this.email).fill("ram.sharma@example.com");
        await this.page.locator(this.phone).fill("9841234567");
        await this.page.locator(this.address).fill("Putalisadak");
        await this.page.locator(this.city).fill("Kathmandu");
        await this.page.locator(this.state).fill("Bagmati");
        await this.page.locator(this.postal).fill("44600");
        await this.page.locator(this.country).fill("Nepal");
        await this.page.waitForTimeout(3000);
        await this.page.locator(this.save).click();
    };

  async validateAddedContacts(firstName, lastName, dateOfBirth, email, phone, address, city, state, postal, country) 
  {
       const fNameValidation = await this.page.locator(this.fName);
        const lNameValidation = await this.page.locator(this.lName);
        const dobValidation = await this.page.locator(this.dateOfBirth);
        const emailValidation = await this.page.locator(this.mail);
        const phoneValidation = await this.page.locator(this.pNumber);
        const addressValidation = await this.page.locator(this.street);
        const cityValidation = await this.page.locator(this.city1);
        const stateValidation = await this.page.locator(this.province);
        const postalValidation = await this.page.locator(this.postalCode);
        const countryValidation = await this.page.locator(this.country1);
        await this.page.waitForTimeout(3000);

        await expect (fNameValidation).toHaveText(firstName);
        await expect (lNameValidation).toHaveText(lastName);
        await expect (dobValidation).toHaveText(dateOfBirth);
        await expect (emailValidation).toHaveText(email);
        await expect (phoneValidation).toHaveText(phone);
        await expect (addressValidation).toHaveText(address);
        await expect (cityValidation).toHaveText(city);
        await expect (stateValidation).toHaveText(state);
        await expect (postalValidation).toHaveText(postal);
        await expect (countryValidation).toHaveText(country);

        


     };
        
}

module.exports = { ContactPage };