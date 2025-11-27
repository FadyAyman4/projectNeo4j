import GraphViewer from "@/components/GraphViewer";
import { getGraphData } from "@/lib/actions";

export default async function VisualizePage() {
	const result = await getGraphData();
	const graphData = result.success ? result.data : { nodes: [], links: [] };

	return (
		<div className="container mx-auto px-4 py-8">
			<div className="mb-8">
				<h1 className="text-4xl font-bold text-gray-800 mb-2">
					Graph Visualization
				</h1>
				<p className="text-gray-600">
					Interactive D3.js visualization of the character relationship graph
				</p>
			</div>

			{graphData.nodes.length === 0 ? (
				<div className="bg-white rounded-xl shadow-lg p-12 text-center border border-gray-100">
					<div className="text-6xl mb-4">📊</div>
					<h2 className="text-2xl font-bold text-gray-800 mb-2">
						No Data Available
					</h2>
					<p className="text-gray-600 mb-6">
						There are no characters in the database yet. Create some characters
						and relationships to see the graph.
					</p>
					<a
						href="/nodes"
						className="inline-block bg-primary-500 text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition font-semibold">
						Create Characters
					</a>
				</div>
			) : (
				<GraphViewer data={graphData} />
			)}
		</div>
	);
}
