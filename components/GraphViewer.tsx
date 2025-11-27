"use client";

import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

interface Node extends d3.SimulationNodeDatum {
	id: string;
	label: string;
	role?: string;
	age?: number;
	movieAppearances?: number;
}

interface Link extends d3.SimulationLinkDatum<Node> {
	source: string | Node;
	target: string | Node;
	type: string;
	[key: string]: any;
}

interface GraphData {
	nodes: Node[];
	links: Link[];
}
interface GraphViewerProps {
	data: GraphData;
}

export default function GraphViewer({ data }: GraphViewerProps) {
	const svgRef = useRef<SVGSVGElement>(null);
	const [selectedNode, setSelectedNode] = useState<Node | null>(null);
	const [selectedLink, setSelectedLink] = useState<Link | null>(null);

	useEffect(() => {
		if (!svgRef.current || !data.nodes.length) return;

		// Clear previous graph
		d3.select(svgRef.current).selectAll("*").remove();

		const width = 900;
		const height = 600;

		const svg = d3
			.select(svgRef.current)
			.attr("width", width)
			.attr("height", height)
			.attr("viewBox", [0, 0, width, height]);

		// Create a group for zoom
		const g = svg.append("g");

		// Create zoom behavior
		const zoom = d3
			.zoom<SVGSVGElement, unknown>()
			.scaleExtent([0.1, 4])
			.on("zoom", (event) => {
				g.attr("transform", event.transform);
			});

		svg.call(zoom); // Create simulation
		const simulation = d3
			.forceSimulation<Node>(data.nodes)
			.force(
				"link",
				d3
					.forceLink<Node, Link>(data.links)
					.id((d) => d.id)
					.distance(150)
			)
			.force("charge", d3.forceManyBody().strength(-400))
			.force("center", d3.forceCenter(width / 2, height / 2))
			.force("collision", d3.forceCollide().radius(50));

		// Create arrow marker for directed edges
		svg
			.append("defs")
			.selectAll("marker")
			.data(["arrow"])
			.join("marker")
			.attr("id", "arrow")
			.attr("viewBox", "0 -5 10 10")
			.attr("refX", 25)
			.attr("refY", 0)
			.attr("markerWidth", 6)
			.attr("markerHeight", 6)
			.attr("orient", "auto")
			.append("path")
			.attr("fill", "#9333ea")
			.attr("d", "M0,-5L10,0L0,5");

		// Create links
		const link = g
			.append("g")
			.selectAll("line")
			.data(data.links)
			.join("line")
			.attr("stroke", "#9333ea")
			.attr("stroke-width", 2)
			.attr("marker-end", "url(#arrow)")
			.style("cursor", "pointer")
			.on("click", (event, d) => {
				event.stopPropagation();
				setSelectedLink(d as Link);
				setSelectedNode(null);
			});

		// Create link labels
		const linkLabel = g
			.append("g")
			.selectAll("text")
			.data(data.links)
			.join("text")
			.attr("font-size", 10)
			.attr("fill", "#7e22ce")
			.attr("text-anchor", "middle")
			.attr("dy", -5)
			.text((d) => d.type); // Create nodes
		const node = g
			.append("g")
			.selectAll("circle")
			.data(data.nodes)
			.join("circle")
			.attr("r", 20)
			.attr("fill", "#0ea5e9")
			.attr("stroke", "#0369a1")
			.attr("stroke-width", 2)
			.style("cursor", "pointer")
			.on("click", (event, d) => {
				event.stopPropagation();
				setSelectedNode(d as Node);
				setSelectedLink(null);
			})
			.call(
				d3
					.drag<SVGCircleElement, Node>()
					.on("start", (event, d) => {
						if (!event.active) simulation.alphaTarget(0.3).restart();
						d.fx = d.x;
						d.fy = d.y;
					})
					.on("drag", (event, d) => {
						d.fx = event.x;
						d.fy = event.y;
					})
					.on("end", (event, d) => {
						if (!event.active) simulation.alphaTarget(0);
						d.fx = null;
						d.fy = null;
					}) as any
			);

		// Create labels
		const label = g
			.append("g")
			.selectAll("text")
			.data(data.nodes)
			.join("text")
			.attr("font-size", 12)
			.attr("font-weight", "bold")
			.attr("fill", "#1e293b")
			.attr("text-anchor", "middle")
			.attr("dy", 35)
			.text((d) => d.label); // Update positions on simulation tick
		simulation.on("tick", () => {
			link
				.attr("x1", (d) => (d.source as Node).x!)
				.attr("y1", (d) => (d.source as Node).y!)
				.attr("x2", (d) => (d.target as Node).x!)
				.attr("y2", (d) => (d.target as Node).y!);

			linkLabel
				.attr("x", (d) => ((d.source as Node).x! + (d.target as Node).x!) / 2)
				.attr("y", (d) => ((d.source as Node).y! + (d.target as Node).y!) / 2);

			node.attr("cx", (d) => d.x!).attr("cy", (d) => d.y!);

			label.attr("x", (d) => d.x!).attr("y", (d) => d.y!);
		});

		// Click on background to deselect
		svg.on("click", () => {
			setSelectedNode(null);
			setSelectedLink(null);
		});

		return () => {
			simulation.stop();
		};
	}, [data]);

	return (
		<div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
			<h2 className="text-2xl font-bold text-gray-800 mb-6">
				Graph Visualization
			</h2>

			<div className="flex gap-6">
				<div className="flex-1">
					<div className="border border-gray-200 rounded-lg overflow-hidden bg-gradient-to-br from-gray-50 to-blue-50">
						<svg ref={svgRef}></svg>
					</div>

					<div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
						<p className="text-sm text-blue-800">
							<strong>💡 Tips:</strong> Click nodes/relationships to view
							details. Drag nodes to reposition. Scroll to zoom.
						</p>
					</div>
				</div>

				<div className="w-80">
					<div className="sticky top-6">
						{selectedNode ? (
							<div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg p-4 border border-primary-200">
								<h3 className="text-lg font-bold text-primary-900 mb-3">
									Node Details
								</h3>
								<div className="space-y-2 text-sm">
									<div className="flex justify-between">
										<span className="font-medium text-primary-700">Name:</span>
										<span className="text-primary-900">
											{selectedNode.label}
										</span>
									</div>
									{selectedNode.role && (
										<div className="flex justify-between">
											<span className="font-medium text-primary-700">
												Role:
											</span>
											<span className="text-primary-900">
												{selectedNode.role}
											</span>
										</div>
									)}
									{selectedNode.age !== undefined && (
										<div className="flex justify-between">
											<span className="font-medium text-primary-700">Age:</span>
											<span className="text-primary-900">
												{selectedNode.age}
											</span>
										</div>
									)}
									{selectedNode.movieAppearances !== undefined && (
										<div className="flex justify-between">
											<span className="font-medium text-primary-700">
												Appearances:
											</span>
											<span className="text-primary-900">
												{selectedNode.movieAppearances}
											</span>
										</div>
									)}
								</div>
							</div>
						) : selectedLink ? (
							<div className="bg-gradient-to-br from-accent-50 to-accent-100 rounded-lg p-4 border border-accent-200">
								<h3 className="text-lg font-bold text-accent-900 mb-3">
									Relationship Details
								</h3>
								<div className="space-y-2 text-sm">
									<div className="flex justify-between">
										<span className="font-medium text-accent-700">Type:</span>
										<span className="text-accent-900">{selectedLink.type}</span>
									</div>
									<div className="flex justify-between">
										<span className="font-medium text-accent-700">From:</span>
										<span className="text-accent-900">
											{typeof selectedLink.source === "string"
												? selectedLink.source
												: selectedLink.source.id}
										</span>
									</div>
									<div className="flex justify-between">
										<span className="font-medium text-accent-700">To:</span>
										<span className="text-accent-900">
											{typeof selectedLink.target === "string"
												? selectedLink.target
												: selectedLink.target.id}
										</span>
									</div>
									{Object.entries(selectedLink).map(([key, value]) => {
										if (
											key !== "source" &&
											key !== "target" &&
											key !== "type" &&
											key !== "index"
										) {
											return (
												<div key={key} className="flex justify-between">
													<span className="font-medium text-accent-700">
														{key}:
													</span>
													<span className="text-accent-900">
														{String(value)}
													</span>
												</div>
											);
										}
										return null;
									})}
								</div>
							</div>
						) : (
							<div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
								<h3 className="text-lg font-bold text-gray-800 mb-2">
									Selection Info
								</h3>
								<p className="text-sm text-gray-600">
									Click on a node or relationship to view its details here.
								</p>
							</div>
						)}

						<div className="mt-4 bg-white rounded-lg p-4 border border-gray-200">
							<h3 className="text-lg font-bold text-gray-800 mb-3">Legend</h3>
							<div className="space-y-2 text-sm">
								<div className="flex items-center gap-2">
									<div className="w-5 h-5 rounded-full bg-primary-500 border-2 border-primary-700"></div>
									<span className="text-gray-700">Character Node</span>
								</div>
								<div className="flex items-center gap-2">
									<div className="w-8 h-0.5 bg-accent-600"></div>
									<span className="text-gray-700">Relationship</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
