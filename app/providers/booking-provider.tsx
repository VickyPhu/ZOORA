"use client";

import { createContext, ReactNode, useContext, useState } from "react";

interface BookingContextType {
	adultTicketCount: number;
	setAdultTicketCount: (count: number) => void;
	childTicketCount: number;
	setChildTicketCount: (count: number) => void;
	selectedDate: Date | null;
	setSelectedDate: (date: Date | null) => void;
	total: number;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
	const [adultTicketCount, setAdultTicketCount] = useState(1);
	const [childTicketCount, setChildTicketCount] = useState(1);
	const [selectedDate, setSelectedDate] = useState<Date | null>(null);

	const adultTicketPrice = 129;
	const childTicketPrice = 79;

	const total =
		adultTicketCount * adultTicketPrice + childTicketCount * childTicketPrice;

	return (
		<BookingContext.Provider
			value={{
				adultTicketCount,
				childTicketCount,
				setAdultTicketCount,
				setChildTicketCount,
				selectedDate,
				setSelectedDate,
				total,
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
