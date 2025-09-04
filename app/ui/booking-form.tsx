"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useBooking } from "../providers/booking-provider";
import { BookingFormData, bookingSchema } from "../utils/validation";
import BookingModal from "./booking-modal";

export default function BookingForm() {
	const { selectedDate } = useBooking();
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<BookingFormData>({
		resolver: zodResolver(bookingSchema),
	});

	const [modalOpen, setModalOpen] = useState(false);
	const [formData, setFormData] = useState<BookingFormData | null>(null);

	const onSubmit = (data: BookingFormData) => {
		if (!selectedDate) {
			alert("Please select a date");
			return;
		}
		setFormData(data);
		setModalOpen(true);
	};

	return (
		<>
			<div className="flex justify-center mt-10 mb-6">
				<form
					data-cy="bookingForm"
					onSubmit={handleSubmit(onSubmit)}
					className="w-full max-w-lg space-y-6 p-6 rounded-xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.3)] flex flex-col items-center"
				>
					<h2 className="text-center font-heading text-2xl">
						Contact Information
					</h2>
					<div className="flex gap-4">
						<div className="flex flex-col w-full">
							<input
								{...register("firstName")}
								placeholder="First name"
								data-cy="firstNameInput"
								className="w-full p-2 border rounded bg-[#fafafa]"
							/>
							{errors.firstName && (
								<span
									data-cy="firstNameError"
									className="text-red-700 text-sm mt-1"
								>
									{errors.firstName.message}
								</span>
							)}
						</div>
						<div className="flex flex-col w-full">
							<input
								{...register("lastName")}
								placeholder="Last name"
								data-cy="lastNameInput"
								className="w-full p-2 border rounded bg-[#fafafa]"
							/>
							{errors.lastName && (
								<span
									data-cy="lastNameError"
									className="text-red-700 text-sm mt-1"
								>
									{errors.lastName.message}
								</span>
							)}
						</div>
					</div>

					<div className="flex gap-4">
						<div className="flex flex-col w-full">
							<input
								{...register("email")}
								placeholder="E-mail"
								data-cy="emailInput"
								className="w-full p-2 border rounded bg-[#fafafa]"
							/>
							{errors.email && (
								<span
									data-cy="emailError"
									className="text-red-700 text-sm mt-1"
								>
									{errors.email.message}
								</span>
							)}
						</div>

						<div className="flex flex-col w-full">
							<input
								{...register("phone")}
								placeholder="Phone"
								data-cy="phoneInput"
								className="w-full p-2 border rounded bg-[#fafafa]"
							/>
							{errors.phone && (
								<span
									data-cy="phoneError"
									className="text-red-700 text-sm mt-1"
								>
									{errors.phone.message}
								</span>
							)}
						</div>
					</div>

					<button
						type="submit"
						data-cy="submitBooking"
						className="bg-[#e1b89d] py-2 px-4 rounded cursor-pointer hover:bg-[#eec4a7] transition"
					>
						Book Tickets
					</button>
				</form>

				{modalOpen && formData && (
					<BookingModal
						formData={formData}
						onClose={() => setModalOpen(false)}
					/>
				)}
			</div>
		</>
	);
}
