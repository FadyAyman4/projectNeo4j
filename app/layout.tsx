import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
	title: "Neo4j Movie Graph Manager",
	description: "Manage movie character relationships with Neo4j"
};

export default function RootLayout({
	children
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body className={inter.className}>
				<nav className="bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg">
					<div className="container mx-auto px-4">
						<div className="flex items-center justify-between h-16">
							<Link
								href="/"
								className="text-2xl font-bold hover:text-primary-100 transition">
								🎬 Movie Graph
							</Link>
							<div className="flex gap-6">
								<Link
									href="/"
									className="hover:text-primary-100 transition font-medium">
									Dashboard
								</Link>
								<Link
									href="/nodes"
									className="hover:text-primary-100 transition font-medium">
									Characters
								</Link>
								<Link
									href="/relationships"
									className="hover:text-primary-100 transition font-medium">
									Relationships
								</Link>
								<Link
									href="/visualize"
									className="hover:text-primary-100 transition font-medium">
									Visualize
								</Link>
							</div>
						</div>
					</div>
				</nav>
				<main className="min-h-screen">{children}</main>
				<footer className="bg-gray-800 text-white py-6 mt-12">
					<div className="container mx-auto px-4 text-center">
						<p className="text-sm">
							Built with Next.js 14, Neo4j, and TailwindCSS • Movie Character
							Graph Database
						</p>
					</div>
				</footer>
			</body>
		</html>
	);
}
