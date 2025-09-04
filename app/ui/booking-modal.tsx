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
		<div
			className="fixed inset-0 flex items-center justify-center z-50 p-4"
			style={{ backgroundColor: "rgba(0, 0, 0, 0.88)" }}
		>
			{/* Modal */}
			<div
				className="bg-[#F4FFE4] rounded-xl p-6 w-full max-w-md"
				data-cy="bookingModal"
			>
				<h2 className="text-2xl font-heading mb-4 text-center">
					Review Your Booking
				</h2>

				<div className="space-y-2">
					<p>
						<strong>Name:</strong> {formData.firstName} {formData.lastName}
					</p>
					<p>
						<strong>Email:</strong> {formData.email}
					</p>
					<p>
						<strong>Phone:</strong> {formData.phone}
					</p>
					<p>
						<strong>Date:</strong>{" "}
						{selectedDate?.toLocaleDateString("en-us", {
							weekday: "long",
							year: "numeric",
							month: "short",
							day: "numeric",
						})}
					</p>
				</div>

				<div className="mt-4 space-y-1">
					<p>
						<strong>Entry Ticket Adult:</strong> x{adultTicketCount}
					</p>
					<p>
						<strong>Entry Ticket Child:</strong> x{childTicketCount}
					</p>
					<p className="mt-6">
						<strong>Total:</strong> {total} SEK
					</p>
				</div>

				<div className="mt-6 flex justify-between">
					<button
						onClick={onClose}
						className="bg-[#e1b89d] py-2 px-4 rounded cursor-pointer hover:bg-[#eec4a7] transition"
					>
						Cancel
					</button>
					<button
						onClick={handleConfirm}
						data-cy="confirmBooking"
						className="bg-[#e1b89d] py-2 px-4 rounded cursor-pointer hover:bg-[#eec4a7] transition"
					>
						Purchase Tickets
					</button>
				</div>
			</div>
		</div>
	);
}
