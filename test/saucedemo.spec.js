
const { test, expect } = require('@playwright/test');

// TC01: Login with valid credentials
test('TC01: Login with valid credentials', async ({ page }) => {
	await page.goto('https://www.saucedemo.com/');
	await page.fill('[data-test="username"]', 'standard_user');
	await page.fill('[data-test="password"]', 'secret_sauce');
	await page.click('[data-test="login-button"]');
	await expect(page).toHaveURL(/inventory/);
});

// TC02: Add single product to cart
test('TC02: Add single product to cart', async ({ page }) => {
	await page.goto('https://www.saucedemo.com/');
	await page.fill('[data-test="username"]', 'standard_user');
	await page.fill('[data-test="password"]', 'secret_sauce');
	await page.click('[data-test="login-button"]');
	await expect(page).toHaveURL(/inventory/);
	await page.click('button[data-test^="add-to-cart"]');
	await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

// TC03: Add multiple products to cart
test('TC03: Add multiple products to cart', async ({ page }) => {
	await page.goto('https://www.saucedemo.com/');
	await page.fill('[data-test="username"]', 'standard_user');
	await page.fill('[data-test="password"]', 'secret_sauce');
	await page.click('[data-test="login-button"]');
	await expect(page).toHaveURL(/inventory/);
	const addToCartButtons = await page.$$('button[data-test^="add-to-cart"]');
	await addToCartButtons[0].click();
	await addToCartButtons[1].click();
	await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
});

// TC04: Remove product from cart
test('TC04: Remove product from cart', async ({ page }) => {
	await page.goto('https://www.saucedemo.com/');
	await page.fill('[data-test="username"]', 'standard_user');
	await page.fill('[data-test="password"]', 'secret_sauce');
	await page.click('[data-test="login-button"]');
	await expect(page).toHaveURL(/inventory/);
	await page.click('button[data-test^="add-to-cart"]');
	await page.click('.shopping_cart_link');
	await expect(page).toHaveURL(/cart/);
	await page.click('button[data-test^="remove"]');
	await expect(page.locator('.cart_item')).toHaveCount(0);
});

// TC05: Cart icon updates correctly
test('TC05: Cart icon updates correctly', async ({ page }) => {
	await page.goto('https://www.saucedemo.com/');
	await page.fill('[data-test="username"]', 'standard_user');
	await page.fill('[data-test="password"]', 'secret_sauce');
	await page.click('[data-test="login-button"]');
	await expect(page).toHaveURL(/inventory/);
	await page.click('button[data-test^="add-to-cart"]');
	await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
	await page.click('.shopping_cart_link');
	await page.click('button[data-test^="remove"]');
	await expect(page.locator('.cart_item')).toHaveCount(0);
});

// TC06: Proceed to checkout
test('TC06: Proceed to checkout', async ({ page }) => {
	await page.goto('https://www.saucedemo.com/');
	await page.fill('[data-test="username"]', 'standard_user');
	await page.fill('[data-test="password"]', 'secret_sauce');
	await page.click('[data-test="login-button"]');
	await expect(page).toHaveURL(/inventory/);
	await page.click('button[data-test^="add-to-cart"]');
	await page.click('.shopping_cart_link');
	await expect(page).toHaveURL(/cart/);
	await page.click('[data-test="checkout"]');
	await expect(page.locator('[data-test="firstName"]')).toBeVisible();
});

// TC07: Enter valid checkout information
test('TC07: Enter valid checkout information', async ({ page }) => {
	await page.goto('https://www.saucedemo.com/');
	await page.fill('[data-test="username"]', 'standard_user');
	await page.fill('[data-test="password"]', 'secret_sauce');
	await page.click('[data-test="login-button"]');
	await expect(page).toHaveURL(/inventory/);
	await page.click('button[data-test^="add-to-cart"]');
	await page.click('.shopping_cart_link');
	await expect(page).toHaveURL(/cart/);
	await page.click('[data-test="checkout"]');
	await page.fill('[data-test="firstName"]', 'John');
	await page.fill('[data-test="lastName"]', 'Doe');
	await page.fill('[data-test="postalCode"]', '12345');
	await page.click('[data-test="continue"]');
	await expect(page.locator('.summary_info')).toBeVisible();
});

// TC08: Complete purchase
test('TC08: Complete purchase', async ({ page }) => {
	await page.goto('https://www.saucedemo.com/');
	await page.fill('[data-test="username"]', 'standard_user');
	await page.fill('[data-test="password"]', 'secret_sauce');
	await page.click('[data-test="login-button"]');
	await expect(page).toHaveURL(/inventory/);
	await page.click('button[data-test^="add-to-cart"]');
	await page.click('.shopping_cart_link');
	await expect(page).toHaveURL(/cart/);
	await page.click('[data-test="checkout"]');
	await page.fill('[data-test="firstName"]', 'John');
	await page.fill('[data-test="lastName"]', 'Doe');
	await page.fill('[data-test="postalCode"]', '12345');
	await page.click('[data-test="continue"]');
	await page.click('[data-test="finish"]');
	await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});

// TC09: Checkout with missing information
test('TC09: Checkout with missing information', async ({ page }) => {
	await page.goto('https://www.saucedemo.com/');
	await page.fill('[data-test="username"]', 'standard_user');
	await page.fill('[data-test="password"]', 'secret_sauce');
	await page.click('[data-test="login-button"]');
	await expect(page).toHaveURL(/inventory/);
	await page.click('button[data-test^="add-to-cart"]');
	await page.click('.shopping_cart_link');
	await expect(page).toHaveURL(/cart/);
	await page.click('[data-test="checkout"]');
	// Leave fields blank and click continue
	await page.click('[data-test="continue"]');
	await expect(page.locator('[data-test="error"]')).toBeVisible();
});

// TC10: Cancel checkout
test('TC10: Cancel checkout', async ({ page }) => {
	await page.goto('https://www.saucedemo.com/');
	await page.fill('[data-test="username"]', 'standard_user');
	await page.fill('[data-test="password"]', 'secret_sauce');
	await page.click('[data-test="login-button"]');
	await expect(page).toHaveURL(/inventory/);
	await page.click('button[data-test^="add-to-cart"]');
	await page.click('.shopping_cart_link');
	await expect(page).toHaveURL(/cart/);
	await page.click('[data-test="checkout"]');
	await page.click('[data-test="cancel"]');
	await expect(page).toHaveURL(/cart/);
});

// TC11: Verify cart contents during checkout
test('TC11: Verify cart contents during checkout', async ({ page }) => {
	await page.goto('https://www.saucedemo.com/');
	await page.fill('[data-test="username"]', 'standard_user');
	await page.fill('[data-test="password"]', 'secret_sauce');
	await page.click('[data-test="login-button"]');
	await expect(page).toHaveURL(/inventory/);
	const addToCartButtons = await page.$$('button[data-test^="add-to-cart"]');
	await addToCartButtons[0].click();
	await addToCartButtons[1].click();
	await page.click('.shopping_cart_link');
	await expect(page).toHaveURL(/cart/);
	await page.click('[data-test="checkout"]');
	await page.fill('[data-test="firstName"]', 'John');
	await page.fill('[data-test="lastName"]', 'Doe');
	await page.fill('[data-test="postalCode"]', '12345');
	await page.click('[data-test="continue"]');
	// Check that both products are listed in overview
	await expect(page.locator('.cart_item')).toHaveCount(2);
});

// TC12: Add to Cart without Login
test('TC12: Add to Cart without Login', async ({ page }) => {
	await page.goto('https://www.saucedemo.com/inventory.html');
	await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface');
});

// TC13: Checkout with Empty Cart
test('TC13: Checkout with Empty Cart', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await expect(page).toHaveURL(/inventory/);
    await page.click('.shopping_cart_link');
    await expect(page).toHaveURL(/cart/);
    await page.click('[data-test="checkout"]');
    // Expect an error message to be visible (update selector if needed)
    await expect(page.locator('[data-test="error"]')).toBeVisible();
});

// TC14: Invalid Checkout Data
test('TC14: Invalid Checkout Data', async ({ page }) => {
	await page.goto('https://www.saucedemo.com/');
	await page.fill('[data-test="username"]', 'standard_user');
	await page.fill('[data-test="password"]', 'secret_sauce');
	await page.click('[data-test="login-button"]');
	await expect(page).toHaveURL(/inventory/);
	await page.click('button[data-test^="add-to-cart"]');
	await page.click('.shopping_cart_link');
	await expect(page).toHaveURL(/cart/);
	await page.click('[data-test="checkout"]');
	await page.fill('[data-test="firstName"]', 'John!@#');
	await page.fill('[data-test="lastName"]', 'Doe!@#');
	await page.fill('[data-test="postalCode"]', '12!@#');
	await page.click('[data-test="continue"]');
	await expect(page.locator('[data-test="error"]')).toBeVisible();
});

