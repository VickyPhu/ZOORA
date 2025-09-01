import { db } from "@/prisma/db";
import Navbar from "./ui/navbar";
import TodoList from "./ui/todo-list";

export default async function Home() {
	const todos = await db.todo.findMany();

	return (
		<main>
			<Navbar />
			<TodoList defaultTodos={todos} />
		</main>
	);
}
