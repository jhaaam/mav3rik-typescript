SALESFORCE CRM QA AUTOMATION FRAMEWORK

Playwright + TypeScript automation framework for the Salesforce CRM
technical assessment.

OVERVIEW
This project demonstrates a maintainable UI automation framework using:

- Playwright
- TypeScript
- Page Object Model (POM)
- Reusable test data
- Environment-based configuration
- Cached Salesforce authentication with Playwright storageState
- Assertions and auto-waiting
- HTML reporting

The Salesforce Developer account setup and first-time activation are performed once manually. The authenticated browser session is then stored locally and reused by CRM tests.

ASSESSMENT COVERAGE

PART A – SALESFORCE LOGIN
Scenario	                                                        Status
Salesforce Developer Signup	                                          ✅ Completed
Account Activation / Password Setup	                            ✅ Completed
Initial Salesforce Login	                                          ✅ Completed
Cached Authentication (storageState)	                            ✅ Completed
Authenticated Session Validation	                                   ✅ Completed

PART B - LEAD CREATION & MANAGEMENT
Scenario                                                              Status
Navigate to Sales App	                                          ✅ Completed
Create Lead with Generated Data	                                   ✅ Completed
Save Lead	                                                        ✅ Completed
Validate Lead ID (18-digit Salesforce ID)                      	✅ Completed
Validate Lead Details	                                          ✅ Completed
Edit Lead	                                                        ✅ Completed
Update Lead Status	                                                 ✅ Completed
Validate Updated Status	                                          ✅ Completed

LEAD → OPPORTUNITY CONVERSION
Scenario	                                                        Status
Convert Lead	                                                        ✅ Completed
New Account + New Contact	                                          ✅ Completed
Existing Account Selection                                     	✅ Completed
Existing Contact Selection	                                          ✅ Completed
Opportunity Creation Validation                                	✅ Completed
Account Linking Validation	                                          ✅ Completed
Contact Linking Validation	                                          ✅ Completed
Opportunity Navigation	                                          ✅ Completed
Opportunity Stage Validation                                   	✅ Completed

API / RESPONSE VALIDATION
Scenario	                                                        Status
Capture Lead Conversion API Request	                            ✅ Completed
Validate Opportunity ID	                                          ✅ Completed
Validate Account ID                                            	✅ Completed
Validate Contact ID	                                                 ✅ Completed
Validate Conversion Success Flag	                                   ✅ Completed

Example API Response:

{
  "accountId": "001gL00001k2iTcQAI",
  "opportunityId": "006gL00000VVSNxQAP",
  "contactId": "003gL000015L5JRQA0",
  "hasError": false
}

Assertions:

expect(response.accountId).toMatch(/^001/);
expect(response.contactId).toMatch(/^003/);
expect(response.opportunityId).toMatch(/^006/);
expect(response.hasError).toBeFalsy();
Negative Scenarios
Scenario	Status
Create Lead without Last Name	✅ Completed
Required Field Validation Message	✅ Completed
Duplicate Lead Email Detection	⚠️ Environment Dependent

Notes

Salesforce Duplicate Rules are not enabled by default in the Developer Edition Org used for this assessment.
Duplicate Email validation was investigated and verified. Since the environment allows duplicate Lead creation, this scenario was documented but not enforced as a deterministic automated test.

Mav3rik-typescript/
│ 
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
│ ├── BasePage.ts 
│ ├── HomePage.ts 
│ └── LeadPage.ts 
│ 
├── playwright/.auth/ 
│   └── storageState.json 
│ 
├── test-data/ 
│ ├── signupData.ts 
│ └── leadData.ts 
│ 
├── tests/ 
│ ├── auth.spec.ts 
│ ├── login.spec.ts 
│ ├── salesNavigation.spec.ts 
│ ├── signup.spec.ts 
│ ├── smoke.spec.ts 
│ │ 
│ └── leads/ 
│      ├── createLead.spec.ts 
│      ├── editLead.spec.ts 
│      ├── convertLeadNewAccountNewContact.spec.ts 
│      ├── convertLeadExistingAccount.spec.ts 
│      ├── convertLeadExisitngcontact.spec.ts 
│      └── convertLeadNegative.spec.ts 
│ 
├── utils/ 
│   └── dataGenerator.ts 
│ 
├── playwright.config.ts 
├── package.json 
├── tsconfig.json 
├── .env 
└── README.md

PREREQUISITES
- Node.js 20+
- npm
- Git

Verify installation:
- node -v
- npm -v
- git --version

INSTALLATION
- git clone <repository-url>
- cd <repository-name>

- npm install
- npx playwright install

ENVIRONMENT CONFIGURATION

Create a local .env file:

SALESFORCE_LOGIN_URL=https://login.salesforce.com
SALESFORCE_SIGNUP_URL=https://developer.salesforce.com/signup

SALESFORCE_USERNAME=your-username
SALESFORCE_PASSWORD=your-password

IMAP_HOST=
IMAP_PORT=993
IMAP_USER=
IMAP_PASSWORD=

Never commit .env.

AUTHENTICATION SETUP
The framework uses a Playwright authentication bootstrap script to generate a reusable Salesforce session.

File:

auth/setupAuth.ts

RESPONSIBILITIES:

- Launch Salesforce Login page
- Authenticate using environment variables
- Allow manual completion of Salesforce verification if required
- Validate successful navigation to Salesforce Lightning Experience
- Save authenticated browser state

GENERATED FILE:

playwright/.auth/storageState.json

EXECUTION:

npm run auth

After authentication is completed successfully, Playwright stores the session and all CRM tests reuse the cached login.

ENVIRONMENT LOADER

The framework centralizes configuration through:

config/env.ts

RESPONSIBILITIES:

- Load environment variables
- Centralize Salesforce URLs
- Centralize credentials
- Prevent hardcoded values in tests

Example:

export const env = {
  salesforce: {
    loginUrl: process.env.SALESFORCE_LOGIN_URL ?? '',
    signupUrl: process.env.SALESFORCE_SIGNUP_URL ?? '',
    username: process.env.SALESFORCE_USERNAME ?? '',
    password: process.env.SALESFORCE_PASSWORD ?? ''
  }
};


RUNNING TESTS

Run all tests:
- npx playwright test

Run Lead tests:
- npx playwright test tests/leads

Run Chromium:
- npx playwright test --project=chromium

Run WebKit:
- npx playwright test --project=webkit

Run a specific test:
- npx playwright test tests/leads/createLead.spec.ts

Run headed:
- npx playwright test --headed

Run Playwright UI:
- npx playwright test --ui

CROSS-BROWSER EXECUTION 
The framework supports:

Chromium
WebKit

Configured in:
- playwright.config.ts

Execution is parallelized through Playwright projects.


TEST REPORTING
HTML Reporter:
- npx playwright show-report

Report Location:
- playwright-report/index.html

Additional artifacts:
- Screenshots on failure
- Video on failure
- Trace on failure

Configured through:

screenshot: 'only-on-failure'
video: 'retain-on-failure'
trace: 'retain-on-failure'

LEAD ID VALIDATION
The assessment requires validation that Salesforce generates a valid Lead ID.

Validation checks:

- Lead ID exists
- Lead ID length equals 18 characters
- Lead ID is alphanumeric

Example:
expect(leadId).toMatch(/^[a-zA-Z0-9]{18}$/);

TEST DATA STRATEGY
Test data is generated dynamically during execution to avoid collisions across multiple runs.

Utility:
- utils/dataGenerator.ts

Example:
export function generateUniqueValue(prefix: string): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `${prefix}-${timestamp}-${random}`;
}

Generated values include:
- First Name
- Last Name
- Company
- Email
- Phone Number
- Mobile Number

Benefits:
- Parallel-safe execution
- No manual cleanup required
- Reduced data collisions

API DISCOVERY NOTES
During Lead Conversion Salesforce invokes:

LeadConvertDesktopController/ACTION$convertLeadServer

OBSERVED SUCCESSFUL RESPONSE:

{
  "accountId": "001gL00001k2iTcQAI",
  "opportunityId": "006gL00000VVSNxQAP",
  "contactId": "003gL000015L5JRQA0",
  "hasError": false
}

ASSERTIONS:

expect(response.accountId).toMatch(/^001/);
expect(response.contactId).toMatch(/^003/);
expect(response.opportunityId).toMatch(/^006/);
expect(response.hasError).toBeFalsy();

SALESFORCE OBJECT PREFIXES

Object	                     Prefix
Account	              001
Contact	              003
Opportunity	              006
Lead	                     00Q


PART C -DYNAMIC LIGHTNING COMPONENT EVIDENCE

SCREENSHOT LOCATION:
- notes/evidence/shadow-dom-evidence.png

PROBLEM
Salesforce Lightning components generate dynamic runtime classes and nested DOM structures which are unstable for traditional CSS selectors.

Example:
<button class="slds-button slds-button_neutral">

These classes may change between releases or component render cycles.

LOCATOR STRATEGY USED
await page.getByRole('button', {name: 'Select Converted Status'}).click();

WHY THIS IS STABLE
The locator uses Playwright accessibility selectors based on semantic roles and visible text instead of dynamically generated Salesforce Lightning CSS classes. This approach remains stable even when Lightning components are re-rendered or internal DOM structures change.


PART C - HANDLING SALESFORCE EMAIL VERIFICATION

APPROACH
The framework uses Playwright Storage State to cache authenticated Salesforce sessions.

After successful authentication:

await context.storageState({path: 'playwright/.auth/storageState.json'});

Subsequent executions reuse the cached session and bypass repeated login.

SESSION EXPIRATION HANDLING
The framework does not assume the cached session is permanently valid.

If:
- Storage State expires
- Salesforce invalidates the session
- Password changes
- Security policies change

the authentication bootstrap script can be executed again:
- npm run auth

A fresh storageState.json is then generated.

SECURITY & PRACTICAL TRADE-OFFS

Email API Retrieval

Pros:
- Fully automated
- Suitable for CI/CD pipelines

Cons:
- Requires mailbox credentials
- Additional security considerations
- Increased maintenance

STORAGE STATE APPROACH (CHOSEN)

Pros:
- Simple implementation
- Fast execution
- No mailbox integration required
- Easy to regenerate

Cons:
- Session must occasionally be refreshed

For this assessment, Storage State provides the best balance between maintainability, simplicity, and security.


CURRENT ASSESSMENT STATUS

COMPLETED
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

PENDING
- Optional automated email verification integration

SECURITY
The following files are excluded from source control:

- .env
- playwright/.auth/
- storageState.json
- playwright-report/
- test-results/
- node_modules/

Credentials, session tokens, and verification codes are never hardcoded in source files.

Recommended Execution Flow
1. npm install
        |
2. npx playwright install
        |
3. Configure .env
        |
4. Activate Salesforce account manually
        |
5. npm run auth
        |
6. Generate storageState.json
        |
7. Run CRM tests
        |
8. Review Playwright Report
        |
9. Commit and Push


# Author
**Jammel Milan**
SR. QA Automation Engineer

GovTech Salesforce CRM QA Automation Assessment

Built with:
- Playwright
- TypeScript
- Salesforce Lightning
- Page Object Model (POM)
- API Validation