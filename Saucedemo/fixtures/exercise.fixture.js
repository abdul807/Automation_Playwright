

const base = require('@playwright/test');


const test = base.test.extend({
    automationExercise: async ({ page }, use) => {

        await page.goto('https://www.saucedemo.com/');
        await use(page);
    },

    credentials : async ({}, use) => {
        const user = {
            username: 'standard_user',
            password: 'secret_sauce'
        };
        await use(user);
    },

    logInPage: async ({}, use) => {
        // Define fixtures here
    }
});




module.exports = {test}