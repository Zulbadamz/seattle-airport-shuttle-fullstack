
# AI-Assisted Testing Report
## Seattle Airport Shuttle Fullstack Application

## 1. Introduction

ChatGPT was used to assist with software testing activities
for the Seattle Airport Shuttle Fullstack application.

The purpose of using AI was to improve test planning,
automated test design, and code coverage analysis.

AI-generated recommendations were reviewed against the
existing source code and actual automated testing results.

## 2. AI-01: Test Plan Review

### AI Tool

ChatGPT

### Complete Prompt

Act as a software quality assurance engineer. Review the
test plan for my existing Seattle Airport Shuttle Fullstack
application, which uses React, Node.js, Express, JavaScript,
and Stripe.

The test plan includes objectives, scope, environment,
tools, testing approach, risks, entry and exit criteria,
and deliverables.

My assigned responsibilities are test planning, white-box
testing, and AI-assisted testing. My partner handles
static testing, black-box testing, and defect management.

Identify missing testing scenarios, potential risks,
and improvements to the entry and exit criteria. Focus
on checkout processing, input validation, mocked Stripe
transactions, and measurable coverage goals.

Explain each recommendation and distinguish essential
improvements from optional improvements. Do not invent
testing results.

### Testing Activity Supported

Test planning and risk assessment.

### Context Provided

- Existing Seattle Airport Shuttle application.
- Application technologies and architecture.
- Software test plan.
- Final project requirements.
- Partner responsibilities.
- Checkout processing source code.
- Existing automated testing results.

### Summary of AI Response

The AI recommended:

- Testing empty and missing checkout items.
- Testing single-item and multiple-item checkout requests.
- Mocking Stripe to prevent real financial transactions.
- Simulating Stripe service failures.
- Establishing measurable code coverage goals.
- Retesting corrected defects.
- Preserving initial and final testing evidence.
- Considering additional validation for item IDs and
  quantities.
- Protecting sensitive Stripe credentials.

### How the Response Was Used

The AI recommendations were compared with the existing
test plan, automated test cases, and actual testing
results.

This review helped identify which testing objectives
had already been achieved and which limitations remained.

### Accepted, Revised, or Rejected Recommendations

| Recommendation | Decision | Explanation |
|---|---|---|
| Empty and missing cart testing | Accepted | Verified through WB-05 and WB-06. |
| Single and multiple item testing | Accepted | Verified through WB-03 and WB-04. |
| Mocked Stripe transactions | Accepted | Prevents real financial transactions. |
| Stripe failure simulation | Accepted | Verified through WB-07. |
| Coverage goals | Accepted | Retained the proposed 80% statement and branch coverage goals. |
| Defect retesting | Accepted | All seven tests passed after correction. |
| Testing evidence | Accepted | Screenshots, text logs, and HTML coverage reports were collected. |
| Individual item validation | Deferred | Documented as a remaining testing limitation. |
| Frontend automated testing | Deferred | Outside the selected white-box testing scope. |
| GitHub Actions | Deferred | Not required for the current assignment. |

### Verification

The recommendations were evaluated against actual
automated testing results.

- Initial tests: 5 passed, 2 failed.
- Final tests: 7 passed, 0 failed.
- Final statement coverage: 92.3%.
- Final branch coverage: 83.33%.
- Final function coverage: 80%.
- Final line coverage: 96%.

These results were generated locally using Jest and
were not invented by AI.

### Conclusion

The AI-assisted review helped evaluate the completeness
of the test plan and identify remaining testing limitations.

The existing test plan was retained because its main
objectives and proposed coverage goals were supported
by the actual testing results.


## 3. AI-02: White-Box Test Review

### AI Tool

ChatGPT

### Complete Prompt

Act as a software QA engineer specializing in white-box testing. Review my Seattle Airport Shuttle application's root-level server.js and the seven automated tests in tests/server.test.js that I provided earlier in this conversation.The application uses Node.js, Express, Jest, Supertest, and a mocked Stripe API.My automated test cases are:

- WB-01: Payment success route.
- WB-02: Payment cancellation route.
- WB-03: Checkout with one item.
- WB-04: Checkout with multiple items.
- WB-05: Empty checkout cart.
- WB-06: Missing checkout items.
- WB-07: Simulated Stripe service failure.

Initially, five tests passed and two failed. After adding checkout input validation, all seven tests passed.Review the effectiveness of statement testing, branch testing, loop testing, error-path testing, and Stripe mocking.Identify weaknesses in the test assertions, missing execution paths, and potential improvements. Distinguish essential improvements from optional improvements.Explain whether the existing tests satisfy the assignment's white-box testing requirements. Use the actual source code and test results provided. Do not invent test results or claim to have executed additional tests.

### Testing Activity Supported

White-box test evaluation, automated test review,
and identification of missing execution paths.

### Context Provided

- Original server.js source code.
- Seven automated Jest and Supertest test cases.
- Mocked Stripe API implementation.
- Initial and final automated test results.
- Checkout input validation correction.
- Initial and final code coverage reports.
- Final project white-box testing requirements.

### Summary of AI Response

The AI evaluated the effectiveness of the seven automated
tests and identified the following findings:

- Statement testing successfully exercised most backend
  executable statements.
- Branch testing covered valid and invalid checkout
  validation outcomes.
- Loop testing evaluated zero, one, and multiple iterations
  across the initial and corrected implementations.
- Stripe mocking prevented real financial transactions.
- Error-path testing evaluated invalid checkout requests
  and simulated Stripe service failures.
- Regression testing confirmed that all seven tests passed
  after the checkout validation correction.

The AI also identified remaining testing limitations,
including individual item validation, explicit Stripe
error handling, and uncovered server startup code.

### How the Response Was Used

The AI response was compared with the existing source code,
automated test cases, and locally generated testing results.

The review helped evaluate whether the automated tests
satisfied the assignment requirements and identify
limitations that should be included in the white-box
testing report.

### Accepted, Revised, or Rejected Recommendations

| Recommendation | Decision | Explanation |
|---|---|---|
| Retain Stripe mocking | Accepted | Prevents real financial transactions during testing. |
| Retain all seven automated tests | Accepted | Covers the selected backend functionality and corrected defects. |
| Clarify zero-iteration loop testing | Accepted | The initial empty cart reached the loop, while the corrected version rejects it beforehand. |
| Document coverage scope | Accepted | Coverage applies only to server.js. |
| Document uncovered startup code | Accepted | The tests import the Express application without directly starting the server. |
| Clarify Stripe error handling | Accepted | WB-07 verifies HTTP 500 but does not prove comprehensive custom error handling. |
| Test invalid item quantities | Deferred | Identified as a remaining testing limitation. |
| Test invalid product IDs | Deferred | Requires additional input validation testing. |
| Verify additional Stripe configuration | Deferred | Could strengthen assertions in future testing. |
| Test server startup path | Deferred | The proposed coverage targets have already been achieved. |

### Verification

The AI recommendations were reviewed against actual
automated testing evidence.

| Testing Metric | Verified Result |
|---|---|
| Total automated tests | 7 |
| Initial passed tests | 5 |
| Initial failed tests | 2 |
| Final passed tests | 7 |
| Final failed tests | 0 |
| Final statement coverage | 92.3% |
| Final branch coverage | 83.33% |
| Final function coverage | 80% |
| Final line coverage | 96% |

The results demonstrate that both corrected checkout
validation defects were successfully retested.

No additional tests were executed during this AI review.
The AI evaluated existing source code and actual testing
evidence rather than generating hypothetical results.

### Conclusion

The AI-assisted white-box testing review helped evaluate
the effectiveness of the existing automated test suite.

The review confirmed that the documented testing activities
addressed statement testing, branch testing, loop testing,
automated test execution, and code coverage reporting.

Additional testing opportunities were identified and
documented as limitations or future improvements.

The existing seven automated tests were retained.


## 4. AI-03: Code Coverage Analysis

### AI Tool

ChatGPT

### Complete Prompt

Act as a software QA engineer specializing in code
coverage analysis.

Analyze the following actual Jest coverage results
for my Seattle Airport Shuttle application's server.js.

Initial coverage:
- Statement coverage: 91.66%
- Branch coverage: 50%
- Function coverage: 80%
- Line coverage: 95.65%
- Tests passed: 5
- Tests failed: 2

Final coverage after checkout input validation correction:
- Statement coverage: 92.3%
- Branch coverage: 83.33%
- Function coverage: 80%
- Line coverage: 96%
- Tests passed: 7
- Tests failed: 0
- Uncovered line: 109

The proposed testing targets are 80% statement
coverage and 80% branch coverage.

Analyze the improvements between the initial and
final results.

Explain why branch coverage improved significantly,
why function coverage remained unchanged, and why
100% coverage was not achieved.

Evaluate whether the proposed coverage targets
were satisfied.

Identify remaining testing limitations and recommend
potential improvements.

Distinguish essential improvements from optional
improvements.

Do not invent testing results or claim to have
executed additional tests.

### Testing Activity Supported

Code coverage analysis, regression testing evaluation,
and assessment of testing completion criteria.

### Context Provided

- Initial Jest test results.
- Final Jest test results.
- Initial and final code coverage percentages.
- Checkout input validation correction.
- Existing server.js implementation.
- Proposed 80% statement and branch coverage targets.

### Summary of AI Response

The AI analyzed the initial and final coverage results
and identified the following improvements:

| Coverage Metric | Initial | Final | Improvement |
|---|---|---|---|
| Statement | 91.66% | 92.3% | +0.64 percentage points |
| Branch | 50% | 83.33% | +33.33 percentage points |
| Function | 80% | 80% | No change |
| Line | 95.65% | 96% | +0.35 percentage points |

Branch coverage demonstrated the largest improvement
because the checkout validation correction introduced
additional decision paths that were exercised by the
existing automated tests.

The initial and final coverage reports represent
different versions of the source code, meaning the
total number of executable statements and branches
also changed.

Function coverage remained unchanged because the
validation correction did not introduce additional
functions or execute previously uncovered functions.

The direct server startup path is the likely remaining
uncovered functionality. The exact uncovered line
should be checked against the HTML coverage report.

Both proposed coverage targets were successfully met.

### How the Response Was Used

The AI analysis was compared with the actual Jest
coverage reports to evaluate the effectiveness of
the checkout validation correction.

The analysis helped explain the improvement in branch
coverage, evaluate the proposed coverage targets, and
identify remaining testing limitations.

### Accepted, Revised, or Rejected Recommendations

| Recommendation | Decision | Explanation |
|---|---|---|
| Preserve initial and final coverage reports | Accepted | Provides evidence of testing improvements. |
| Retain seven automated tests | Accepted | Supports regression testing. |
| Document coverage scope | Accepted | Coverage applies to server.js only. |
| Retain 80% coverage targets | Accepted | Both proposed targets were exceeded. |
| Document uncovered code | Accepted | Explains why coverage remains below 100%. |
| Distinguish mocked and real Stripe transactions | Accepted | Mocked tests do not verify real payment processing. |
| Achieve 100% code coverage | Deferred | Not required by the current test plan. |
| Add frontend automated testing | Deferred | Outside the selected white-box testing scope. |
| Add individual item validation tests | Deferred | Identified as a future improvement. |
| Configure continuous integration | Deferred | Not required for the current assignment. |

### Verification

The AI analysis was evaluated using actual locally
generated Jest testing evidence.

| Verification Metric | Result |
|---|---|
| Statement coverage target | 80% |
| Actual statement coverage | 92.3% |
| Statement coverage target met | Yes |
| Branch coverage target | 80% |
| Actual branch coverage | 83.33% |
| Branch coverage target met | Yes |
| Final automated tests passed | 7 out of 7 |
| Final automated tests failed | 0 |
| Final uncovered line | 109 |

### Supporting Evidence

- [Initial Test Results](evidence/white-box/initial-test-results.txt)
- [Initial Coverage Results](evidence/white-box/initial-coverage-results.txt)
- [Final Test Results](evidence/white-box/final-test-results.txt)
- [Final Coverage Results](evidence/white-box/final-coverage-results.txt)
- [HTML Coverage Report](evidence/white-box/final-coverage-report/index.html)

No additional tests were executed during the AI analysis.
All numerical results were obtained from actual Jest
test executions.

### Conclusion

The AI-assisted coverage analysis helped explain the
improvements achieved after correcting checkout input
validation.

Both proposed coverage targets were satisfied, and all
seven automated tests passed after the correction.

The remaining testing limitations were identified for
future development.

## 5. Overall AI-Assisted Testing Summary

Three focused AI-assisted testing activities were completed
during this project.

| Activity ID | Testing Activity | Purpose | Status |
|---|---|---|---|
| AI-01 | Test Plan Review | Evaluate testing scope, risks, and completion criteria | Completed |
| AI-02 | White-Box Test Review | Evaluate automated tests and execution paths | Completed |
| AI-03 | Code Coverage Analysis | Evaluate coverage improvements and testing targets | Completed |

## 6. Responsible Use of Artificial Intelligence

Artificial intelligence was used as a supporting tool
rather than a replacement for human testing and judgment.

AI recommendations were evaluated against the existing
source code, automated test cases, and actual testing
evidence.

Recommendations were accepted or deferred based on
project requirements, testing scope, and available
evidence.

AI was not used to fabricate test results, code coverage
percentages, or defect verification evidence.

The actual automated tests were executed locally using
Jest and Supertest with a mocked Stripe API.

The project team remains responsible for the accuracy
of the testing documentation, implementation, and
final conclusions.

## 7. Final Conclusion

AI-assisted testing supported the evaluation of test
planning, white-box testing, and code coverage analysis.

The three AI activities helped identify testing
improvements, evaluate existing test cases, and document
remaining limitations.

The final backend testing results achieved:

- Seven automated tests passed.
- Zero automated tests failed.
- Two checkout validation defects corrected and retested.
- 92.3% statement coverage.
- 83.33% branch coverage.
- 80% function coverage.
- 96% line coverage.

Both proposed coverage targets were successfully achieved.

All three required AI-assisted testing activities were
completed and documented.
