const { test } = require('@playwright/test');
require('dotenv').config();

test('Login verification', async ({ page }) => {
    await page.goto(process.env.GREYTHR_URL);

    await page.locator('#username').fill(process.env.GREYTHR_USERNAME);
    await page.locator('#password').fill(process.env.GREYTHR_PASSWORD);

    await page.locator('button[type="submit"]').click();
    await page.waitForLoadState('networkidle');

    /*
    await page.waitForURL(process.env.GREYTHR_HOME_URL, {
        timeout: 60000 // 60 seconds
    });
    */
    const isSignedIn = await page.getByText('Sign In').isVisible().catch(() => false);

    if (isSignedIn) {
        console.log('Still you are not logged in. Please log in as soon as possible.');
    } else {
        await page.getByText('View Swipes').click();

        const loginTime = await page.locator('.text-secondary').first().textContent();

        console.log(`Already logged in. Login time: ${loginTime}`);
    }
});