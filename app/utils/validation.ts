import z from "zod";

export const bookingSchema = z.object({
	firstName: z.string().min(1, "First name is required"),
	lastName: z.string().min(1, "Last name is required"),
	email: z.string().email("Invalid E-mail address"),
	phone: z.string().regex(/^(\+46|0)[0-9]{7,12}$/, "Invalid phone number"),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
