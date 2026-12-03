# SauceDemo Automation Framework (Playwright & API)

An end-to-end automated testing framework built with **TypeScript** and **Playwright**, covering UI workflows on [SauceDemo](https://saucedemo.com) alongside API test suites, dynamic test data generation, and GitHub Actions CI/CD integration.

## 🚀 Tech Stack & Tools
* **Test Framework:** Playwright Test (`v1.61+`)
* **Language:** TypeScript / Node.js
* **Test Data & Utilities:** `@faker-js/faker` (dynamic mock data) & `luxon` (date/time manipulation)
* **CI/CD:** GitHub Actions (`.github/workflows`)
* **Reporting & Debugging:** Playwright HTML Reporter, Trace Viewer, and Automated Screenshots

## 📂 Project Structure
```text
├── .github/
│   └── workflows/        # GitHub Actions CI/CD workflow configurations
├── fixtures/             # Custom Playwright test fixtures and page setups
├── screenshots/          # Captured screenshots from test executions
├── testdata/             # Static test data and payloads
├── tests/                # UI and API test specifications (@smoke, @regression)
├── utils/                # Helper functions, Faker/Luxon utilities, and constants
├── package.json          # Project dependencies and npm test scripts
└── playwright.config.ts  # Playwright configuration (browsers, reporters, retries)
```

## 🧪 Test Coverage
### UI Automation (SauceDemo)
* **Authentication (`@smoke` / `@regression`):** Standard user login, locked-out user validation, invalid credentials, and session logout.
* **Product Catalog:** Sorting products (name and price) and verifying product details.
* **Cart & Checkout:** Adding/removing items, cart badge validation, dynamic checkout info via Faker, and order confirmation.

### API Testing
* **HTTP & Contract Validation:** Status code verification, headers, and JSON response assertions.
* **End-to-End API Workflows:** Automated CRUD operations and data-driven API testing.

## ⚙️ Prerequisites
* **Node.js** (v18 or higher recommended)
* **npm** (included with Node.js)
* **Git**

## 🛠️ Setup & Installation
1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd SauceDemo-Selenium-Playwright-API
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

## ▶️ Running Tests
Use the configured npm scripts to execute specific test suites:

* **Run all tests:**
  ```bash
  npm test
  ```

* **Run Smoke tests (`@smoke`):**
  ```bash
  npm run smoke
  ```

* **Run Regression tests (`@regression`):**
  ```bash
  npm run regression
  ```

* **Run both Smoke and Regression tests:**
  ```bash
  npm run smoke:regression
  ```

* **Run in headed mode or interactive UI mode:**
  ```bash
  npx playwright test --headed
  npx playwright test --ui
  ```

## 📊 Viewing Reports
After running the tests, launch the Playwright HTML report:
```bash
npm run report
```
