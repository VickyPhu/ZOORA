"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { BookingFormData, bookingSchema } from "../utils/validation";

export default function BookingForm() {
	const router = useRouter();

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<BookingFormData>({
		resolver: zodResolver(bookingSchema),
	});

	const onSubmit = (data: BookingFormData) => {
		console.log("Booking data:", data);
		// todo: save to db
		router.push("/confirmation");
	};

	return (
		<form data-cy="bookingForm" onSubmit={handleSubmit(onSubmit)}>
			<div>
				<input
					{...register("firstName")}
					placeholder="First name"
					data-cy="firstNameInput"
				/>
				{errors.firstName && (
					<span data-cy="firstNameError">{errors.firstName.message}</span>
				)}

				<input
					{...register("lastName")}
					placeholder="Last name"
					data-cy="lastNameInput"
				/>
				{errors.lastName && (
					<span data-cy="lastNameError">{errors.lastName.message}</span>
				)}
			</div>

			<div>
				<input
					{...register("email")}
					placeholder="E-mail"
					data-cy="emailInput"
				/>
				{errors.email && (
					<span data-cy="emailError">{errors.email.message}</span>
				)}

				<input
					{...register("phone")}
					placeholder="Phone"
					data-cy="phoneInput"
				/>
				{errors.phone && (
					<span data-cy="phoneError">{errors.phone.message}</span>
				)}
			</div>

			<button type="submit" data-cy="submitBooking">
				Book Tickets
			</button>
		</form>
	);
}
