import RelationshipForm from "@/components/RelationshipForm";
import RelationshipList from "@/components/RelationshipList";
import { getAllRelationships, searchRelationships } from "@/lib/actions";

export default async function RelationshipsPage({
	searchParams
}: {
	searchParams: { search?: string; field?: string };
}) {
	let relsResult;

	if (searchParams.search && searchParams.field) {
		relsResult = await searchRelationships(
			searchParams.search,
			searchParams.field
		);
	} else {
		relsResult = await getAllRelationships();
	}

	const relationships = relsResult.success ? relsResult.data : [];

	return (
		<div className="container mx-auto px-4 py-8">
			<div className="mb-8">
				<h1 className="text-4xl font-bold text-gray-800 mb-2">
					Relationship Management
				</h1>
				<p className="text-gray-600">
					Create, update, delete, and search character relationships
				</p>
			</div>

			{/* Search Form */}
			<div className="mb-8 bg-white rounded-xl shadow-lg p-6 border border-gray-100">
				<h2 className="text-2xl font-bold text-gray-800 mb-4">
					Search Relationships
				</h2>
				<form method="get" action="/relationships" className="flex gap-3">
					<select
						name="field"
						required
						className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent outline-none">
						<option value="">Select field...</option>
						<option value="type">Relationship Type</option>
					</select>
					<input
						type="text"
						name="search"
						required
						placeholder="e.g., MENTORS, LOVES, FIGHTS..."
						className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent outline-none"
					/>
					<button
						type="submit"
						className="px-6 py-2 bg-accent-500 text-white font-semibold rounded-lg hover:bg-accent-600 transition">
						Search
					</button>
					<a
						href="/relationships"
						className="px-6 py-2 bg-gray-400 text-white font-semibold rounded-lg hover:bg-gray-500 transition">
						Clear
					</a>
				</form>
				{searchParams.search && (
					<p className="mt-3 text-sm text-gray-600">
						Showing results for{" "}
						<span className="font-semibold">{searchParams.field}</span>: "
						{searchParams.search}"
					</p>
				)}
			</div>

			<div className="grid lg:grid-cols-2 gap-8">
				<RelationshipForm />
				<RelationshipList relationships={relationships} />
			</div>
		</div>
	);
}
