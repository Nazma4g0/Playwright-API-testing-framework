# Playwright API Testing

This repository contains API automation tests using Playwright Test in a TypeScript project.

## Project Structure

- `tests/` - Playwright test files for API validation
- `src/` - Supporting source files and utilities
- `reports/` - Generated reports and test artifacts
- `allure-results/` - Allure test results (ignored by Git)
- `playwright.config.ts` - Playwright configuration file

## Setup

1. Install dependencies:

```bash
npm install
```

2. Ensure Playwright browsers are installed if needed:

```bash
npx playwright install
```

## Run Tests

- Run all Playwright tests:

```bash
npm test
```

- Run API tests (same as `test`):

```bash
npm run api
```

- Run only product tests:

```bash
npm run product
```

- Run only login tests:

```bash
npm run login
```

- Run only users tests:

```bash
npm run users
```

## Reports

- Open the Playwright HTML report:

```bash
npm run html
```

- Generate Allure report:

```bash
npm run allure:generate
```

- Open Allure report:

```bash
npm run allure:open
```

## Notes

- The `allure-results/` directory is ignored in Git using `.gitignore`.
- Keep environment secrets out of repository files and generated results.
