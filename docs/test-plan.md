
# Software Test Plan
## Seattle Airport Shuttle Fullstack Application

## 1. Application Overview

The Seattle Airport Shuttle application is an existing full-stack
web application that provides information about airport
transportation services and includes an online checkout system.

The application uses HTML, CSS, JavaScript, React, Node.js,
Express, PHP, and Stripe.

Repository:
https://github.com/sstar691969/seattle-airport-shuttle-fullstack

## 2. Test Objectives

- Verify that the application's main functionality works correctly.
- Identify software defects and potential reliability issues.
- Verify checkout processing and payment response routes.
- Evaluate internal code execution using white-box testing.
- Measure statement, branch, function, and line coverage.
- Verify application behavior with valid and invalid inputs.
- Use AI-assisted testing to improve test design and coverage.
- Evaluate the overall quality of the application.

## 3. Test Scope

### In Scope

- Website navigation and functionality.
- Shopping cart functionality.
- Checkout request processing.
- Payment success and cancellation routes.
- Item and quantity processing.
- Input validation and error handling.
- Manual and automated static testing.
- Black-box testing.
- White-box testing.

### Out of Scope

- Real financial transactions.
- Production deployment testing.
- Large-scale performance and load testing.
- Comprehensive security and penetration testing.
- Internal implementation of third-party Stripe services.

## 4. Test Environment and Tools

| Component | Tool |
|---|---|
| Development environment | Visual Studio Code |
| Backend runtime | Node.js |
| Backend framework | Express |
| Frontend | React, HTML, CSS, JavaScript |
| Automated testing | Jest and Supertest |
| Code coverage | Jest Coverage |
| Browser testing | Google Chrome |
| Version control | Git and GitHub |
| AI assistance | ChatGPT |
| Payment testing | Mocked Stripe API |

Testing will be performed in a local development environment.
Test data and mocked payment services will be used to avoid
processing real financial transactions.

## 5. Test Approach

### 5.1 Static Testing

Manual source-code reviews and automated static analysis will
be performed to identify coding errors, maintainability issues,
and potential defects without executing the application.

Findings, recommended corrections, and final statuses will
be documented.

### 5.2 Black-Box Testing

Black-box testing will evaluate application functionality
without relying on its internal source code.

At least two black-box testing techniques will be applied,
with a minimum of six documented test cases.

Each test case will include expected results, actual results,
and pass or fail status.

### 5.3 White-Box Testing

White-box testing will examine the internal logic of the
application, focusing on the backend server.js file.

The following techniques will be applied:

- Statement testing: Execute selected executable statements.
- Branch testing: Exercise different decision outcomes.
- Loop testing: Verify item processing with zero, one,
  and multiple items where applicable.

Jest and Supertest will be used to create and execute
at least four automated test cases.

The Stripe API will be mocked to prevent real payment
transactions.

A code coverage report will be generated to measure
statement, branch, function, and line coverage.

### 5.4 Defect Management

Defects discovered during testing will be documented with
unique defect IDs, reproduction steps, expected results,
actual results, severity, priority, and status.

Defects will be corrected where appropriate and retested
to verify the corrections.

At least two defect reports will be created.

### 5.5 AI-Assisted Testing

ChatGPT will be used to support three focused testing
activities:

1. Reviewing the test plan and identifying missing scenarios.
2. Designing white-box automated test cases based on
   existing source code.
3. Analyzing code coverage results and identifying
   additional testing opportunities.

All AI-generated suggestions will be manually reviewed
and verified before implementation.

The complete prompts, context, responses, and accepted,
revised, or rejected suggestions will be documented.

## 6. Risks and Mitigation

| Risk | Mitigation |
|---|---|
| Accidental real payment processing | Mock Stripe API calls |
| Missing or incompatible dependencies | Install and verify required dependencies |
| Incomplete code coverage | Review coverage reports and add targeted tests |
| Invalid checkout input | Include negative test scenarios |
| Git merge conflicts | Use separate branches and pull requests |
| Incorrect AI-generated tests | Review and execute generated tests manually |
| Limited project time | Prioritize critical application functionality |
| Application configuration issues | Verify the local environment before testing |

## 7. Entry and Exit Criteria

### 7.1 Entry Criteria

Testing can begin when:

- The existing application source code is available.
- Both partners have access to the shared GitHub repository.
- Required dependencies are installed.
- The local testing environment is configured.
- The application can run locally.
- Testing responsibilities are assigned.
- The test plan is prepared.

### 7.2 Exit Criteria

Testing will be considered complete when:

- Manual and automated static testing are documented.
- At least six black-box test cases are executed.
- At least two black-box testing techniques are applied.
- At least four automated white-box tests are executed.
- Statement, branch, and applicable loop testing are documented.
- A code coverage report is generated.
- At least two defect reports are completed.
- Three focused AI-assisted testing activities are documented.
- Defect corrections are retested where applicable.
- Unresolved defects and testing limitations are documented.
- Both partners contribute commits and pull requests.
- Presentation and demonstration materials are completed.

The proposed coverage goal is at least 80% statement
coverage and 80% branch coverage for the selected backend
source code.

Any uncovered code and unmet coverage goals will be
documented in the final testing report.

## 8. Test Deliverables

The following deliverables will be included in the
shared GitHub repository:

- Software test plan.
- Static testing documentation.
- Black-box test cases and results.
- White-box testing documentation.
- Automated test files.
- Code coverage report.
- Defect reports.
- AI-assisted testing documentation.
- Presentation slides.
- Partner contribution summary.
- GitHub commits and pull requests.

## 9. Team Responsibilities

### Partner 1

- Test planning.
- White-box testing.
- Automated test development.
- Code coverage reporting.
- AI-assisted testing documentation.
- Presentation and demonstration.

### Partner 2

- Manual and automated static testing.
- Black-box testing.
- Defect management.
- Presentation and demonstration.

### Shared Responsibilities

- Reviewing testing results.
- Correcting and retesting defects.
- Maintaining the shared GitHub repository.
- Reviewing pull requests.
- Preparing the final presentation.
- Evaluating the overall quality of the application.
