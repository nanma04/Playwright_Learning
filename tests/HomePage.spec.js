const {test,expect} = require ('@playwright/test');

test ( 'HOMEPAGE' , async({page})=> {
    await page.goto ('https://www.demoblaze.com/');

    await expect(page).toHaveTitle ('STORE');

    await page.close();


})