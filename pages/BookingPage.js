// Booking pages: My bookings list, booking details and payment method step
import { safeClick } from './helpers.js';

export class BookingPage {
  constructor(page) {
    this.page = page;
    this.viewDetailsButton = page.getByRole('button', { name: 'View details' }).first();
    this.selectPaymentMethodButton = page.getByRole('button', { name: 'Select Payment Method' });

    // Payment method options (we click the card text, the radio itself is hidden)
    this.cashOption = page.getByText('You will pay the unit price in cash');
    this.lendingOption = page.getByText('You will pay the unit price through lending');

    // MSG005 banner (Real Estate Advisor CTA)
    this.msg005Title = page.getByText('Complete your financing requirements');
    this.msg005Text = page.getByText('You are eligible for housing support and can benefit from the Real Estate Advisor service');
    this.completeRequirementsButton = page.getByRole('button', { name: 'Complete requirements' });

    // Green banner shown after the advisor journey is completed
    this.completedTitle = page.getByText('Financing requirements completed');
    this.completedText = page.getByText('Your financing requirements have been completed. You can now continue to sign the contract.');
    this.viewRecommendationButton = page.getByRole('button', { name: 'View Financial recommendation' });

    // Cash only: payment schedule section
    this.paymentScheduleTitle = page.getByText('Payment Schedule', { exact: true });

    // Main button of the payment method step
    // (we only check its state, we never click it, so the booking does not move to Sign contract)
    this.saveAndContinueButton = page.getByRole('button', { name: 'Save&continue' });
  }

  async openFirstBooking() {
    await this.page.goto('/app/user-profile/my-activities/my-bookings/listing', { waitUntil: 'domcontentloaded' });
    await this.viewDetailsButton.click();
    // Wait until the booking details page shows the payment method button
    await this.selectPaymentMethodButton.waitFor({ state: 'visible', timeout: 60000 });
  }

  async openPaymentMethodStep() {
    await safeClick(this.selectPaymentMethodButton);
    await this.lendingOption.waitFor({ state: 'visible', timeout: 60000 });
  }

  async selectCash() {
    await this.cashOption.click();
  }

  async selectLending() {
    await this.lendingOption.click();
  }

  async clickCompleteRequirements() {
    await safeClick(this.completeRequirementsButton);
  }

  async openFinancialRecommendation() {
    await safeClick(this.viewRecommendationButton);
  }
}
