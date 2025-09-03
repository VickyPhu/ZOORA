describe("Booking flow (Real API)", () => {
	beforeEach(() => {
		cy.exec("npm run db:seed:test");
		cy.visit("/booking");
	});

	it("Should create a booking in db", () => {
		cy.get(".react-datePicker__day--015").click();
		cy.get('[data-cy="incrementAdult"]').click();

		cy.get('[data-cy="fullNameInput"]').type("Real");
		cy.get('[data-cy="lastNameInput"]').type("User");
		cy.get('[data-cy="emailInput"]').type("realuser@gmail.com");
		cy.get('[data-cy="phoneInput"]').type("+46701234567");

		cy.get('[data-cy="submitBooking"]').click();

		cy.url().should("include", "/confirmation");

		// Check with API that the information is correct
		cy.request("/api/booking?email=realuser@gmail.com").then((res) => {
			expect(res.status).to.eq(200);
			expect(res.body).to.have.length(1);
			expect(res.body[0].tickets[0].type).to.eq("adult");
		});
	});
});
