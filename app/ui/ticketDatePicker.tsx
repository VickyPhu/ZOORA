"use client";

import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useBooking } from "../providers/booking-provider";

export default function TicketDatePicker() {
	const { selectedDate, setSelectedDate } = useBooking();
	const [today, setToday] = useState<Date | null>(null);

	useEffect(() => {
		setToday(new Date());
	}, []);

	// Create a UTC date at midnight so the selected day stays the same regardless of timezone
	const handleChange = (date: Date | null) => {
		if (!date) return;

		const utcDate = new Date(
			Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
		);
		setSelectedDate(utcDate);
	};

	return (
		<div>
			<h2 className="font-heading text-2xl pb-2 pt-2 md:pt-4">Choose a date</h2>
			{today && (
				<DatePicker
					selected={selectedDate ? new Date(selectedDate) : null}
					onChange={handleChange}
					minDate={today}
					inline
				/>
			)}
			{selectedDate && (
				<p>
					<strong>Chosen date:</strong> {""}
					<span>
						{selectedDate.toLocaleDateString("en-US", {
							weekday: "long",
							year: "numeric",
							month: "short",
							day: "numeric",
						})}
					</span>
				</p>
			)}
		</div>
	);
}
