"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

interface Ticket {
	id: string;
	type: string;
	price: number;
	quantity: number;
}

interface Booking {
	id: string;
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	date: string;
	totalPrice: string;
	tickets: Ticket[];
}

export default function ConfirmationPage() {
	const searchParams = useSearchParams();
	const bookingId = searchParams.get("id");
	const [booking, setBooking] = useState<Booking | null>(null);

	useEffect(() => {
		if (bookingId) {
			fetch(`/api/booking/${bookingId}`)
				.then((res) => res.json())
				.then((data) => setBooking(data));
		}
	}, [bookingId]);

	if (!booking) {
		return <p>Loading booking...</p>;
	}

	return (
		<main>
			<h1>
				We look forward to your visit {booking.firstName} {booking.lastName}
			</h1>
			<h2>Booking Information</h2>
			<p>E-mail: {booking.email}</p>
			<p>Phone number: {booking.phone}</p>

			<h2>Tickets</h2>
			<p>
				Date: {""}{" "}
				{new Date(booking.date).toLocaleDateString("en-US", {
					weekday: "long",
					year: "numeric",
					month: "short",
					day: "numeric",
				})}
			</p>
			<ul>
				{booking.tickets?.map((t) => (
					<li key={t.id}>
						{t.quantity} x {t.type} ({t.price} SEK/ticket)
					</li>
				))}
			</ul>
			<p>Total: {booking.totalPrice} SEK</p>
			<Link href="/">Back to Home</Link>
		</main>
	);
}
