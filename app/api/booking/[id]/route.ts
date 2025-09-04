import { db } from "@/prisma/db";
import { NextResponse } from "next/server";

// Get a specific booking for confirmation page
interface Params {
	params: { id: string };
}

export async function GET(req: Request, { params }: Params) {
	try {
		const booking = await db.booking.findUnique({
			where: { id: params.id },
			include: { tickets: true },
		});

		if (!booking) {
			return NextResponse.json({ error: "Booking not found" }, { status: 404 });
		}
		return NextResponse.json(booking, { status: 200 });
	} catch (error) {
		console.error("GET booking error", error);
		return NextResponse.json(
			{ error: "Could not fetch booking" },
			{ status: 500 }
		);
	}
}
