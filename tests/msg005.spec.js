import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { BookingPage } from '../pages/BookingPage.js';
import { users } from '../test-data.js';

test.describe('SAK-40 | MSG005 on the payment method step', () => {
  let bookingPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(users.eligibleWithBooking);

    bookingPage = new BookingPage(page);
    await bookingPage.openFirstBooking();
    await bookingPage.openPaymentMethodStep();
  });

  test('SAK-TC-1225 | Lending: MSG005 is displayed with the Complete requirements button', async () => {
    await bookingPage.selectLending();

    await expect(bookingPage.msg005Title).toBeVisible();
    await expect(bookingPage.msg005Text).toBeVisible();
    await expect(bookingPage.completeRequirementsButton).toBeVisible();
    await expect(bookingPage.completeRequirementsButton).toBeEnabled();
  });

  test('SAK-TC-1228 | Cash: MSG005 is not displayed and Payment Schedule is shown', async () => {
    await bookingPage.selectCash();

    await expect(bookingPage.paymentScheduleTitle).toBeVisible();
    await expect(bookingPage.msg005Title).toBeHidden();
    await expect(bookingPage.completeRequirementsButton).toBeHidden();
  });
});