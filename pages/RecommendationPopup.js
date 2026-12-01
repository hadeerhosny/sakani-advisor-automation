// "Your Financial recommendation" popup
// It shows after Submit on the advisor page (Edit Information + Back to booking)
// and from "View Financial recommendation" on the booking page (Close only)

export class RecommendationPopup {
  constructor(page) {
    this.page = page;
    this.dialog = page.getByRole('dialog').filter({ hasText: 'Your Financial recommendation' });

    this.title = this.dialog.getByRole('heading', { name: 'Your Financial recommendation' });
    this.summaryText = this.dialog.getByText('Your financing requirement is complete');
    this.purchasingPowerLabel = this.dialog.getByText('Purchasing power');
    this.purchasingPowerValue = this.dialog.getByText(/SAR\s?[\d,]+/);
    this.validUntil = this.dialog.getByText(/Valid until: \d{2}\/\d{2}\/\d{4}/);

    this.editInformationButton = this.dialog.getByRole('button', { name: 'Edit Information' });
    this.backToBookingButton = this.dialog.getByRole('button', { name: 'Back to booking' });
    this.closeButton = this.dialog.getByRole('button', { name: 'Close', exact: true });
  }

  async waitForPopup() {
    // Pre-prod needs some time to calculate the recommendation
    await this.dialog.waitFor({ state: 'visible', timeout: 90000 });
  }

  async backToBooking() {
    await this.backToBookingButton.click();
    await this.dialog.waitFor({ state: 'hidden', timeout: 30000 });
  }

  async close() {
    await this.closeButton.click();
    await this.dialog.waitFor({ state: 'hidden', timeout: 30000 });
  }
}
