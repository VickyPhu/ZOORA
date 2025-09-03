"use client";
import { MinusCircleIcon, PlusCircleIcon } from "@heroicons/react/16/solid";
import { useBooking } from "../providers/booking-provider";
import TicketDatePicker from "./ticketDatePicker";

export const TicketCounter = () => {
	const { ticketCount, setTicketCount, pricePerTicket, setTotal } =
		useBooking();

	const increment = () => {
		const newCount = ticketCount + 1;
		setTicketCount(newCount);
		setTotal(newCount * pricePerTicket);
	};

	const decrement = () => {
		const newCount = Math.max(1, ticketCount - 1);
		setTicketCount(newCount);
		setTotal(newCount * pricePerTicket);
	};

	return (
		<div>
			<TicketDatePicker />
			<p>Entry Ticket {ticketCount}x</p>
			<p>Total: ${ticketCount * pricePerTicket}</p>
			<button
				data-cy="decrement"
				className="size-6 text-gray-700"
				onClick={decrement}
			>
				<MinusCircleIcon />
			</button>
			<span data-cy="ticket-count">{ticketCount}</span>
			<button
				data-cy="increment"
				className="size-6 text-gray-700"
				onClick={increment}
			>
				<PlusCircleIcon />
			</button>
		</div>
	);
};
