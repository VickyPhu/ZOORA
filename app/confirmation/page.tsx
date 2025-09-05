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
		<main className="flex justify-center">
			<div className="bg-[#F4FFE4] p-8 mt-8 rounded-xl">
				<h1 className="font-heading text-3xl text-center md:text-4xl">
					We look forward to your visit {booking.firstName} {booking.lastName}!
				</h1>
				<p className="text-2xl text-center mt-2">
					The Tickets will be sent to your Email
				</p>
				<div className="flex flex-col gap-2">
					<h2 className="font-heading text-2xl mt-4">Booking Information</h2>
					<p>
						<strong>E-mail:</strong> {booking.email}
					</p>
					<p>
						<strong>Phone number:</strong> {booking.phone}
					</p>
				</div>

				<div className="flex flex-col gap-2">
					<h2 className="font-heading text-2xl mt-4">Tickets</h2>
					<p>
						<strong>Date:</strong> {""}{" "}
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
					<p className="mb-6">
						<strong>Total:</strong> {booking.totalPrice} SEK
					</p>
				</div>
				<Link
					href="/"
					className="bg-[#e1b89d] py-2 px-4 rounded cursor-pointer hover:bg-[#eec4a7] transition"
				>
					Back to Home
				</Link>
			</div>
		</main>
	);
}
