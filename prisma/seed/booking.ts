import { db } from "../db";

export async function seedBookings() {
	// Remove old bookings
	await db.ticket.deleteMany({});
	await db.booking.deleteMany({});

	await db.booking.create({
		data: {
			firstName: "Test",
			lastName: "User",
			email: "testuser@gmail.com",
			phone: "+46701234567",
			date: new Date("2025-09-10"),
			totalPrice: 337,
			tickets: {
				create: [
					{ type: "adult", price: 129, quantity: 2 },
					{ type: "child", price: 79, quantity: 1 },
				],
			},
		},
		include: { tickets: true },
	});
}
