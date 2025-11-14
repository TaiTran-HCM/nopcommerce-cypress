# NopCommerce Automation Project

## 🚀 Overview
This repository contains end-to-end (E2E) tests for the nopCommerce demo store using Cypress.

Primary test coverage:
- Homepage validation
- User registration (Sign up)
- User login (Sign in)

> Note: The public demo site (https://demo.nopcommerce.com) may be protected by Cloudflare/WAF. When Cloudflare presents challenges (CAPTCHA, JS challenge), automated test runs can be blocked or flaky. For reliable CI and local runs, we recommend running tests against a local or staging instance that does not have Cloudflare enabled.

## 🧰 Tech stack & reporter
- Cypress (tests live in the `cypress/` folder)
- `cypress-mochawesome-reporter` for HTML test reports
- `@faker-js/faker` for test data (fixtures)
- Project structure: Page Object Model (POM) + components, locators, fixtures

## ⚠️ Cloudflare (WAF) considerations
- The public demo instance may return bot/challenge pages that break automated flows.
- Recommendation: host a private/local instance of nopCommerce for CI or set `BASE_URL` to a staging instance without WAF.

Example:
```bash
# Run against the public demo (only if not blocked)
BASE_URL=https://demo.nopcommerce.com npm run cypress:run

# Recommended: run against a local instance
BASE_URL=http://localhost npm run cypress:run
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
- `BASE_URL` — base URL used by tests. `cypress.config.js` defaults to `https://demo.nopcommerce.com`, but you should override this for local/staging runs when needed.
- Test-specific values such as `homePageTitle` and `headerLogoUrl` are in `cypress.env.json`. You can override these with environment variables or a custom env file.

## 📁 Test reports
- Mochawesome reports are generated when running `npm run cypress:run`. Depending on reporter config, output may be in `reports/` or the reporter's default folder.