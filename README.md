# NopCommerce Automation Project

## 🚀 Overview

This repository contains end-to-end (E2E) tests for the nopCommerce demo store using Cypress.

Primary test coverage:

* Homepage validation
* User registration (Sign up)
* User login (Sign in)

> Note: The public demo site ([https://demo.nopcommerce.com](https://demo.nopcommerce.com)) may be protected by Cloudflare/WAF. When Cloudflare presents challenges (CAPTCHA, JS challenge), automated test runs can be blocked or flaky. For reliable CI and local runs, we recommend running tests against a local or staging instance that does not have Cloudflare enabled.

## 🧰 Tech stack & reporter

* Cypress (tests live in the `cypress/` folder)
* `cypress-mochawesome-reporter` for HTML test reports
* `@faker-js/faker` for test data (fixtures)
* Project structure: Page Object Model (POM) + components, locators, fixtures

## ⚠️ Cloudflare (WAF) considerations

* The public demo instance may return bot/challenge pages that break automated flows.
* Recommendation: host a private/local instance of nopCommerce for CI or set `baseUrl` to a staging instance without WAF.

### Example: running tests with different environments

```bash
# Run against the public demo site (may be blocked by Cloudflare)
npx cypress run --env baseUrl=https://demo.nopcommerce.com --reporter cypress-mochawesome-reporter

# Recommended: run against a local instance
npx cypress run --env baseUrl=http://localhost --reporter cypress-mochawesome-reporter
```

Or via `package.json` scripts:

```json
"scripts": {
    "cypress:run:demo": "cypress run --env baseUrl=https://demo.nopcommerce.com --reporter cypress-mochawesome-reporter",
    "cypress:run:local": "cypress run --env baseUrl=http://localhost --reporter cypress-mochawesome-reporter"
}
```

Then execute:

```bash
npm run cypress:run:demo
npm run cypress:run:local
```

## 📦 Quick install & run (macOS / zsh)

1. Install dependencies:

```bash
npm ci
```

2. Open the Cypress interactive runner:

```bash
npm run cypress:open
```

3. Run headless and generate mochawesome report:

```bash
npm run cypress:run
```

## 🔧 Environment variables & configuration

* `baseUrl` — base URL used by tests. `cypress.config.js` defaults to `https://demo.nopcommerce.com`, but you can override this for local/staging runs with `--env baseUrl=<url>`.
* Test-specific values such as `homePageTitle` and `headerLogoUrl` are in `cypress.env.json`. You can override these with environment variables or a custom env file.

## 📁 Test reports

* Mochawesome reports are generated when running `npm run cypress:run`. Depending on reporter config, output may be in `reports/` or the reporter's default folder.
