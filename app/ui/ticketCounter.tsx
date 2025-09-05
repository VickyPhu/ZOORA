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
		<div className="flex flex-col justify-center md:flex-row md:gap-4">
			<TicketDatePicker />
			<div className="flex-col">
				<div>
					<h2 className="font-heading text-2xl pt-2 pb-1 md:pt-4">Prices</h2>
					<p className="mb-2">Free for children under 5</p>
					<p>
						<strong>Adult:</strong> 129 SEK
					</p>
					<p>
						<strong>Child (5-15):</strong> 79 SEK
					</p>
				</div>
				<h2 className="font-heading text-2xl pt-2 md:pt-4">Select Tickets</h2>
				<div className="grid grid-cols-2 items-center pt-4">
					<p>Entry Ticket Adult x{adultTicketCount} </p>
					<div className="flex items-center gap-2 justify-end">
						<button
							data-cy="decrementAdult"
							className="size-6 text-[#213725]"
							onClick={() =>
								setAdultTicketCount(Math.max(1, adultTicketCount - 1))
							}
						>
							<MinusCircleIcon />
						</button>
						<span data-cy="adultTicketCount">{adultTicketCount}</span>
						<button
							data-cy="incrementAdult"
							className="size-6 text-[#213725]"
							onClick={() => setAdultTicketCount(adultTicketCount + 1)}
						>
							<PlusCircleIcon />
						</button>
					</div>
				</div>
				<div className="grid grid-cols-2 items-center pt-4">
					<p>Entry Ticket Child x{childTicketCount} </p>
					<div className="flex items-center gap-2 justify-end">
						<button
							data-cy="decrementChild"
							className="size-6 text-[#213725]"
							onClick={() =>
								setChildTicketCount(Math.max(0, childTicketCount - 1))
							}
						>
							<MinusCircleIcon />
						</button>
						<span data-cy="childTicketCount">{childTicketCount}</span>
						<button
							data-cy="incrementChild"
							className="size-6 text-[#213725]"
							onClick={() => setChildTicketCount(childTicketCount + 1)}
						>
							<PlusCircleIcon />
						</button>
					</div>
				</div>
				<p className="pt-4">
					<strong>Total:</strong> {total} SEK
				</p>
			</div>
		</div>
	);
};
