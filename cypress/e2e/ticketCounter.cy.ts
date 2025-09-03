describe("Ticket counter", () => {
	beforeEach(() => {
		cy.visit("/booking");
	});

	it("Should start at 1 ticket", () => {
		cy.get('[data-cy="adultTicketCount"]').should("have.text", "1");
	});

	// Increase ticket
	it("Should increase 1x adult ticket and 1x child ticket when plus icon is clicked", () => {
		cy.get('[data-cy="incrementAdult"]').click();
		cy.get('[data-cy="adultTicketCount"]').should("have.text", "2");
		cy.get('[data-cy="incrementChild"]').click();
		cy.get('[data-cy="childTicketCount"]').should("have.text", "1");
	});

	// Decrease ticket
	it("Should decrease ticket count when minus icon is clicked", () => {
		cy.get('[data-cy="incrementAdult"]').click(); // So we have 2 tickets to be able to remove 1
		cy.get('[data-cy="decrementAdult"]').click(); // Back to 1 ticket
		cy.get('[data-cy="adultTicketCount"]').should("have.text", "1");
	});

	// Should always be at least 1 ticket
	it("Should not go below 1 ticket", () => {
		cy.get('[data-cy="decrementAdult"]').click();
		cy.get('[data-cy="adultTicketCount"]').should("have.text", "1");
	});
});
