"use client";
import { useEffect } from "react";
import { useBooking } from "../providers/booking-provider";
import BookingForm from "../ui/booking-form";
import { TicketCounter } from "../ui/ticketCounter";

export default function BookingPage() {
	const { setTicketCount, setSelectedDate, setTotal } = useBooking();

	useEffect(() => {
		setTicketCount(1);
		setSelectedDate(null);
		setTotal(129);
	}, [setTicketCount, setSelectedDate, setTotal]);

	return (
		<main>
			<h1>Book Tickets</h1>
			<TicketCounter />
			<BookingForm />
		</main>
	);
}
