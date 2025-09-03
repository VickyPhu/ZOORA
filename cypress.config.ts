import { spawn } from "child_process";
import { defineConfig } from "cypress";
import { MongoMemoryReplSet } from "mongodb-memory-server";
import waitOn from "wait-on";

export default defineConfig({
	e2e: {
		baseUrl: "http://localhost:3100",
		async setupNodeEvents(on) {
			// 1. Create an in-memory database (replica set annars gnäller prisma)
			const mongo = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
			const dbUri = mongo.getUri("cypress-test");

			// 2. Starta Next.js servern (på en annan port son ansluter till 1)
			const server = spawn(
				"npx",
				["next", "dev", "--turbopack", "-p", "3100"],
				{
					env: {
						...process.env,
						NODE_ENV: "test",
						DATABASE_URL: dbUri,
						PORT: "3100",
					},
					stdio: "inherit", // ärver från huvudprocessen
				}
			);

			// 3. Vänta på att Next.js servern är igång innan Cypress kör vidare
			await waitOn({ resources: ["http://localhost:3100"], timeout: 60_000 });

			// 4. Städa upp processerna dvs databasen och Next.js serven
			const cleanup = async () => {
				server.kill();
				await mongo.stop();
			};

			on("after:run", cleanup);
			process.on("SIGTERM", cleanup);

			// 5. Reseeda om databasen så att testerna blir oberoende av varandra
			process.env.DATABASE_URL = dbUri;
			on("task", {
				async reseed() {
					const { db } = await import("./prisma/db");
					const { seedTodos } = await import("./prisma/seed/todo");
					await db.todo.deleteMany();
					await seedTodos();
					const { seedBookings } = await import("./prisma/seed/booking");
					await db.booking.deleteMany();
					await seedBookings();

					return null;
				},
			});
		},
	},
});
