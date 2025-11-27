"use client";

import { createNode } from "@/lib/actions";
import { useState } from "react";

export default function NodeForm() {
	const [message, setMessage] = useState("");
	const [isSuccess, setIsSuccess] = useState(false);

	async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		const result = await createNode(formData);

		setMessage(result.message);
		setIsSuccess(result.success);

		if (result.success) {
			e.currentTarget.reset();
		}

		setTimeout(() => setMessage(""), 3000);
	}

	return (
		<div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
			<h2 className="text-2xl font-bold text-gray-800 mb-6">
				Create Character
			</h2>

			<form onSubmit={handleSubmit} className="space-y-4">
				<div>
					<label
						htmlFor="name"
						className="block text-sm font-medium text-gray-700 mb-2">
						Name
					</label>
					<input
						type="text"
						id="name"
						name="name"
						required
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
						placeholder="e.g., Neo"
					/>
				</div>

				<div>
					<label
						htmlFor="role"
						className="block text-sm font-medium text-gray-700 mb-2">
						Role
					</label>
					<input
						type="text"
						id="role"
						name="role"
						required
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
						placeholder="e.g., The One"
					/>
				</div>

				<div>
					<label
						htmlFor="age"
						className="block text-sm font-medium text-gray-700 mb-2">
						Age
					</label>
					<input
						type="number"
						id="age"
						name="age"
						required
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
						placeholder="e.g., 35"
					/>
				</div>

				<div>
					<label
						htmlFor="movieAppearances"
						className="block text-sm font-medium text-gray-700 mb-2">
						Movie Appearances
					</label>
					<input
						type="number"
						id="movieAppearances"
						name="movieAppearances"
						required
						className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
						placeholder="e.g., 3"
					/>
				</div>

				<button
					type="submit"
					className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-200 shadow-md hover:shadow-lg">
					Create Character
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
