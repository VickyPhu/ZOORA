import { db } from "../db";
import { seedBookings } from "./booking";

async function main() {
	await seedBookings();
}

main()
	.then(async () => {
		await db.$disconnect();
	})
	.catch(async (e) => {
		console.error(e);
		await db.$disconnect();
		process.exit(1);
	});
