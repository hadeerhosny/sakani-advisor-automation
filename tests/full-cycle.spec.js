import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { BookingPage } from '../pages/BookingPage.js';
import { AdvisoryPage } from '../pages/AdvisoryPage.js';
import { RecommendationPopup } from '../pages/RecommendationPopup.js';
import { users, advisoryForm } from '../test-data.js';

// Full Real Estate Advisor journey from the booking (SAK-40)
// IMPORTANT: this test completes the advisor service for the user,
// so after one successful run the same user will not see MSG005 again.
// Put a new user in users.fullCycle before every run.

test('SAK-40 | Full cycle: Lending > MSG005 > Real Estate Advisor > Recommendation > Back to booking', async ({ page }) => {
  test.setTimeout(8 * 60 * 1000);

  const loginPage = new LoginPage(page);
  const bookingPage = new BookingPage(page);
  const advisoryPage = new AdvisoryPage(page);
  const popup = new RecommendationPopup(page);

  await test.step('Login and open the payment method step of the booking', async () => {
    await loginPage.open();
    await loginPage.login(users.fullCycle);
    await bookingPage.openFirstBooking();
    await bookingPage.openPaymentMethodStep();
  });

  await test.step('SAK-TC-1225 | Lending shows MSG005 and Save&continue is disabled', async () => {
    await bookingPage.selectLending();
    await expect(bookingPage.msg005Title).toBeVisible();
    await expect(bookingPage.msg005Text).toBeVisible();
    await expect(bookingPage.completeRequirementsButton).toBeEnabled();
    await expect(bookingPage.saveAndContinueButton).toBeDisabled();
  });

  await test.step('SAK-TC-1231 | Complete requirements opens the Real Estate Advisor page for this booking', async () => {
    await bookingPage.clickCompleteRequirements();
    await advisoryPage.waitForPage();
    await expect(advisoryPage.bookingInfoBanner).toBeVisible();
  });

  await test.step('SAK-TC-1232 | Off Plan is pre-selected and the page has Back to booking / Submit', async () => {
    await expect(advisoryPage.selectedProductType).toHaveCount(1);
    await expect(advisoryPage.selectedProductType).toContainText('Off Plan');
    await expect(advisoryPage.backToBookingButton).toBeVisible();
    await expect(advisoryPage.submitButton).toBeVisible();
  });

  await test.step('Fill the advisor form and submit', async () => {
    await advisoryPage.fillForm(advisoryForm);
    await advisoryPage.acceptCertification();
    await expect(advisoryPage.submitButton).toBeEnabled();
    await advisoryPage.submit();
  });

  await test.step('SAK-TC-1233 | Recommendation popup shows purchasing power and valid until date', async () => {
    await popup.waitForPopup();
    await expect(popup.title).toBeVisible();
    await expect(popup.summaryText).toBeVisible();
    await expect(popup.purchasingPowerLabel).toBeVisible();
    await expect(popup.purchasingPowerValue).toBeVisible();
    await expect(popup.validUntil).toBeVisible();
    await expect(popup.editInformationButton).toBeVisible();
    await expect(popup.backToBookingButton).toBeVisible();
  });

  await test.step('SAK-TC-1234 | Back to booking shows the green banner and Save&continue is enabled', async () => {
    await popup.backToBooking();
    await page.waitForURL(/complete-booking\?payment_method=lending&status=success/, { timeout: 60000 });
    await expect(bookingPage.completedTitle).toBeVisible({ timeout: 60000 });
    await expect(bookingPage.completedText).toBeVisible();
    await expect(bookingPage.msg005Title).toBeHidden();
    await expect(bookingPage.saveAndContinueButton).toBeEnabled();
  });

  await test.step('SAK-TC-1240 | View Financial recommendation opens the popup with Close only', async () => {
    await bookingPage.openFinancialRecommendation();
    await popup.waitForPopup();
    await expect(popup.purchasingPowerValue).toBeVisible();
    await expect(popup.validUntil).toBeVisible();
    await expect(popup.closeButton).toBeVisible();
    await expect(popup.editInformationButton).toHaveCount(0);
    await popup.close();
  });

  // We stop here on purpose: we never click Save&continue,
  // so the booking stays at the payment method step and does not go to Sign contract.
});
