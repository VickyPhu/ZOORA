"use client";
import { MinusCircleIcon, PlusCircleIcon } from "@heroicons/react/16/solid";
import { useState } from "react";
import Calendar from "./calendar";

export const TicketCounter = () => {
	const [count, setCount] = useState(1);

	const increment = () => setCount((c) => c + 1);
	const decrement = () => setCount((c) => Math.max(1, c - 1));

	return (
		<div>
			<Calendar />
			<p>Entry Ticket</p>
			<button
				data-cy="decrement"
				className="size-6 text-gray-700"
				onClick={decrement}
			>
				<MinusCircleIcon />
			</button>
			<span data-cy="ticket-count">{count}</span>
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
