// Shared helpers used by the page classes

// Click an element only if it shows up within the timeout
export async function clickIfVisible(locator, timeout = 5000) {
  try {
    await locator.waitFor({ state: 'visible', timeout });
    await locator.click();
  } catch {
    // Element did not appear, continue normally
  }
}

// Some Sakani buttons are covered by the sticky header or the booking steps panel,
// so a normal mouse click is blocked. We try a normal click first,
// and if it is blocked we fire the click event directly on the element.
export async function safeClick(locator) {
  await locator.waitFor({ state: 'visible', timeout: 60000 });
  await locator.scrollIntoViewIfNeeded();
  try {
    await locator.click({ timeout: 10000 });
  } catch {
    await locator.dispatchEvent('click');
  }
}
