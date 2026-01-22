import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ConvexClientProvider } from "../lib/convex-provider";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Quotes - Daily Inspiration & Wisdom",
	description:
		"Elegant quotes with dark mode support. Discover daily inspiration, wisdom, and motivation from great minds with thoughtful typography.",
	keywords: [
		"quotes",
		"inspiration",
		"motivation",
		"wisdom",
		"elegant",
		"minimalist",
		"dark mode",
	],
	authors: [{ name: "Quotes" }],
	openGraph: {
		title: "Quotes - Daily Inspiration",
		description:
			"Elegant quotes with dark mode support and thoughtful typography.",
		type: "website",
	},
};

export default function RootLayout(props: LayoutProps<"/">) {
	return (
		<html lang="en">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<ConvexClientProvider>{props.children}</ConvexClientProvider>
			</body>
		</html>
	);
}
