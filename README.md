# Salesforce CRM QA Automation Framework

Playwright + TypeScript automation framework developed for the Salesforce CRM Technical Assessment.

---

## Overview

This project demonstrates a maintainable UI automation framework using:

- Playwright
- TypeScript
- Page Object Model (POM)
- Reusable test data
- Environment-based configuration
- Cached Salesforce authentication using Playwright Storage State
- Assertions and auto-waiting
- HTML reporting
- API response validation

The Salesforce Developer account setup and initial activation are performed once manually. The authenticated browser session is then stored locally and reused by all CRM tests.

---

## Assessment Coverage

### Part A – Salesforce Login

| Scenario | Status |
|-----------|----------|
| Salesforce Developer Signup | ✅ Completed |
| Account Activation / Password Setup | ✅ Completed |
| Initial Salesforce Login | ✅ Completed |
| Cached Authentication (Storage State) | ✅ Completed |
| Authenticated Session Validation | ✅ Completed |

---

### Part B – Lead Creation & Management

| Scenario | Status |
|-----------|----------|
| Navigate to Sales App | ✅ Completed |
| Create Lead with Generated Data | ✅ Completed |
| Save Lead | ✅ Completed |
| Validate Lead ID (18-digit Salesforce ID) | ✅ Completed |
| Validate Lead Details | ✅ Completed |
| Edit Lead | ✅ Completed |
| Update Lead Status | ✅ Completed |
| Validate Updated Status | ✅ Completed |

---

### Lead → Opportunity Conversion

| Scenario | Status |
|-----------|----------|
| Convert Lead | ✅ Completed |
| New Account + New Contact Creation | ✅ Completed |
| Existing Account Selection | ✅ Completed |
| Existing Contact Selection | ✅ Completed |
| Opportunity Creation Validation | ✅ Completed |
| Account Linking Validation | ✅ Completed |
| Contact Linking Validation | ✅ Completed |
| Opportunity Navigation | ✅ Completed |
| Opportunity Stage Validation | ✅ Completed |

---

### API / Response Validation

| Scenario | Status |
|-----------|----------|
| Capture Lead Conversion API Request | ✅ Completed |
| Validate Opportunity ID | ✅ Completed |
| Validate Account ID | ✅ Completed |
| Validate Contact ID | ✅ Completed |
| Validate Conversion Success Flag | ✅ Completed |

#### Example API Response

```json
{
  "accountId": "001gL00001k2iTcQAI",
  "opportunityId": "006gL00000VVSNxQAP",
  "contactId": "003gL000015L5JRQA0",
  "hasError": false
}
```

#### Assertions

```ts
expect(response.accountId).toMatch(/^001/);
expect(response.contactId).toMatch(/^003/);
expect(response.opportunityId).toMatch(/^006/);
expect(response.hasError).toBeFalsy();
```

---

### Negative Scenarios

| Scenario | Status |
|-----------|----------|
| Create Lead without Last Name | ✅ Completed |
| Required Field Validation Message | ✅ Completed |
| Duplicate Lead Email Detection | ⚠️ Environment Dependent |

#### Notes

Salesforce Duplicate Rules are not enabled by default in the Developer Edition Org used for this assessment.

Duplicate Email validation was investigated and verified. Since the environment allows duplicate Lead creation, this scenario was documented but not enforced as a deterministic automated test.

---

## Project Structure

```text
Mav3rik-typescript/
├── auth/
│   └── setupAuth.ts
│
├── config/
│   └── env.ts
│
├── notes/
│   └── evidence/
│       └── shadow-dom-evidence.png
│
├── pages/
│   ├── BasePage.ts
│   ├── HomePage.ts
│   └── LeadPage.ts
│
├── playwright/
│   └── .auth/
│       └── storageState.json (generated locally, not committed)
│
├── test-data/
│   ├── signupData.ts
│   └── leadData.ts
│
├── tests/
│   ├── auth.spec.ts
│   ├── login.spec.ts
│   ├── salesNavigation.spec.ts
│   ├── signup.spec.ts
│   ├── smoke.spec.ts
│   │
│   └── leads/
│       ├── createLead.spec.ts
│       ├── editLead.spec.ts
│       ├── convertLeadNewAccountNewContact.spec.ts
│       ├── convertLeadExistingAccount.spec.ts
│       ├── convertLeadExisitngcontact.spec.ts
│       └── convertLeadNegative.spec.ts
│
├── utils/
│   └── dataGenerator.ts
│
├── playwright.config.ts
├── package.json
├── tsconfig.json
├── .env.example
└── README.md
```

---

## Prerequisites

- Node.js 20+
- npm
- Git

Verify installation:

```bash
node -v
npm -v
git --version
```

---

## Installation

```bash
git clone <repository-url>
cd <repository-name>

npm install
npx playwright install
```

---

## Environment Configuration

Create a local `.env` file:

```env
SALESFORCE_LOGIN_URL=https://login.salesforce.com
SALESFORCE_SIGNUP_URL=https://developer.salesforce.com/signup

SALESFORCE_USERNAME=your-username
SALESFORCE_PASSWORD=your-password

IMAP_HOST=
IMAP_PORT=993
IMAP_USER=
IMAP_PASSWORD=
```

> Never commit your `.env` file.

---

## Authentication Setup

The framework uses a Playwright authentication bootstrap script to generate a reusable Salesforce session.

### File

```text
auth/setupAuth.ts
```

### Responsibilities

- Launch Salesforce Login page
- Authenticate using environment variables
- Allow manual completion of Salesforce verification if required
- Validate successful navigation to Salesforce Lightning Experience
- Save authenticated browser state

### Generated File

```text
playwright/.auth/storageState.json
```

### Execute Authentication

```bash
npm run auth
```

After authentication completes successfully, Playwright stores the session and all CRM tests reuse the cached login.

---

## Environment Loader

The framework centralizes configuration through:

```text
config/env.ts
```

### Responsibilities

- Load environment variables
- Centralize Salesforce URLs
- Centralize credentials
- Prevent hardcoded values in tests

### Example

```ts
export const env = {
  salesforce: {
    loginUrl: process.env.SALESFORCE_LOGIN_URL ?? '',
    signupUrl: process.env.SALESFORCE_SIGNUP_URL ?? '',
    username: process.env.SALESFORCE_USERNAME ?? '',
    password: process.env.SALESFORCE_PASSWORD ?? ''
  }
};
```

---

## Running Tests

### Run All Tests

```bash
npx playwright test
```

### Run Lead Tests

```bash
npx playwright test tests/leads
```

### Run Chromium

```bash
npx playwright test --project=chromium
```

### Run WebKit

```bash
npx playwright test --project=webkit
```

### Run a Specific Test

```bash
npx playwright test tests/leads/createLead.spec.ts
```

### Run Headed

```bash
npx playwright test --headed
```

### Run Playwright UI Mode

```bash
npx playwright test --ui
```

---

## Cross-Browser Execution

The framework supports:

- Chromium
- WebKit

Configured through:

```text
playwright.config.ts
```

Execution is parallelized through Playwright projects.

---

## Test Reporting

### HTML Reporter

```bash
npx playwright show-report
```

### Report Location

```text
playwright-report/index.html
```

### Additional Artifacts

- Screenshots on failure
- Video on failure
- Trace on failure

Configured through:

```ts
screenshot: 'only-on-failure'
video: 'retain-on-failure'
trace: 'retain-on-failure'
```

---

## Lead ID Validation

The assessment requires validation that Salesforce generates a valid Lead ID.

### Validation Checks

- Lead ID exists
- Lead ID length equals 18 characters
- Lead ID is alphanumeric

### Example

```ts
expect(leadId).toMatch(/^[a-zA-Z0-9]{18}$/);
```

---

## Test Data Strategy

Test data is generated dynamically during execution to avoid collisions across multiple runs.

### Utility

```text
utils/dataGenerator.ts
```

### Example

```ts
export function generateUniqueValue(prefix: string): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);

  return `${prefix}-${timestamp}-${random}`;
}
```

### Generated Values

- First Name
- Last Name
- Company
- Email
- Phone Number
- Mobile Number

### Benefits

- Parallel-safe execution
- No manual cleanup required
- Reduced data collisions

---

## API Discovery Notes

During Lead Conversion Salesforce invokes:

```text
LeadConvertDesktopController/ACTION$convertLeadServer
```

### Observed Successful Response

```json
{
  "accountId": "001gL00001k2iTcQAI",
  "opportunityId": "006gL00000VVSNxQAP",
  "contactId": "003gL000015L5JRQA0",
  "hasError": false
}
```

### Assertions

```ts
expect(response.accountId).toMatch(/^001/);
expect(response.contactId).toMatch(/^003/);
expect(response.opportunityId).toMatch(/^006/);
expect(response.hasError).toBeFalsy();
```

---

## Salesforce Object Prefixes

| Object | Prefix |
|----------|----------|
| Account | 001 |
| Contact | 003 |
| Opportunity | 006 |
| Lead | 00Q |

---

## Part C – Dynamic Lightning Component Evidence

### Screenshot Location

```text
notes/evidence/shadow-dom-evidence.png
```

### Problem

Salesforce Lightning components generate dynamic runtime classes and nested DOM structures which are unstable for traditional CSS selectors.

Example:

```html
<button class="slds-button slds-button_neutral">
```

These classes may change between releases or component render cycles.

### Locator Strategy Used

```ts
await page.getByRole('button', {
  name: 'Select Converted Status'
}).click();
```

### Why This Is Stable

The locator uses Playwright accessibility selectors based on semantic roles and visible text instead of dynamically generated Salesforce Lightning CSS classes. This approach remains stable even when Lightning components are re-rendered or internal DOM structures change.

---

## Part C – Handling Salesforce Email Verification

### Approach

The framework uses Playwright Storage State to cache authenticated Salesforce sessions.

After successful authentication:

```ts
await context.storageState({
  path: 'playwright/.auth/storageState.json'
});
```

Subsequent executions reuse the cached session and bypass repeated login.

### Session Expiration Handling

The framework does not assume the cached session is permanently valid.

If:

- Storage State expires
- Salesforce invalidates the session
- Password changes
- Security policies change

Run:

```bash
npm run auth
```

A fresh `storageState.json` file will be generated.

---

## Security & Practical Trade-Offs

### Email API Retrieval

#### Pros

- Fully automated
- Suitable for CI/CD pipelines

#### Cons

- Requires mailbox credentials
- Additional security considerations
- Increased maintenance

### Storage State Approach (Chosen)

#### Pros

- Simple implementation
- Fast execution
- No mailbox integration required
- Easy to regenerate

#### Cons

- Session must occasionally be refreshed

For this assessment, Storage State provides the best balance between maintainability, simplicity, and security.

---

## Current Assessment Status

### Completed

- Playwright Framework Setup
- TypeScript Configuration
- Environment Configuration
- Salesforce Signup
- Authentication Setup
- Cached Login
- Sales App Navigation
- Lead Creation
- Lead Validation
- Lead Editing
- Lead Status Update
- Lead Conversion
- Existing Account Validation
- Existing Contact Validation
- Opportunity Validation
- API Response Validation
- Dynamic Lightning Component Evidence
- Storage State Authentication Strategy

### Pending

- Optional automated email verification integration

---

## Security

The following files are excluded from source control:

```gitignore
.env
playwright/.auth/
storageState.json
playwright-report/
test-results/
node_modules/
```

Credentials, session tokens, and verification codes are never hardcoded in source files.

---

## Recommended Execution Flow

```text
1. npm install
      ↓
2. npx playwright install
      ↓
3. Configure .env
      ↓
4. Activate Salesforce account manually
      ↓
5. npm run auth
      ↓
6. Generate storageState.json
      ↓
7. Run CRM tests
      ↓
8. Review Playwright Report
      ↓
9. Commit and Push
```

---

## Author

**Jammel Milan**  
Sr. QA Automation Engineer

GovTech Salesforce CRM QA Automation Assessment

---

### Built With

- Playwright
- TypeScript
- Salesforce Lightning
- Page Object Model (POM)
- API Validation