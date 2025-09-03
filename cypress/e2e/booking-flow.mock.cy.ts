describe("Full booking flow (MOCK)", () => {
	beforeEach(() => {
		cy.visit("/booking");

		// Mock API for POST /api/booking
		cy.intercept("POST", "/api/booking", {
			statusCode: 201,
			body: {
				booking: {
					id: "mock-booking-123",
					firstName: "Mock",
					lastName: "User",
					email: "mockuser@gmail.com",
					phone: "+46701234567",
					tickets: [
						{ type: "adult", price: 129, quantity: 2 },
						{ type: "child", price: 79, quantity: 1 },
					],
					date: "2025-01-15T00:00:00.000Z",
					totalPrice: "337",
				},
			},
		}).as("mockBooking");
	});

	it("Should be able to book both adult and child tickets (MOCK)", () => {
		cy.get(".react-datepicker__day--015").click();

		cy.get('[data-cy="incrementAdult"').click();
		cy.get('[data-cy="incrementChild"]').click();

		cy.get('[data-cy="firstNameInput"]').type("Mock");
		cy.get('[data-cy="lastNameInput"]').type("User");
		cy.get('[data-cy="emailInput"]').type("mockuser@gmail.com");
		cy.get('[data-cy="phoneInput"]').type("+46701234567");

		cy.get('[data-cy="submitBooking"]').click();

        // Wait on the mocked answer
		cy.wait("@mockBooking");

		cy.url().should("include", "/confirmation");
	});
});
