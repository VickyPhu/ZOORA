"use client";

import logo from "@/public/ZOORA.png";
import { TicketIcon } from "@heroicons/react/20/solid";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
	return (
		<header className="bg-[#69896E]">
			<nav className="max-w-4xl mx-auto p-2 flex items-center justify-between">
				{/* Left empty div for spacing */}
				<div className="w-1/3"></div>
				<Link href="/" className="flex flex-col items-center text-center w-1/3">
					<Image src={logo} alt="ZOORA" width={130} />
				</Link>
				<Link
					href="/booking"
					data-cy="bookTicket"
					className="flex items-center gap-2 w-1/3 justify-end"
				>
					<p className="text-[20px] font-semibold font-body hidden sm:block">
						Book Tickets
					</p>
					<TicketIcon className="w-8 h-8 md:w-6 md:h-6" />
				</Link>
			</nav>
		</header>
	);
}
