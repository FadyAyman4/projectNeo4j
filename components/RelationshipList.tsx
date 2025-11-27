"use client";

import {
	deleteRelationship,
	deleteRelationshipProperty,
	updateRelationship
} from "@/lib/actions";
import { useState } from "react";

interface Relationship {
	identity: string;
	startNode: string;
	endNode: string;
	type: string;
	properties: Record<string, any>;
}

interface RelationshipListProps {
	relationships: Relationship[];
}

export default function RelationshipList({
	relationships
}: RelationshipListProps) {
	const [editingRel, setEditingRel] = useState<string | null>(null);
	const [message, setMessage] = useState("");
	const [isSuccess, setIsSuccess] = useState(false);
	const [propertiesJson, setPropertiesJson] = useState("");

	async function handleDelete(
		startNode: string,
		endNode: string,
		type: string
	) {
		if (!confirm(`Delete relationship ${startNode} -[${type}]-> ${endNode}?`))
			return;

		const result = await deleteRelationship(startNode, endNode, type);
		setMessage(result.message);
		setIsSuccess(result.success);
		setTimeout(() => setMessage(""), 3000);
	}

	async function handleDeleteProperty(
		startNode: string,
		endNode: string,
		type: string,
		property: string
	) {
		if (!confirm(`Delete property '${property}' from this relationship?`))
			return;

		const result = await deleteRelationshipProperty(
			startNode,
			endNode,
			type,
			property
		);
		setMessage(result.message);
		setIsSuccess(result.success);
		setTimeout(() => setMessage(""), 3000);
	}

	async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		const result = await updateRelationship(formData);

		setMessage(result.message);
		setIsSuccess(result.success);
		setEditingRel(null);
		setTimeout(() => setMessage(""), 3000);
	}

	function startEdit(rel: Relationship) {
		setEditingRel(rel.identity);
		setPropertiesJson(JSON.stringify(rel.properties, null, 2));
	}

	return (
		<div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
			<h2 className="text-2xl font-bold text-gray-800 mb-6">Relationships</h2>

			{message && (
				<div
					className={`mb-4 p-4 rounded-lg ${
						isSuccess
							? "bg-green-50 text-green-800 border border-green-200"
							: "bg-red-50 text-red-800 border border-red-200"
					}`}>
					{message}
				</div>
			)}

			{relationships.length === 0 ? (
				<p className="text-gray-500 text-center py-8">No relationships found</p>
			) : (
				<div className="space-y-4">
					{relationships.map((rel) => (
						<div
							key={rel.identity}
							className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
							{editingRel === rel.identity ? (
								<form onSubmit={handleUpdate} className="space-y-3">
									<input type="hidden" name="startNode" value={rel.startNode} />
									<input type="hidden" name="endNode" value={rel.endNode} />
									<input type="hidden" name="type" value={rel.type} />

									<div>
										<label className="block text-sm font-medium text-gray-700 mb-1">
											Properties (JSON)
										</label>
										<textarea
											name="properties"
											value={propertiesJson}
											onChange={(e) => setPropertiesJson(e.target.value)}
											rows={4}
											className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none font-mono text-sm"
										/>
									</div>

									<div className="flex gap-2">
										<button
											type="submit"
											className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
											Save
										</button>
										<button
											type="button"
											onClick={() => setEditingRel(null)}
											className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition">
											Cancel
										</button>
									</div>
								</form>
							) : (
								<>
									<div className="flex justify-between items-start mb-3">
										<div>
											<div className="flex items-center gap-2 text-lg">
												<span className="font-semibold text-gray-800">
													{rel.startNode}
												</span>
												<span className="text-gray-400">→</span>
												<span className="px-3 py-1 bg-accent-100 text-accent-700 rounded-full text-sm font-medium">
													{rel.type}
												</span>
												<span className="text-gray-400">→</span>
												<span className="font-semibold text-gray-800">
													{rel.endNode}
												</span>
											</div>
										</div>
										<div className="flex gap-2">
											<button
												onClick={() => startEdit(rel)}
												className="px-3 py-1 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition">
												Edit
											</button>
											<button
												onClick={() =>
													handleDelete(rel.startNode, rel.endNode, rel.type)
												}
												className="px-3 py-1 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition">
												Delete
											</button>
										</div>
									</div>

									{Object.keys(rel.properties).length > 0 && (
										<div className="grid grid-cols-2 gap-3 mt-3 text-sm">
											{Object.entries(rel.properties).map(([key, value]) => (
												<div
													key={key}
													className="flex items-center justify-between bg-gray-50 p-2 rounded">
													<div>
														<span className="font-medium text-gray-600">
															{key}:
														</span>
														<span className="ml-2 text-gray-800">
															{String(value)}
														</span>
													</div>
													<button
														onClick={() =>
															handleDeleteProperty(
																rel.startNode,
																rel.endNode,
																rel.type,
																key
															)
														}
														className="text-red-500 hover:text-red-700 text-xs"
														title={`Delete ${key}`}>
														✕
													</button>
												</div>
											))}
										</div>
									)}
								</>
							)}
						</div>
					))}
				</div>
			)}
		</div>
	);
}
