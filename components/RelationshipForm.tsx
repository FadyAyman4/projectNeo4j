"use client";

import { createRelationship } from "@/lib/actions";
import { useState, useEffect } from "react";
import { getAllNodes } from "@/lib/actions";

interface Node {
	identity: string;
	labels: string[];
	properties: Record<string, any>;
}

export default function RelationshipForm() {
	const [message, setMessage] = useState("");
	const [isSuccess, setIsSuccess] = useState(false);
	const [nodes, setNodes] = useState<Node[]>([]);
	const [propertiesJson, setPropertiesJson] = useState('{"strength": 10}');

	useEffect(() => {
		loadNodes();
	}, []);

	async function loadNodes() {
		const result = await getAllNodes();
		if (result.success) {
			setNodes(result.data);
		}
	}

	async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		const result = await createRelationship(formData);

		setMessage(result.message);
		setIsSuccess(result.success);

		if (result.success) {
			e.currentTarget.reset();
			setPropertiesJson('{"strength": 10}');
		}

		setTimeout(() => setMessage(""), 3000);
	}

	return (
		<div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
			<h2 className="text-2xl font-bold text-gray-800 mb-6">
				Create Relationship
			</h2>

			<form onSubmit={handleSubmit} className="space-y-4">
				<div>
					<label
						htmlFor="startNode"
						className="block text-sm font-medium text-gray-700 mb-2">
						From Character
					</label>
					<select
						id="startNode"
						name="startNode"
						required
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition">
						<option value="">Select character...</option>
						{nodes.map((node) => (
							<option key={node.identity} value={node.properties.name}>
								{node.properties.name}
							</option>
						))}
					</select>
				</div>

				<div>
					<label
						htmlFor="type"
						className="block text-sm font-medium text-gray-700 mb-2">
						Relationship Type
					</label>
					<select
						id="type"
						name="type"
						required
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition">
						<option value="">Select type...</option>
						<option value="MENTORS">MENTORS</option>
						<option value="LOVES">LOVES</option>
						<option value="FIGHTS">FIGHTS</option>
						<option value="GUIDES">GUIDES</option>
						<option value="CREATED">CREATED</option>
						<option value="BETRAYS">BETRAYS</option>
						<option value="SUPPORTS">SUPPORTS</option>
						<option value="TRUSTS">TRUSTS</option>
						<option value="CONSULTS">CONSULTS</option>
						<option value="ALLIES_WITH">ALLIES_WITH</option>
						<option value="KNOWS">KNOWS</option>
					</select>
				</div>

				<div>
					<label
						htmlFor="endNode"
						className="block text-sm font-medium text-gray-700 mb-2">
						To Character
					</label>
					<select
						id="endNode"
						name="endNode"
						required
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition">
						<option value="">Select character...</option>
						{nodes.map((node) => (
							<option key={node.identity} value={node.properties.name}>
								{node.properties.name}
							</option>
						))}
					</select>
				</div>

				<div>
					<label
						htmlFor="properties"
						className="block text-sm font-medium text-gray-700 mb-2">
						Properties (JSON)
					</label>
					<textarea
						id="properties"
						name="properties"
						value={propertiesJson}
						onChange={(e) => setPropertiesJson(e.target.value)}
						rows={3}
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition font-mono text-sm"
						placeholder='{"strength": 10, "since": "Beginning"}'
					/>
					<p className="text-xs text-gray-500 mt-1">
						Example: {`{"strength": 10, "since": "Beginning"}`}
					</p>
				</div>

				<button
					type="submit"
					className="w-full bg-gradient-to-r from-accent-500 to-accent-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-accent-600 hover:to-accent-700 transition-all duration-200 shadow-md hover:shadow-lg">
					Create Relationship
				</button>
			</form>

			{message && (
				<div
					className={`mt-4 p-4 rounded-lg ${
						isSuccess
							? "bg-green-50 text-green-800 border border-green-200"
							: "bg-red-50 text-red-800 border border-red-200"
					}`}>
					{message}
				</div>
			)}
		</div>
	);
}
