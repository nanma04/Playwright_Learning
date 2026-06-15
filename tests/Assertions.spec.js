import {test,expect} from '@playwright/test'


test ('Assertions' , async({page})=>{

    await page.goto("https://www.saucedemo.com/")

    await expect(page).toHaveTitle("Swag Labs")

    await expect( page.locator("#user-name")).toBeVisible();

    await expect (page.locator("#password")).toBeVisible();

    await expect (page.locator('#login-button')).toBeVisible();

    await expect (page.locator('#password')).toBeEnabled();

    await expect( page.locator("#user-name")).toBeEnabled();

    await expect( page.locator("#user-name")).toHaveValue('');

    await page.locator('#user-name').fill('standard_user');

    await expect (page.locator('#user-name')).toHaveValue('standard_user');

    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();
    
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    









})