"use client";

import Link from "next/link";

export default function Navbar() {
	return (
		<div>
			<nav>
				<Link href="/">Home</Link>
				<Link href="/booking" data-cy="bookTicket">
					Book Tickets
				</Link>
			</nav>
		</div>
	);
}
