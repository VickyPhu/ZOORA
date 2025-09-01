describe("Flow to book tickets", () => {
	it("should go to booking page when clicking on book tickets link", () => {
		cy.visit("/");

		// Renders to booking page with the form
		cy.get('[data-cy="bookTicket"]').click();
		cy.url().should("include", "/booking");
		cy.get('form[data-cy="bookingForm"]').should("exist");

		// Check that all input fields and submit button exist in the form
		cy.get('form[data-cy="bookingForm"]').within(() => {
			cy.get('input[name="First name"]').should("exist");
			cy.get('input[name="Last name"]').should("exist");
			cy.get('input[name="E-mail"]').should("exist");
			cy.get('input[name="Phone"]').should("exist");
			cy.get('button[type="submit"]').should("exist");
		});
	});
});

