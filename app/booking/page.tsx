"use client";
import { useEffect } from "react";
import { useBooking } from "../providers/booking-provider";
import BookingForm from "../ui/booking-form";
import { TicketCounter } from "../ui/ticketCounter";

export default function BookingPage() {
	const { setAdultTicketCount, setChildTicketCount, setSelectedDate } =
		useBooking();

	useEffect(() => {
		setAdultTicketCount(1);
		setChildTicketCount(0);
		setSelectedDate(null);
	}, [setAdultTicketCount, setChildTicketCount, setSelectedDate]);

	return (
		<main>
			<h1>Book Tickets</h1>
			<TicketCounter />
			<BookingForm />
		</main>
	);
}
