"use client";

import { useState } from "react";
import { AnimalsInfo } from "../data";
import { getAnimalActivity } from "../utils/getAnimalActivity";

interface Props {
	item: AnimalsInfo;
}

export function Card({ item }: Props) {
	const [open, setOpen] = useState(false);
	const currentActivity = getAnimalActivity(item.title);
	return (
		<div className="bg-[#F4FFE4] p-6 rounded mt-2">
			<h2 className="text-3xl font-semibold text-center font-heading">{item.title}</h2>
			<p className="text-center py-3">{item.description}</p>
			<div className="flex justify-center items-center">
				<button
					className="bg-[#e1b89d] py-2 px-4 rounded cursor-pointer hover:bg-[#eec4a7] transition"
					onClick={() => setOpen(!open)}
				>
					{open ? "Close" : "Read More"}
				</button>
			</div>

			{open && (
				<div>
					{item.imageUrl && (
						<img className="my-4" src={item.imageUrl} alt={item.title} />
					)}
					<p className="pb-2">
						<strong>Current activity:</strong> {currentActivity}
					</p>
					{item.content.map((fact, i) => (
						<p key={i}>
							<strong>{fact.title}: </strong>
							{fact.text}
						</p>
					))}
				</div>
			)}
		</div>
	);
}
