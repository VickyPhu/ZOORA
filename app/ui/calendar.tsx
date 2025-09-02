"use client";

import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function TicketDatePicker() {
	const [selectedDate, setSelectedDate] = useState<Date | null>(null);
	const [today, setToday] = useState<Date | null>(null);

	useEffect(() => {
		setToday(new Date());
	}, []);

	return (
		<div>
			<h2>Choose a date</h2>
			{today && (
				<DatePicker
					selected={selectedDate}
					onChange={(date) => setSelectedDate(date)}
					minDate={today}
					inline
				/>
			)}
			{selectedDate && (
				<p>
					Chosen date: {""}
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
