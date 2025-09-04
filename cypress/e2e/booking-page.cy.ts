describe("Go to booking page", () => {
	it("should go to booking page when clicking on book tickets link", () => {
		cy.visit("/");

		// Renders to booking page with the form
		cy.get('[data-cy="bookTicket"]').click();
		cy.url().should("include", "/booking");
		cy.get('form[data-cy="bookingForm"]').should("exist");

		// Check that all input fields and submit button exist in the form
		cy.get('form[data-cy="bookingForm"]').within(() => {
			cy.get('input[placeholder="First name"]').should("exist");
			cy.get('input[placeholder="Last name"]').should("exist");
			cy.get('input[placeholder="E-mail"]').should("exist");
			cy.get('input[placeholder="Phone"]').should("exist");
			cy.get('button[type="submit"]').should("exist");
		});
	});
});

describe("Booking form validation", () => {
	beforeEach(() => {
		cy.visit("/booking");
	});

	// Check that input values are valid
	it("Should show error messages for invalid or empty form submission", () => {
		cy.get('[data-cy="submitBooking"]').click();

		cy.get('[data-cy="firstNameError"]').should(
			"contain",
			"First name is required"
		);
		cy.get('[data-cy="lastNameError"]').should(
			"contain",
			"Last name is required"
		);
		cy.get('[data-cy="emailError"]').should("contain", "Invalid E-mail");
		cy.get('[data-cy="phoneError"]').should("contain", "Invalid phone number");
	});

	// Test to show invalid Email
	it("Should show error for invalid E-mail address", () => {
		cy.get('[data-cy="firstNameInput"]').type("Vicky");
		cy.get('[data-cy="lastNameInput"]').type("Yan");
		cy.get('[data-cy="emailInput"]').type("not-an-email");
		cy.get('[data-cy="phoneInput"]').type("1234567890");

		cy.get('[data-cy="submitBooking"]').click();
		cy.get('[data-cy="emailError"]').should("contain", "Invalid E-mail");
	});

	// Test to show invalid phone number
	it("Should show error for invalid phone number", () => {
		cy.get('[data-cy="firstNameInput"]').type("Vicky");
		cy.get('[data-cy="lastNameInput"]').type("Yan");
		cy.get('[data-cy="emailInput"]').type("vicky@gmail.com");
		cy.get('[data-cy="phoneInput"]').type("abc123");

		cy.get('[data-cy="submitBooking"]').click();
		cy.get('[data-cy="phoneError"]').should("contain", "Invalid phone number");
	});

	// Go to confirmation page if all inputs are valid
	it("Should allow to book tickets with valid inputs and go to confirmation page", () => {
		cy.clock(new Date(2025, 0, 10).getTime());
		cy.get(".react-datepicker__day--015").click();
		cy.tick(500);
		cy.contains("Chosen date: Wednesday, Jan 15, 2025").should("exist");

		cy.get('[data-cy="firstNameInput"]').type("Victoria");
		cy.get('[data-cy="lastNameInput"]').type("Yan");
		cy.get('[data-cy="emailInput"]').type("vicky@gmail.com");
		cy.get('[data-cy="phoneInput"]').type("+46701234567");

		// Modal
		cy.get('[data-cy="submitBooking"]').click();
		cy.get('[data-cy="bookingModal"]').should("exist");

		cy.get('[data-cy="confirmBooking"]').click();
		cy.url().should("match", /\/confirmation\?id=[\w\d]+/);
	});
});
