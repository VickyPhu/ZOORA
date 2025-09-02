describe("Pick a date for the ticket", () => {
	beforeEach(() => {
		// Mock date
		cy.clock(new Date(2025, 0, 10).getTime());

		cy.visit("/booking");
	});
	it("Should be able to chose a date in the future and be displayed with weekday + date", () => {
		cy.get(".react-datepicker__day--015").click();
		cy.contains("Chosen date: Wednesday, Jan 15, 2025").should("exist");
	});

	it("Should not be able to pick a date in the past", () => {
		cy.get(".react-datepicker__day--005")
			.should("have.class", "react-datepicker__day--disabled")
			.click({ force: true });

		cy.contains("Chosen date:").should("not.exist");
	});
});
