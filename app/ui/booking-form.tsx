"use client";

export default function BookingForm() {
	return (
		<form data-cy="bookingForm">
			<div>
				<input name="First name"></input>
				<input name="Last name"></input>
			</div>
			<div>
				<input name="E-mail"></input>
				<input name="Phone"></input>
			</div>
			<button type="submit">Book Tickets</button>
		</form>
	);
}
