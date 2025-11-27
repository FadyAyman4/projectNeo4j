"use client";

import { deleteNode, deleteNodeProperty, updateNode } from "@/lib/actions";
import { useState } from "react";

interface Node {
	identity: string;
	labels: string[];
	properties: Record<string, any>;
}

interface NodeListProps {
	nodes: Node[];
}

export default function NodeList({ nodes }: NodeListProps) {
	const [editingNode, setEditingNode] = useState<string | null>(null);
	const [message, setMessage] = useState("");
	const [isSuccess, setIsSuccess] = useState(false);

	async function handleDelete(name: string) {
		if (!confirm(`Are you sure you want to delete ${name}?`)) return;

		const result = await deleteNode(name);
		setMessage(result.message);
		setIsSuccess(result.success);
		setTimeout(() => setMessage(""), 3000);
	}

	async function handleDeleteProperty(name: string, property: string) {
		if (!confirm(`Delete property '${property}' from ${name}?`)) return;

		const result = await deleteNodeProperty(name, property);
		setMessage(result.message);
		setIsSuccess(result.success);
		setTimeout(() => setMessage(""), 3000);
	}

	async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		const result = await updateNode(formData);

		setMessage(result.message);
		setIsSuccess(result.success);
		setEditingNode(null);
		setTimeout(() => setMessage(""), 3000);
	}

	return (
		<div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
			<h2 className="text-2xl font-bold text-gray-800 mb-6">Characters</h2>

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

			{nodes.length === 0 ? (
				<p className="text-gray-500 text-center py-8">No characters found</p>
			) : (
				<div className="space-y-4">
					{nodes.map((node) => (
						<div
							key={node.identity}
							className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
							{editingNode === node.properties.name ? (
								<form onSubmit={handleUpdate} className="space-y-3">
									<input
										type="hidden"
										name="oldName"
										value={node.properties.name}
									/>

									<div className="grid grid-cols-2 gap-3">
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-1">
												Name
											</label>
											<input
												type="text"
												name="name"
												defaultValue={node.properties.name}
												className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
											/>
										</div>
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-1">
												Role
											</label>
											<input
												type="text"
												name="role"
												defaultValue={node.properties.role}
												className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
											/>
										</div>
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-1">
												Age
											</label>
											<input
												type="number"
												name="age"
												defaultValue={node.properties.age}
												className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
											/>
										</div>
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-1">
												Movie Appearances
											</label>
											<input
												type="number"
												name="movieAppearances"
												defaultValue={node.properties.movieAppearances}
												className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
											/>
										</div>
									</div>

									<div className="flex gap-2">
										<button
											type="submit"
											className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
											Save
										</button>
										<button
											type="button"
											onClick={() => setEditingNode(null)}
											className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition">
											Cancel
										</button>
									</div>
								</form>
							) : (
								<>
									<div className="flex justify-between items-start mb-3">
										<div>
											<h3 className="text-xl font-semibold text-gray-800">
												{node.properties.name}
											</h3>
											<span className="inline-block mt-1 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
												{node.labels.join(", ")}
											</span>
										</div>
										<div className="flex gap-2">
											<button
												onClick={() => setEditingNode(node.properties.name)}
												className="px-3 py-1 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition">
												Edit
											</button>
											<button
												onClick={() => handleDelete(node.properties.name)}
												className="px-3 py-1 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition">
												Delete
											</button>
										</div>
									</div>

									<div className="grid grid-cols-2 gap-3 mt-3 text-sm">
										{Object.entries(node.properties).map(([key, value]) => (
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
												{key !== "name" && (
													<button
														onClick={() =>
															handleDeleteProperty(node.properties.name, key)
														}
														className="text-red-500 hover:text-red-700 text-xs"
														title={`Delete ${key}`}>
														✕
													</button>
												)}
											</div>
										))}
									</div>
								</>
							)}
						</div>
					))}
				</div>
			)}
		</div>
	);
}
