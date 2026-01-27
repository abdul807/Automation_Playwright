import { expect } from "@playwright/test";


export async function login(page, username, password) {

  await page.fill('[data-test="username"]', username);
  await page.fill('[data-test="password"]', password);
  await page.click('[data-test="login-button"]');


}


export async function viewDetails(page, itemname) {

  await page.click(`[data-test="${itemname}"]`);

}


export async function addCart(page) {

  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');


}


export async function backToProducts(page) {
    await page.click('[data-test="back-to-products"]');
}



export async function assertText(page, selector, expectedText) {
  const actualText = await page.locator(selector).textContent();
//   console.log(`Actual Text: ${actualText}`);
expect(actualText).toBe(expectedText);
}
