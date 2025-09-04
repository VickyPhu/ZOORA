import type { Metadata } from "next";
import { Concert_One, Poppins } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "./providers/booking-provider";
import Footer from "./ui/footer";
import Navbar from "./ui/header";

const concertOne = Concert_One({
	subsets: ["latin"],
	weight: "400", // Concert One har bara ett vikt (400)
	variable: "--font-concert",
});

const poppins = Poppins({
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700"],
	variable: "--font-poppins",
});

export const metadata: Metadata = {
	title: "Zoora",
	description: "Book your adventure with Zoora Safari Park",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={`${poppins.variable} ${concertOne.variable}`}>
			<body className="min-h-screen bg-[#DAE4CA]">
				<BookingProvider>
					<Navbar />
					<main className="max-w-5xl mx-auto p-4">{children}</main>
					<Footer />
				</BookingProvider>
			</body>
		</html>
	);
}
