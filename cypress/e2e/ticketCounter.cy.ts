describe("Ticket counter", () => {
	beforeEach(() => {
		cy.visit("/booking");
	});

	it("Should start at 1 ticket", () => {
		cy.get('[data-cy="ticket-count"]').should("have.text", "1");
	});

	// Increase ticket
	it("Should increase ticket count when plus icon is clicked", () => {
		cy.get('[data-cy="increment"]').click();
		cy.get('[data-cy="ticket-count"]').should("have.text", "2");
	});

	// Decrease ticket
	it("Should decrease ticket count when minus icon is clicked", () => {
		cy.get('[data-cy="increment"]').click(); // So we have 2 tickets to be able to remove 1
		cy.get('[data-cy="decrement"]').click(); // Back to 1 ticket
		cy.get('[data-cy="ticket-count"]').should("have.text", "1");
	});

	// Should always be at least 1 ticket
	it("Should not go below 1 ticket", () => {
		cy.get('[data-cy="decrement"]').click();
		cy.get('[data-cy="ticket-count"]').should("have.text", "1");
	});
});
