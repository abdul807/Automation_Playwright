import { type } from "node:os";
import { test } from "../fixtures/exercise.fixture";
import { expect } from "@playwright/test";
import { addCart, login, viewDetails,backToProducts, assertText} from "../helpers.spec";





test.describe('Google Search Tests', () => {


test("log in and access the home page ", async ({ automationExercise, credentials }) => {
    // Verify that home page is visible successfully
   await login(automationExercise, credentials.username, credentials.password);
   await expect(automationExercise.locator('[data-test="title"]')).toBeVisible();
   await addCart(automationExercise, ['add-to-cart-sauce-labs-backpack','add-to-cart-sauce-labs-bike-light','add-to-cart-sauce-labs-onesie']);
   await viewDetails(automationExercise, 'item-0-title-link');
   await backToProducts(automationExercise);
   await assertText(automationExercise, '.app_logo', 'Swag Labs');
   await automationExercise.pause();


   

});







});