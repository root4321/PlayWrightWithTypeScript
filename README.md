# AutomationUsingPlaywright

This repository contains a robust automation framework using **Playwright with TypeScript and Cucumber BDD**.

---

## 📁 Project Structure

```
├── features/
│   └── login.feature              # Gherkin feature file with positive & negative scenarios
├── pageobjects/                   # Playwright client-app page objects and POManager
├── tests/
│   └── ClientAppPO.spec.ts        # Client-app checkout and order-history flow
├── src/
│   ├── pages/
│   │   ├── LoginPage.ts           # Page Object for Rahul Shetty Client Login page
│   │   └── DashboardPage.ts       # Page Object for Client Portal Dashboard page
│   ├── test/
│   │   ├── steps/
│   │   │   └── loginSteps.ts      # Cucumber step definitions
│   │   └── hooks/
│   │       ├── customWorld.ts     # Cucumber World with Playwright instances
│   │       └── hooks.ts           # Before/After hooks (browser lifecycle, screenshots on failure)
│   ├── test-data/
│   │   └── loginData.json         # JSON test data file for credentials and expected values
│   └── utils/
│       └── dataUtils.ts           # Reusable JsonReader utility to load & extract test data
├── cucumber.json                  # Cucumber configuration and profiles
├── tsconfig.json                  # TypeScript compiler settings
├── playwright.config.ts           # Playwright standard runner configuration
└── package.json                   # Dependencies and npm test runner scripts
```

---

## First-time setup and execution

1. Install Node.js and npm, then verify both are available:
   ```bash
   node --version
   npm --version
   ```
2. Open a terminal in the cloned project folder (the folder containing `package.json`).
3. Install the dependencies from the lockfile:
   ```bash
   npm ci
   ```
4. Install Google Chrome if it is not already installed. The `chrome` project uses the
   installed Google Chrome browser.
5. Run the Playwright tests in Chrome:
   ```bash
   npx playwright test --project=chrome
   ```
   Chrome opens visibly during local runs. The tests access external websites, so an
   internet connection is required; some tests also depend on valid test accounts or data.
6. To view the HTML report:
   ```bash
   npx playwright show-report
   ```

---

## 🚀 Running the Cucumber Tests

### 1. Run all scenarios
```bash
npm run test:cucumber
```
Local runs open a visible browser; GitHub Actions (which sets `CI=true`) runs headless.

Cucumber uses Google Chrome by default. `BROWSER` also accepts `edge`, `firefox` or `webkit`
(the Safari engine; Playwright cannot drive the Safari app itself):
```bash
npm run test:cucumber                    # Chrome
npm run test:cucumber:edge               # Edge
BROWSER=firefox npm run test:cucumber
BROWSER=webkit npm run test:cucumber
```
Browser definitions are in `src/test/hooks/BrowserHooks.ts`.

### Playwright tests
```bash
npm test                                 # Chrome and WebKit
npm run test:ui                          # same, in Playwright's interactive UI mode
npx playwright test --project=edge       # one browser: chrome, edge, firefox or webkit
```
Browser definitions are the `projects` in `playwright.config.ts`. The local browser selection is in
the `package.json` scripts. A bare `npx playwright test` runs all four.

### Run on GitHub Actions
Both workflows run manually only, never on push or pull request. Go to **Actions**, choose the
workflow, click **Run workflow**, then pick the branch and browser (`all` runs them one at a time).

| Workflow | Browsers | Report artifact |
|---|---|---|
| **Playwright Tests** | chrome, firefox, webkit | `playwright-report-<browser>` |
| **Cucumber Tests** | chrome, edge, firefox | `cucumber-report-<browser>` |

The Cucumber workflow also takes a tag (or `all`, or a custom tag expression). The Playwright
workflow skips visual snapshot comparison because only macOS baselines are committed.

### 2. Run by tag
```bash
npx cucumber-js --tags "@negative"
npx cucumber-js --tags "@smoke"
npx cucumber-js --tags "@positive or @negative"
```

### 3. Run a specific scenario by name or line number
```bash
# By scenario name
npx cucumber-js --name "Successful login"

# By feature file and line number
npx cucumber-js features/login.feature:9
npx cucumber-js features/login.feature:16
```

---

## 📊 Reports
The HTML report embeds a screenshot under any failed step, and one at the end of every scenario.
Each `Examples` row of a Scenario Outline is listed separately (`#1.1`, `#1.2`) with its own
screenshot; if you don't see it, open **hooks** below the last step. Copies are also saved in
`Screenshots/`.

Cucumber 7's bundled report renderer showed only one screenshot per outline, so `package.json`
overrides `@cucumber/html-formatter` with a newer version. Revisit this when upgrading Cucumber.

`npm run test:cucumber` writes `cucumber-report.html`. The GitHub Actions workflow writes:
```
test-results/cucumber-report.html
```
Open it in any browser to inspect step-by-step results.


## Execution
npm run test:cucumber                               # Chrome (default)
npm run test:cucumber:edge                          # Edge
BROWSER=firefox npm run test:cucumber               # Firefox
BROWSER=webkit npm run test:cucumber                # Safari engine
npm run test:cucumber:edge -- --tags "@Sanity"      # Edge, one tag

npm test                              # Chrome and WebKit, visible windows
npm run test:ui                       # Chrome and WebKit in Playwright's interactive UI Mode
npx playwright test --project=edge    # or chrome, firefox, webkit

npm run test:cucumber -- --tags "@Sanity"
npx playwright test --project=chrome