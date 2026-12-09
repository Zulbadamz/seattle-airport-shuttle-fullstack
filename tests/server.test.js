
// Mock Stripe to prevent real payment transactions.
jest.mock("stripe", () => {
    return jest.fn(() => ({
        checkout: {
            sessions: {
                create: jest.fn()
            }
        }
    }));
});

const request = require("supertest");
const stripe = require("stripe");
const app = require("../server");

// Access the mocked Stripe instance used by server.js.
const mockStripe = stripe.mock.results[0].value;
const mockCreateSession = mockStripe.checkout.sessions.create;

beforeEach(() => {
    jest.clearAllMocks();

    mockCreateSession.mockResolvedValue({
        url: "https://example.com/mock-checkout"
    });
});

describe("Seattle Airport Shuttle White-Box Testing", () => {

    // WB-01: Statement testing
    test("WB-01: GET /success returns payment success message", async () => {
        const response = await request(app).get("/success");

        expect(response.statusCode).toBe(200);
        expect(response.text).toContain("Payment Successful");
    });

    // WB-02: Statement testing
    test("WB-02: GET /cancel returns payment cancellation message", async () => {
        const response = await request(app).get("/cancel");

        expect(response.statusCode).toBe(200);
        expect(response.text).toContain("Payment Canceled");
    });

    // WB-03: Loop testing - one iteration
    test("WB-03: Checkout processes one item correctly", async () => {
        const response = await request(app)
            .post("/checkout")
            .send({
                items: [
                    { id: "price_test_1", quantity: 1 }
                ]
            });

        expect(response.statusCode).toBe(200);

        expect(mockCreateSession).toHaveBeenCalledWith(
            expect.objectContaining({
                line_items: [
                    { price: "price_test_1", quantity: 1 }
                ],
                mode: "payment"
            })
        );

        expect(JSON.parse(response.text).url)
            .toBe("https://example.com/mock-checkout");
    });

    // WB-04: Loop testing - multiple iterations
    test("WB-04: Checkout processes multiple items correctly", async () => {
        const response = await request(app)
            .post("/checkout")
            .send({
                items: [
                    { id: "price_test_1", quantity: 2 },
                    { id: "price_test_2", quantity: 3 },
                    { id: "price_test_3", quantity: 1 }
                ]
            });

        expect(response.statusCode).toBe(200);

        expect(mockCreateSession).toHaveBeenCalledWith(
            expect.objectContaining({
                line_items: [
                    { price: "price_test_1", quantity: 2 },
                    { price: "price_test_2", quantity: 3 },
                    { price: "price_test_3", quantity: 1 }
                ]
            })
        );
    });

    // WB-05: Loop testing - zero iterations
    test("WB-05: Empty cart should be rejected", async () => {
        const response = await request(app)
            .post("/checkout")
            .send({
                items: []
            });

        expect(response.statusCode).toBe(400);
        expect(mockCreateSession).not.toHaveBeenCalled();
    });

    // WB-06: Error-path testing
    test("WB-06: Missing items should return a validation error", async () => {
        const response = await request(app)
            .post("/checkout")
            .send({});

        expect(response.statusCode).toBe(400);
        expect(mockCreateSession).not.toHaveBeenCalled();
    });

    // WB-07: Error-path testing
    test("WB-07: Stripe failure returns a server error", async () => {
        mockCreateSession.mockRejectedValueOnce(
            new Error("Mock Stripe service failure")
        );

        const response = await request(app)
            .post("/checkout")
            .send({
                items: [
                    { id: "price_test_1", quantity: 1 }
                ]
            });

        expect(response.statusCode).toBe(500);
    });

});
