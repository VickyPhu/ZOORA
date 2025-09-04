import { AnimalsInfo } from "../data";
import { Card } from "./card";

interface Props {
	items: AnimalsInfo[];
}

export function CardList({ items }: Props) {
	return (
		<div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start mt-4">
			{items.map((item) => (
				<Card key={item.id} item={item} />
			))}
		</div>
	);
}
