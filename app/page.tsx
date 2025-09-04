import { mockedInfo } from "./data";
import { CardList } from "./ui/card-list";

export default async function Home() {
	return (
		<main>
			<h1 className="font-heading text-5xl text-center p-4">ZOORAS Animals</h1>
			<CardList items={mockedInfo} />
		</main>
	);
}
