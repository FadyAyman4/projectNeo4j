import Link from "next/link";
import { initializeSampleData } from "@/lib/neo4j";

export default async function Home() {
	// Initialize sample data on first load
	await initializeSampleData();

	return (
		<div className="container mx-auto px-4 py-12">
			<div className="text-center mb-12">
				<h1 className="text-5xl font-bold text-gray-800 mb-4">
					Movie Character Graph Database
				</h1>
				<p className="text-xl text-gray-600 max-w-2xl mx-auto">
					Explore and manage the Matrix universe character relationships using
					Neo4j graph database
				</p>
			</div>

			<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
				<div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-primary-500 hover:shadow-xl transition-shadow">
					<div className="text-3xl mb-3">👥</div>
					<h3 className="text-xl font-bold text-gray-800 mb-2">Characters</h3>
					<p className="text-gray-600 mb-4 text-sm">
						Create, update, delete, and search character nodes
					</p>
					<Link
						href="/nodes"
						className="inline-block bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition text-sm font-medium">
						Manage Characters
					</Link>
				</div>

				<div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-accent-500 hover:shadow-xl transition-shadow">
					<div className="text-3xl mb-3">🔗</div>
					<h3 className="text-xl font-bold text-gray-800 mb-2">
						Relationships
					</h3>
					<p className="text-gray-600 mb-4 text-sm">
						Define and manage connections between characters
					</p>
					<Link
						href="/relationships"
						className="inline-block bg-accent-500 text-white px-4 py-2 rounded-lg hover:bg-accent-600 transition text-sm font-medium">
						Manage Relations
					</Link>
				</div>

				<div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-green-500 hover:shadow-xl transition-shadow">
					<div className="text-3xl mb-3">🔍</div>
					<h3 className="text-xl font-bold text-gray-800 mb-2">Search</h3>
					<p className="text-gray-600 mb-4 text-sm">
						Find nodes and relationships by various criteria
					</p>
					<Link
						href="/nodes"
						className="inline-block bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition text-sm font-medium">
						Start Searching
					</Link>
				</div>

				<div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-blue-500 hover:shadow-xl transition-shadow">
					<div className="text-3xl mb-3">📊</div>
					<h3 className="text-xl font-bold text-gray-800 mb-2">Visualize</h3>
					<p className="text-gray-600 mb-4 text-sm">
						Interactive D3.js graph visualization of your data
					</p>
					<Link
						href="/visualize"
						className="inline-block bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition text-sm font-medium">
						View Graph
					</Link>
				</div>
			</div>

			<div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl shadow-lg p-8 border border-primary-100">
				<h2 className="text-2xl font-bold text-gray-800 mb-4">Features</h2>
				<div className="grid md:grid-cols-2 gap-6">
					<div>
						<h3 className="font-semibold text-primary-700 mb-2">
							✨ Full CRUD Operations
						</h3>
						<ul className="space-y-1 text-sm text-gray-700">
							<li>• Create nodes with properties</li>
							<li>• Create relationships with properties</li>
							<li>• Update node and relationship properties</li>
							<li>• Delete nodes, relationships, and specific properties</li>
						</ul>
					</div>
					<div>
						<h3 className="font-semibold text-accent-700 mb-2">
							🔎 Advanced Search
						</h3>
						<ul className="space-y-1 text-sm text-gray-700">
							<li>• Search nodes by name, role, or age</li>
							<li>• Search relationships by type</li>
							<li>• Filter and find specific graph patterns</li>
							<li>• Real-time results with server actions</li>
						</ul>
					</div>
				</div>
			</div>

			<div className="mt-12 bg-white rounded-xl shadow-lg p-8 border border-gray-100">
				<h2 className="text-2xl font-bold text-gray-800 mb-4">
					Dataset: Matrix Character Graph
				</h2>
				<p className="text-gray-600 mb-4">
					This application uses a movie character interaction graph featuring
					characters from The Matrix trilogy. The graph includes:
				</p>
				<div className="grid md:grid-cols-3 gap-4 text-sm">
					<div className="bg-primary-50 p-4 rounded-lg">
						<div className="font-semibold text-primary-700 mb-2">
							Characters
						</div>
						<p className="text-gray-600">
							Neo, Morpheus, Trinity, Agent Smith, Oracle, and more
						</p>
					</div>
					<div className="bg-accent-50 p-4 rounded-lg">
						<div className="font-semibold text-accent-700 mb-2">
							Relationships
						</div>
						<p className="text-gray-600">
							MENTORS, LOVES, FIGHTS, GUIDES, BETRAYS, TRUSTS
						</p>
					</div>
					<div className="bg-green-50 p-4 rounded-lg">
						<div className="font-semibold text-green-700 mb-2">Properties</div>
						<p className="text-gray-600">
							Role, age, movie appearances, strength, intensity
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
