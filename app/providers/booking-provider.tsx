"use client";

import { createContext, ReactNode, useContext, useState } from "react";

interface BookingContextType {
	ticketCount: number;
	setTicketCount: (count: number) => void;
	selectedDate: Date | null;
	setSelectedDate: (date: Date | null) => void;
	total: number;
	setTotal: (total: number) => void;
	pricePerTicket: number;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
	const [ticketCount, setTicketCount] = useState(1);
	const [selectedDate, setSelectedDate] = useState<Date | null>(null);
	const [total, setTotal] = useState(129);
	const pricePerTicket = 129;

	return (
		<BookingContext.Provider
			value={{
				ticketCount,
				setTicketCount,
				selectedDate,
				setSelectedDate,
				total,
				setTotal,
				pricePerTicket,
			}}
		>
			{children}
		</BookingContext.Provider>
	);
}

export function useBooking() {
	const context = useContext(BookingContext);
	if (!context) {
		throw new Error("useBooking must be used inside a BookingProvider");
	}
	return context;
}
