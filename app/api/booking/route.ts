import { db } from "@/prisma/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
	try {
		const body = await req.json();

		const booking = await db.booking.create({
			data: {
				firstName: body.firstName,
				lastName: body.lastName,
				email: body.email,
				phone: body.phone,
				ticket: body.ticketCount,
				date: new Date(body.date),
				totalPrice: body.total,
			},
		});
		return NextResponse.json({ booking }, { status: 201 });
	} catch (error) {
		console.error("Booking error", error);
		return NextResponse.json({ error: "Could not create booking" });
	}
}
