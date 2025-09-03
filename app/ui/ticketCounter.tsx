"use client";
import { MinusCircleIcon, PlusCircleIcon } from "@heroicons/react/16/solid";
import { useBooking } from "../providers/booking-provider";
import TicketDatePicker from "./ticketDatePicker";

export const TicketCounter = () => {
	const {
		adultTicketCount,
		setAdultTicketCount,
		childTicketCount,
		setChildTicketCount,
		total,
	} = useBooking();

	return (
		<div>
			<TicketDatePicker />
			<h2>Select Tickets</h2>
			<p>Entry Ticket Adult x{adultTicketCount}</p>
			<button
				data-cy="decrementAdult"
				className="size-6 text-gray-700"
				onClick={() => setAdultTicketCount(Math.max(1, adultTicketCount - 1))}
			>
				<MinusCircleIcon />
			</button>
			<span data-cy="adultTicketCount">{adultTicketCount}</span>
			<button
				data-cy="incrementAdult"
				className="size-6 text-gray-700"
				onClick={() => setAdultTicketCount(adultTicketCount + 1)}
			>
				<PlusCircleIcon />
			</button>
			<p>Entry Ticket Child x{childTicketCount}</p>
			<button
				data-cy="decrementChild"
				className="size-6 text-gray-700"
				onClick={() => setChildTicketCount(Math.max(0, childTicketCount - 1))}
			>
				<MinusCircleIcon />
			</button>
			<span data-cy="childTicketCount">{childTicketCount}</span>
			<button
				data-cy="incrementChild"
				className="size-6 text-gray-700"
				onClick={() => setChildTicketCount(childTicketCount + 1)}
			>
				<PlusCircleIcon />
			</button>
			<p>Total: {total} SEK</p>
		</div>
	);
};
