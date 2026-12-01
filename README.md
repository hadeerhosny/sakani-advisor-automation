# Sakani Advisor Automation

Playwright (JavaScript) tests for **SAK-40 – Real Estate Advisor from the booking** on Sakani pre-prod
(`https://pre-sakani.housingapps.sa`).

## What is covered

| Spec | What it checks |
|------|----------------|
| `tests/login.spec.js` | Login with an eligible test user |
| `tests/msg005.spec.js` | Payment method step: Lending shows MSG005 + "Complete requirements" (SAK-TC-1225); Cash hides MSG005 and shows the Payment Schedule (SAK-TC-1228) |
| `tests/full-cycle.spec.js` | Full journey: Lending > MSG005 > Real Estate Advisor form > Financial recommendation popup > Back to booking > green banner > View Financial recommendation (SAK-TC-1225, 1231, 1232, 1233, 1234, 1240) |

The tests never click **Save&continue**, so the booking stays at the payment method step and never moves to Sign contract.

## Requirements

- Node.js (LTS)
- Google Chrome installed (the config uses `channel: 'chrome'`)
- **VPN connection** – pre-prod is only reachable through the VPN

## Install

```bash
npm install
npx playwright install
```

## Test data

`test-data.js` holds National IDs, so it is git-ignored and must never be committed.

```bash
cp test-data.example.js test-data.js
```

Then fill in the user identifiers in `test-data.js`.

### Test user conditions

- Eligible for housing support
- Has an active booking at the **Select Payment Method** step
- Has **never used** the Real Estate Advisor service

> **`full-cycle.spec.js` consumes the user:** it completes the advisor service, so the same user will not see MSG005 again.
> Put a new user in `users.fullCycle` before every run.

## Run

```bash
# Login
npx playwright test tests/login.spec.js --headed

# MSG005 (Lending / Cash)
npx playwright test tests/msg005.spec.js --headed

# Full cycle (needs a NEW user every run)
npx playwright test tests/full-cycle.spec.js --headed

# Open the HTML report
npx playwright show-report
```
