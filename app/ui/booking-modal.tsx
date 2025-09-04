"use client";

import { useRouter } from "next/navigation";
import { useBooking } from "../providers/booking-provider";
import { BookingFormData } from "../utils/validation";

interface Props {
	formData: BookingFormData;
	onClose: () => void;
}

export default function BookingModal({ formData, onClose }: Props) {
	const { adultTicketCount, childTicketCount, selectedDate, total } =
		useBooking();

	const router = useRouter();

	const handleConfirm = async () => {
		const payload = {
			...formData,
			tickets: [
				{ type: "adult", quantity: adultTicketCount, price: 129 },
				{ type: "child", quantity: childTicketCount, price: 79 },
			],
			date: selectedDate?.toISOString(),
			total,
		};

		const res = await fetch("/api/booking", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload),
		});

		if (res.ok) {
			const { booking } = await res.json();
			router.push(`/confirmation?id=${booking.id}`);
		} else {
			alert("Failed to create booking");
		}
	};

	return (
		<>
			<div data-cy="bookingModal">
				<div>
					<h2>Review Your Booking</h2>
					<div>
						<p>
							Name: {formData.firstName} {formData.lastName}
						</p>
						<p>Email: {formData.email}</p>
						<p>Phone: {formData.phone}</p>
						<p>
							Date: {""}{" "}
							{selectedDate?.toLocaleDateString("en-us", {
								weekday: "long",
								year: "numeric",
								month: "short",
								day: "numeric",
							})}
						</p>
						<div>
							<p>Adult tickets: {adultTicketCount}</p>
							<p>Child tickets: {childTicketCount}</p>
							<p>Total: {total} SEK</p>
						</div>
						<div>
							<button onClick={onClose}>Cancel</button>
							<button onClick={handleConfirm} data-cy="confirmBooking">
								Purchase Tickets
							</button>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
