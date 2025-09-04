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
			<div className="bg-[#F4FFE4] p-6 mt-8 rounded-xl">
				<h1 className="font-heading text-2xl text-center md:text-4xl">
					Book Your Tickets to ZOORA Safari Park
				</h1>
				<TicketCounter />
				<BookingForm />
			</div>
		</main>
	);
}
