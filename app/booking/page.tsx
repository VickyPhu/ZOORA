"use client";
import BookingForm from "../ui/booking-form";
import { TicketCounter } from "../ui/ticketCounter";

export default function BookingPage() {
	return (
		<main>
			<h1>Book Tickets</h1>
			<TicketCounter />
			<BookingForm />
		</main>
	);
}
