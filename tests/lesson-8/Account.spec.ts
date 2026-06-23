import { test, expect } from '@playwright/test';

test.describe('ACC_001', () => {
    test.beforeEach('Login successfully', async({page}) => {
        await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin");
        await page.locator('#user_login').fill('betterbytes.academy.admin');
        await page.locator('#user_pass').fill('StrongPass@BetterBytesAcademy');
        await page.locator('#wp-submit').click();
    });

    // UC: 1
    test('Create user with role: editor', async({page}) => {
        await page.locator("//div[@class='wp-menu-name' and text()='Users']").click();
        await page.locator("//a[@class='page-title-action' and text() ='Add User']").click();
        
    });
    

    // UC: 2
    test('Create user with role: Subcriber', async({page}) => {
        
    })
});
