interface Ticket {
	type: "adult" | "child";
	quantity: number;
	price: number;
}

interface Booking {
	tickets: Ticket[];
}

describe("Booking flow (Real API)", () => {
	beforeEach(() => {
		cy.exec("npm run seed");
		cy.visit("/booking");
	});

	it("Should create a booking in db", () => {
		cy.get(".react-datepicker__day--015").click();
		cy.get('[data-cy="incrementAdult"]').click();
		cy.get('[data-cy="incrementChild"]').click();

		cy.get('[data-cy="firstNameInput"]').type("Real");
		cy.get('[data-cy="lastNameInput"]').type("User");
		cy.get('[data-cy="emailInput"]').type("realuser@gmail.com");
		cy.get('[data-cy="phoneInput"]').type("+46701234567");

		// Open modal and check if it's displayed
		cy.get('[data-cy="submitBooking"]').click();
		cy.get('[data-cy="bookingModal"]').should("exist");
		cy.get('[data-cy="bookingModal"]').within(() => {
			cy.contains("Review Your Booking").should("exist");
			cy.contains("Real User").should("exist");
			cy.contains("Entry Ticket Adult: x2").should("exist");
			cy.contains("Entry Ticket Child: x1").should("exist");
			cy.contains("Total: 337 SEK").should("exist");
		});

		cy.get('[data-cy="confirmBooking"]').click();
		cy.url().should("match", /\/confirmation\?id=[\w\d]+/);

		// Check that correct information is sent to confirmation page
		cy.contains("We look forward to your visit Real User!").should("exist");
		cy.contains("realuser@gmail.com").should("exist");
		cy.contains("+46701234567").should("exist");
		cy.contains(/2\s*x\s*adult.*129/).should("exist");
		cy.contains(/1\s*x\s*child.*79/).should("exist");

		// Check with API that the information is correct
		cy.request<Booking[]>("/api/booking?email=realuser@gmail.com").then(
			(res) => {
				expect(res.status).to.eq(200);
				expect(res.body.length).to.be.greaterThan(0);

				const booking = res.body[0];

				const adultTicket = booking.tickets.find((t) => t.type === "adult");
				const childTicket = booking.tickets.find((t) => t.type === "child");

				// Typecheck for secure access
				if (!adultTicket || !childTicket) {
					throw new Error("Expected tickets not found");
				}

				expect(adultTicket.quantity).to.eq(2);
				expect(adultTicket.price).to.eq(129);

				expect(childTicket.quantity).to.eq(1);
				expect(childTicket.price).to.eq(79);
			}
		);
	});
});
