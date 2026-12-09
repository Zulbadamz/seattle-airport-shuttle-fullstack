
# White-Box Testing Report
## Seattle Airport Shuttle Fullstack Application

## 1. Introduction

White-box testing was performed to evaluate the internal
logic and execution paths of the Seattle Airport Shuttle
application.

The main focus of this testing was the root-level server.js
file, which handles payment success, payment cancellation,
and Stripe checkout processing.

The purpose of this testing was to identify defects, verify
internal code execution, improve application reliability,
and measure code coverage.

## 2. Testing Environment and Tools

| Component | Tool |
|---|---|
| Operating system | macOS |
| Development environment | Visual Studio Code |
| Programming language | JavaScript |
| Runtime environment | Node.js |
| Backend framework | Express |
| Testing framework | Jest |
| HTTP testing library | Supertest |
| Code coverage tool | Jest Coverage |
| Payment service | Mocked Stripe API |
| Version control | Git and GitHub |

The Stripe API was mocked during automated testing to
prevent real financial transactions and eliminate
dependencies on external payment services.

## 3. Source Code Under Test

The following functionality in server.js was tested:

- GET /success route.
- GET /cancel route.
- POST /checkout route.
- Checkout item processing.
- Item ID and quantity mapping.
- Checkout input validation.
- Stripe checkout session creation.
- Error handling.

The automated tests are located in:

`tests/server.test.js`

The server was modified to export the Express application
and prevent the server from automatically listening on
port 4000 when imported by Jest.

```javascript
if (require.main === module) {
    app.listen(4000, () =>
        console.log("Listening on port 4000!")
    );
}

module.exports = app;
```

This modification allows automated testing without
manually starting the backend server.

## 4. White-Box Testing Techniques

### 4.1 Statement Testing

Statement testing was performed to verify that executable
statements within the selected source code were executed.

The following operations were tested:

- Returning the payment success message.
- Returning the payment cancellation message.
- Reading checkout request data.
- Creating the lineItems array.
- Mapping item IDs and quantities.
- Creating a mocked Stripe checkout session.
- Returning the checkout session URL.
- Returning validation errors.

Related test cases: WB-01, WB-02, WB-03, and WB-04.

Initial statement coverage: 91.66%.

Final statement coverage: 92.3%.

### 4.2 Branch Testing

Branch testing was performed to evaluate different
decision outcomes within the application.

During initial testing, two defects were discovered
because the checkout route did not validate the items
array before processing it.

The following validation condition was added:

```javascript
if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
        error: "Cart must contain at least one item."
    });
}
```

The condition was tested using valid, empty, and missing
checkout items.

| Condition | Input | Outcome | Related Tests |
|---|---|---|---|
| True | Empty array | Return HTTP 400 | WB-05 |
| True | Missing items | Return HTTP 400 | WB-06 |
| False | Valid items | Continue checkout | WB-03, WB-04 |

Both outcomes of the checkout validation condition
were successfully tested.

Initial branch coverage: 50%.

Final branch coverage: 83.33%.

### 4.3 Loop Testing

Loop testing was performed on the forEach loop used to
convert checkout items into Stripe line items.

```javascript
items.forEach((item) => {
    lineItems.push({
        price: item.id,
        quantity: item.quantity
    });
});
```

The loop was evaluated using zero, one, and multiple
items.

| Test ID | Input | Loop Iterations |
|---|---|---|
| WB-05 | Empty cart | 0 |
| WB-03 | One item | 1 |
| WB-04 | Three items | 3 |

During initial testing, the empty cart caused zero loop
iterations but incorrectly continued to the mocked Stripe
checkout session.

After the correction, an empty cart is rejected before
reaching the loop.

The single-item and multiple-item tests verified that
item IDs and quantities were correctly converted into
Stripe line items.

### 4.4 Error-Path Testing

Error-path testing was performed to evaluate how the
application responds to unexpected conditions.

The following scenarios were tested:

- Empty checkout cart.
- Missing checkout items.
- Stripe checkout session failure.

The Stripe failure was simulated using a rejected
mocked promise.

Related test cases: WB-05, WB-06, and WB-07.

## 5. Automated Test Cases

| Test ID | Description | Technique | Expected Result |
|---|---|---|---|
| WB-01 | GET /success | Statement | HTTP 200 and success message |
| WB-02 | GET /cancel | Statement | HTTP 200 and cancellation message |
| WB-03 | Checkout with one item | Statement, branch, loop | HTTP 200 and correct line item |
| WB-04 | Checkout with multiple items | Statement, branch, loop | HTTP 200 and correct line items |
| WB-05 | Checkout with empty cart | Branch, loop, error path | HTTP 400 and no Stripe call |
| WB-06 | Checkout with missing items | Branch, error path | HTTP 400 and no Stripe call |
| WB-07 | Simulated Stripe failure | Error path | HTTP 500 |

## 6. Test Execution

The automated tests were executed using the following
command:

```bash
npm test -- --runInBand tests/server.test.js
```

Code coverage was generated using:

```bash
npm run test:coverage -- --runInBand tests/server.test.js --collectCoverageFrom=server.js
```

## 7. Initial Test Results

The initial test execution identified two failed tests.

| Test ID | Expected HTTP Status | Actual HTTP Status | Result |
|---|---|---|---|
| WB-01 | 200 | 200 | PASS |
| WB-02 | 200 | 200 | PASS |
| WB-03 | 200 | 200 | PASS |
| WB-04 | 200 | 200 | PASS |
| WB-05 | 400 | 200 | FAIL |
| WB-06 | 400 | 500 | FAIL |
| WB-07 | 500 | 500 | PASS |

### Initial Test Summary

- Total tests: 7
- Passed: 5
- Failed: 2
- Pass rate: 71.43%
- Execution time: 0.342 seconds

### Initial Test Evidence

![Initial Test Results](evidence/white-box/initial-test-results.png)

[Initial Test Results Log](evidence/white-box/initial-test-results.txt)

## 8. Defects Discovered

### Finding 1: Empty Cart Accepted

- Related test: WB-05
- Location: server.js, POST /checkout
- Expected result: HTTP 400 Bad Request.
- Actual result: HTTP 200 OK with mocked Stripe.
- Root cause: The application did not check whether
  the items array was empty.
- Suggested severity: Medium.
- Final status: Corrected and successfully retested.

### Finding 2: Missing Items Causes Server Error

- Related test: WB-06
- Location: server.js, POST /checkout
- Expected result: HTTP 400 Bad Request.
- Actual result: HTTP 500 Internal Server Error.
- Root cause: The application attempted to execute
  items.forEach() when items was undefined.
- Suggested severity: Medium.
- Final status: Corrected and successfully retested.

These findings support the project's defect management
documentation.

## 9. Defect Correction

### Before Correction

```javascript
console.log(req.body);
const items = req.body.items;
let lineItems = [];
```

The original code did not validate checkout items before
executing the forEach loop.

### After Correction

```javascript
console.log(req.body);
const items = req.body.items;

// Validate checkout items before processing.
if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
        error: "Cart must contain at least one item."
    });
}

let lineItems = [];
```

The correction verifies that items is an array and
contains at least one item.

Invalid requests are rejected with HTTP 400 before
attempting to create a Stripe checkout session.

## 10. Final Test Results

After implementing the validation condition, all seven
automated tests were executed again.

| Test ID | Expected HTTP Status | Actual HTTP Status | Result |
|---|---|---|---|
| WB-01 | 200 | 200 | PASS |
| WB-02 | 200 | 200 | PASS |
| WB-03 | 200 | 200 | PASS |
| WB-04 | 200 | 200 | PASS |
| WB-05 | 400 | 400 | PASS |
| WB-06 | 400 | 400 | PASS |
| WB-07 | 500 | 500 | PASS |

### Final Test Summary

- Total tests: 7
- Passed: 7
- Failed: 0
- Pass rate: 100%
- Execution time: 0.307 seconds

Both previously failed test cases passed after the
correction.

The remaining five tests also passed, indicating that
the correction did not introduce regressions in the
tested functionality.

### Final Test Evidence

![Final Test Results](evidence/white-box/final-test-results.png)

[Final Test Results Log](evidence/white-box/final-test-results.txt)

## 11. Code Coverage Results

### 11.1 Initial Code Coverage

| Coverage Metric | Percentage |
|---|---|
| Statement coverage | 91.66% |
| Branch coverage | 50% |
| Function coverage | 80% |
| Line coverage | 95.65% |

Initial uncovered line: 101.

![Initial Coverage](evidence/white-box/initial-coverage.png)

[Initial Coverage Log](evidence/white-box/initial-coverage-results.txt)

### 11.2 Final Code Coverage

| Coverage Metric | Covered | Percentage |
|---|---|---|
| Statement coverage | 24/26 | 92.3% |
| Branch coverage | 5/6 | 83.33% |
| Function coverage | 4/5 | 80% |
| Line coverage | 24/25 | 96% |

Final uncovered line: 109.

![Final Coverage](evidence/white-box/final-coverage.png)

![HTML Coverage Report](evidence/white-box/final-html-coverage.png)

[Final Coverage Log](evidence/white-box/final-coverage-results.txt)

[Complete HTML Coverage Report](evidence/white-box/final-coverage-report/index.html)

### 11.3 Coverage Comparison

| Metric | Initial | Final | Improvement |
|---|---|---|---|
| Statements | 91.66% | 92.3% | +0.64 percentage points |
| Branches | 50% | 83.33% | +33.33 percentage points |
| Functions | 80% | 80% | No change |
| Lines | 95.65% | 96% | +0.35 percentage points |
| Test pass rate | 71.43% | 100% | +28.57 percentage points |

The proposed coverage goals of at least 80% statement
coverage and 80% branch coverage were achieved.

Branch coverage improved significantly after introducing
and testing the checkout validation condition.

## 12. Testing Limitations

- Code coverage was measured only for the root-level
  server.js file, not the entire full-stack application.
- Stripe was mocked, so real payment processing was
  not verified.
- Individual item IDs and quantities were not fully
  validated by the new checkout condition.
- The automated tests import the Express application
  rather than directly starting the server. The server
  startup path is therefore not exercised.
- Frontend components were outside the scope of this
  white-box test suite.
- High code coverage does not guarantee that the
  application is completely defect-free.

## 13. AI-Assisted Testing

ChatGPT was used to assist with test planning, automated
test development, defect analysis, and interpretation
of code coverage results.

The generated test cases and suggested corrections were
implemented and executed in the local development
environment.

Actual test results and coverage reports were collected
using Jest rather than relying on AI-generated results.

Detailed AI prompts, context, and verification activities
are documented in:

[AI-Assisted Testing](ai-assisted-testing.md)

## 14. Conclusion

White-box testing successfully evaluated the internal
logic of the Seattle Airport Shuttle backend.

Seven automated test cases were developed using Jest
and Supertest. Statement testing, branch testing, loop
testing, and error-path testing were performed.

Initial testing identified two checkout input validation
defects. Both defects were corrected and successfully
retested.

The test pass rate improved from 71.43% to 100%.
Statement coverage reached 92.3%, branch coverage
reached 83.33%, function coverage reached 80%, and
line coverage reached 96%.

The proposed statement and branch coverage goals
were achieved.

Based on the executed tests, the selected backend
functionality demonstrated improved reliability and
input validation. Additional testing would be required
to assess the quality of the entire application.
