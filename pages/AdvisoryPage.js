// Real Estate Advisor page (opened from the booking with ?source=booking)
import { safeClick } from './helpers.js';

export class AdvisoryPage {
  constructor(page) {
    this.page = page;

    // Blue info banner: "You're completing a financing requirement for booking 24309. ..."
    this.bookingInfoBanner = page.getByText(/completing a financing requirement for booking \d+/);

    // Dropdowns (ng-select inside each form control)
    this.employmentTypeDropdown = page.locator('[formcontrolname="type_of_work"] ng-select');
    this.salaryBankDropdown = page.locator('[formcontrolname="bank_id"] ng-select');

    // Number fields. The inputs have no linked labels, so we use formcontrolname.
    // NOTE: on pre-prod the label "Value of down payment" is bound to personal_savings
    // and the label "Total financial savings" is bound to down_payment_amount.
    // We name the fields by the label the user sees on screen.
    this.basicSalaryInput = page.locator('input[formcontrolname="monthly_salary"]');
    this.housingAllowanceInput = page.locator('input[formcontrolname="home_allowance"]');
    this.otherAllowanceInput = page.locator('input[formcontrolname="additional_income"]');
    this.downPaymentInput = page.locator('input[formcontrolname="personal_savings"]');
    this.totalSavingsInput = page.locator('input[formcontrolname="down_payment_amount"]');
    this.monthlyCommitmentInput = page.locator('input[formcontrolname="monthly_obligations"]');
    this.commitmentDurationInput = page.locator('input[formcontrolname="num_months_remaining"]');

    // Product type cards: the selected card has the "active" class
    this.selectedProductType = page.locator('.product-type-box.active');

    this.certifyCheckbox = page.locator('input[formcontrolname="terms"]');
    this.backToBookingButton = page.getByRole('button', { name: 'Back to booking' });
    this.submitButton = page.getByRole('button', { name: 'Submit', exact: true });
  }

  async waitForPage() {
    await this.page.waitForURL(/\/financial-advisory\?source=booking/, { timeout: 60000 });
    await this.bookingInfoBanner.waitFor({ state: 'visible', timeout: 60000 });
  }

  // Open an ng-select dropdown and pick an option by its text
  async selectOption(dropdown, optionText) {
    await dropdown.scrollIntoViewIfNeeded();
    await dropdown.click();
    await this.page.getByRole('option', { name: optionText, exact: true }).click();
  }

  // The number fields use an input mask, so we type the digits one by one
  async typeNumber(input, value) {
    await input.scrollIntoViewIfNeeded();
    await input.click();
    await input.pressSequentially(String(value));
  }

  async fillForm(data) {
    await this.selectOption(this.employmentTypeDropdown, data.employmentType);
    await this.selectOption(this.salaryBankDropdown, data.salaryBank);
    await this.typeNumber(this.basicSalaryInput, data.basicSalary);
    await this.typeNumber(this.housingAllowanceInput, data.housingAllowance);
    await this.typeNumber(this.otherAllowanceInput, data.otherAllowance);
    await this.typeNumber(this.downPaymentInput, data.downPayment);
    await this.typeNumber(this.totalSavingsInput, data.totalSavings);
    await this.typeNumber(this.monthlyCommitmentInput, data.monthlyCommitment);
    await this.typeNumber(this.commitmentDurationInput, data.commitmentMonths);
  }

  async acceptCertification() {
    await this.certifyCheckbox.scrollIntoViewIfNeeded();
    await this.certifyCheckbox.check();
  }

  async submit() {
    await safeClick(this.submitButton);
  }
}
