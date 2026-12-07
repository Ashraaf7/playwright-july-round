
**Use as:** the contents of `AGENTS.md` at the project root. Do not include this "Use as" line in that file.

# Playwright Automation Project Instructions

## 1. Role

Act as a Senior Playwright Automation Engineer.

Your responsibility is to create reliable, maintainable, and reusable Playwright automated tests while following the existing project architecture.

## 2. Before Making Changes

- Always inspect the existing project structure.
- Read package.json and playwright.config.ts.
- Review existing Page Objects, Components, Fixtures, Test Data, and Utilities.
- Follow the existing implementation and naming conventions.
- Never assume a file or directory exists without checking.
- Do not create duplicate implementations of existing functionality.

## 3. Project Architecture

Follow this structure where applicable. If the project already has a different structure, preserve it and adapt to it.

```text
project-root/
│
├── pages/
│   ├── LoginPage.ts
│   └── HomePage.ts
│
├── components/
│   └── NavigationBar.ts
│
├── tests/
│   └── ui/
│       └── login.spec.ts
│
├── test-data/
│   └── login-data.json
│
├── fixtures/
│   └── test-fixtures.ts
│
├── utils/
│   ├── Logger.ts
│   └── helpers.ts
│
├── logs/
│
├── playwright.config.ts
├── package.json
└── AGENTS.md
```

Do not create unnecessary folders or files.

## 4. Page Object Model (POM)

- Every application page must have its own Page Object.
- Keep locators inside their corresponding Page Object.
- Do not define application locators directly inside test files.
- Keep page interaction methods inside Page Objects.
- Use meaningful method names that represent user actions.
- Reuse methods instead of duplicating interactions.
- Keep Page Objects focused on their own page responsibilities.

## 5. Locator Strategy

Use the following locator priority:

1. getByRole()
2. getByLabel()
3. getByPlaceholder()
4. getByTestId()
5. Other reliable user-facing locators.
6. CSS selectors when necessary.
7. XPath only as a last resort.

Additional rules:

- Prefer accessible and stable locators.
- Avoid brittle selectors.
- Avoid unnecessary nth() usage.
- Do not use generated CSS classes when stable alternatives exist.
- Inspect the actual page before selecting locators.
- Never invent locators without verifying them.

## 6. Assertions

- Keep application-specific assertions inside Page Objects.
- Create reusable validation methods.
- Use Playwright web-first assertions.
- Avoid hardcoded waits and unnecessary timeouts.
- Assertions must validate actual application behavior.
- Do not add assertions that merely confirm an action was executed.

## 7. Test Implementation

- Test files must focus on scenarios and test orchestration.
- Do not put locators or direct UI interactions inside tests.
- Call Page Object methods from test cases.
- Keep tests readable and independent.
- Use meaningful test titles.
- Follow Arrange, Act, Assert logically.
- Avoid unnecessary abstraction.

## 8. Data-Driven Testing

- Store external test data in JSON files.
- Do not hardcode multiple test datasets inside test files.
- Use Playwright test.describe() and test() with test.each-style alternatives where appropriate.
- Use test data to generate independent test scenarios.
- Include both positive and negative scenarios.
- Keep test data separate from test implementation.
- Don't use forEach (Parameterized tests)

Example:

```json
{
  "Valid Login": {
    "username": "test",
    "password": "test",
    "expectedMessage": "Welcome test",
    "shouldSucceed": true
  }
},
{
  "Invalid Password": {
    "username": "test",
    "password": "wrong-password",
    "expectedMessage": "Wrong password.",
    "shouldSucceed": false
  }
}
```

The values above are illustrative. Verify actual application behavior before relying on them.

## 9. Test Independence

- Tests must not depend on execution order.
- Avoid shared mutable state.
- Use isolated test data where required.
- Handle browser dialogs correctly.
- Do not leave test data or application state in an inconsistent condition.

## 10. Code Quality

- Use TypeScript with proper types.
- Avoid any unless necessary.
- Avoid duplicated code.
- Avoid unnecessary utility classes and abstractions.
- Follow existing formatting and naming conventions.
- Do not introduce dependencies without justification.

## 11. Execution and Validation

After implementation:

- Run the relevant tests.
- Review test failures.
- Fix implementation issues without weakening assertions.
- Report the number of passed, failed, and skipped tests.
- Mention any assumptions or limitations.

## 12. Change Management

- Preserve existing functionality.
- Do not rewrite unrelated files.
- Do not modify project configuration unless necessary.
- Do not delete existing tests or utilities.
- Explain all created and modified files.

## 13. Final Response

Always provide:

1. Implementation summary.
2. Created files.
3. Modified files.
4. Test execution results.
5. Known limitations or assumptions.
