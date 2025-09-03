import { db } from "@/prisma/db";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
	try {
		const url = new URL(req.url);
		const email = url.searchParams.get("email");

		if (!email) {
			return NextResponse.json({ error: "Email is required" }, { status: 400 });
		}

		const bookings = await db.booking.findMany({
			where: { email },
			include: { tickets: true },
		});
		return NextResponse.json(bookings, { status: 200 });
	} catch (error) {
		console.error("Booking fetch error", error);
		return NextResponse.json(
			{ error: "Could not fetch bookings" },
			{ status: 500 }
		);
	}
}

export async function POST(req: Request) {
	try {
		const body = await req.json();

		const booking = await db.booking.create({
			data: {
				firstName: body.firstName,
				lastName: body.lastName,
				email: body.email,
				phone: body.phone,
				date: new Date(body.date),
				totalPrice: body.total,
				tickets: {
					create: body.tickets
						.filter((t: { type: string; quantity: number }) => t.quantity > 0)
						.map((t: { type: string; price: number; quantity: number }) => ({
							type: t.type,
							price: t.price,
							quantity: t.quantity,
						})),
				},
			},
			include: { tickets: true },
		});
		return NextResponse.json({ booking }, { status: 201 });
	} catch (error) {
		console.error("Booking error", error);
		return NextResponse.json({ error: "Could not create booking" });
	}
}
