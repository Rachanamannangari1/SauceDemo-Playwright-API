import { test as base } from "@playwright/test";
import { LoginPage } from "../tests/pages/LoginPage1";
import { HomePage } from "../tests/pages/HomePage";
import { CartPage } from "../tests/pages/CartPage";
import loginData from "../testdata/loginforeverytest.json"

type MyFixtures = {
    loginPage: LoginPage;
    homePage: HomePage;
    cartPage: CartPage;
};

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);

    await page.goto("/");

    await loginPage.performlogin(
        loginData.username,
        loginData.password
    )

    await use(loginPage);
},


    

    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },

    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    }
});

export { expect } from "@playwright/test";