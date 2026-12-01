// EXAMPLE FILE - copy it to test-data.js and fill in the user identifiers:
//   cp test-data.example.js test-data.js
// test-data.js is git-ignored because it holds National IDs. Never commit it.

// Test users data used by the tests
// Put the user's National ID or email between the quotes ' '
export const users = {
  // Eligible user, any state (used for the login test)
  eligible: '',

  // Eligible user with an active booking still at "Select Payment Method",
  // and who never used the Real Estate Advisor service (used by msg005.spec.js)
  eligibleWithBooking: '',

  // Same conditions as eligibleWithBooking, used by full-cycle.spec.js
  // The full cycle completes the advisor service, so use a NEW user for every run
  fullCycle:'',
};

// Data typed in the Real Estate Advisor form
export const advisoryForm = {
  employmentType: 'Civilian government sector',
  salaryBank: 'Bank Albilad',
  basicSalary: 15000,
  housingAllowance: 3000,
  otherAllowance: 1000,
  downPayment: 50000,
  totalSavings: 100000,
  monthlyCommitment: 2000,
  commitmentMonths: 24,
};
