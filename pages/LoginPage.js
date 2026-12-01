// Login page: all login steps in one place

// Click an element only if it shows up within the timeout
async function clickIfVisible(locator, timeout = 5000) {
  try {
    await locator.waitFor({ state: 'visible', timeout });
    await locator.click();
  } catch {
    // Element did not appear, continue normally
  }
}

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.identifierInput = page.getByPlaceholder(/Enter your ID|أدخل معرفك/);
    this.continueButton = page.getByRole('button', { name: /^(Continue|المتابعة)$/ });
    this.cookiesButton = page.getByRole('button', { name: /قبول ملفات تعريف الارتباط|Accept all cookies/ });
    this.nafathModal = page.locator('ngb-modal-window.nafath-modal');
  }

  async open() {
    await this.page.goto('/app/authentication/login', { waitUntil: 'domcontentloaded' });

    // Accept cookies first, the banner blocks the page until accepted
    await clickIfVisible(this.cookiesButton, 30000);

    // Switch the site to English if it opened in Arabic
    await clickIfVisible(this.page.getByRole('button', { name: 'Switch to English' }));

    await this.identifierInput.waitFor({ state: 'visible', timeout: 60000 });
  }

  async login(identifier) {
    if (!identifier) {
      throw new Error('User identifier is empty. Please fill it in test-data.js');
    }

    await this.identifierInput.fill(identifier);
    await this.continueButton.click();

    // Pre-prod shows a Nafath popup with a Continue button (no OTP)
    await this.nafathModal.waitFor({ state: 'visible', timeout: 30000 });
    await this.nafathModal.getByRole('button', { name: /Continue|المتابعة/ }).click();

    // Wait until we leave the authentication pages
    // Pre-prod is slow here, so we give it up to 2 minutes
    await this.page.waitForURL((url) => !url.pathname.includes('/authentication'), {
      timeout: 120000,
      waitUntil: 'domcontentloaded',
    });

    // Accept the updated privacy policy if it appears
    await clickIfVisible(this.page.getByRole('button', { name: /Agree & Continue|موافقة ومتابعة/ }));
  }
}
