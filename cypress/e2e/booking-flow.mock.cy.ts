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
						{ id: "t1", type: "adult", price: 129, quantity: 2 },
						{ id: "t2", type: "child", price: 79, quantity: 1 },
					],
					date: "2025-01-15T00:00:00.000Z",
					totalPrice: 337,
				},
			},
		}).as("mockBooking");

		// Mock API for GET /api/booking/:id
		cy.intercept("GET", "/api/booking/mock-booking-123", {
			statusCode: 200,
			body: {
				id: "mock-booking-123",
				firstName: "Mock",
				lastName: "User",
				email: "mockuser@gmail.com",
				phone: "+46701234567",
				tickets: [
					{ id: "t1", type: "adult", price: 129, quantity: 2 },
					{ id: "t2", type: "child", price: 79, quantity: 1 },
				],
				date: "2025-01-15T00:00:00.000Z",
				totalPrice: 337,
			},
		}).as("mockBookingGet");
	});

	it("Should be able to book both adult and child tickets (MOCK)", () => {
		cy.get(".react-datepicker__day--015").click();

		cy.get('[data-cy="incrementAdult"').click();
		cy.get('[data-cy="incrementChild"]').click();

		cy.get('[data-cy="firstNameInput"]').type("Mock");
		cy.get('[data-cy="lastNameInput"]').type("User");
		cy.get('[data-cy="emailInput"]').type("mockuser@gmail.com");
		cy.get('[data-cy="phoneInput"]').type("+46701234567");

		// Open modal and check if it's displayed
		cy.get('[data-cy="submitBooking"]').click();
		cy.get('[data-cy="bookingModal"]').should("exist");
		cy.get('[data-cy="bookingModal"]').within(() => {
			cy.contains("Review Your Booking").should("exist");
			cy.contains("Mock User").should("exist");
			cy.contains("Entry Ticket Adult: x2").should("exist");
			cy.contains("Entry Ticket Child: x1").should("exist");
			cy.contains("Total: 337 SEK").should("exist");
		});

		cy.get('[data-cy="confirmBooking"]').click();

		// Wait for POST
		cy.wait("@mockBooking");

		// Wait for GET in confirmation page
		cy.wait("@mockBookingGet");

		cy.url().should("match", /\/confirmation\?id=[\w\d]+/);

		cy.contains("We look forward to your visit Mock User!").should("exist");
		cy.contains("mockuser@gmail.com").should("exist");
		cy.contains("+46701234567").should("exist");
		cy.contains(/2\s*x\s*adult.*129/).should("exist");
		cy.contains(/1\s*x\s*child.*79/).should("exist");
	});
});
