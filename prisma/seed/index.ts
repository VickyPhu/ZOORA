import { db } from "../db";
import { seedBookings } from "./booking";
import { seedTodos } from "./todo";

async function main() {
	await seedTodos();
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
