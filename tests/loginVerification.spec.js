const { test } = require('@playwright/test');
require('dotenv').config();

test('Login verification', async ({ page }) => {
    await page.goto(process.env.GREYTHR_URL);

    await page.locator('#username').pressSequentially(process.env.GREYTHR_USERNAME);
    await page.locator('#password').pressSequentially(process.env.GREYTHR_PASSWORD);

    await page.locator('button[type="submit"]').click();
    await page.waitForLoadState('networkidle');

    await page.goto(process.env.GREYTHR_HOME_URL, {
        timeout: 60000 // 60 seconds
    });
    await page.waitForLoadState('networkidle');
    const signInButton = page.getByRole('button', { name: 'Sign In' });

    if (await signInButton.isVisible()) {
        console.log('Still you are not logged in. Please log in as soon as possible.');
    }
    else {
        await page.getByText('View Swipes').click();

        const loginTime = await page.locator('//td[@class="text-secondary text-5 text-regular"]').first().textContent();

        console.log(`Already logged in. Login time: ${loginTime}`);
    }
});