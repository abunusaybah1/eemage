import React, { useState } from "react";
import Button from "@/components/common/Button";

const Home: React.FC = () => {
	const [prompt, setPrompt] = useState<string>("");
	const [loading, setLoading] = useState<boolean>(false);

	const handleGenerate = async () => {
		if (prompt) {
			setLoading(true);
		}
	};

	return (
		<div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
			<div className="w-full max-w-lg space-y-4">
				<input
					type="text"
					value={prompt}
					onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
						setPrompt(e.target.value)
					}
					placeholder="Enter a prompt to generate an image"
					className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2
						focus:ring-blue-500 outline-none"
				/>

				<Button
					content={loading ? "Generating..." : "Generate"}
					action={handleGenerate}
					disabled={!loading}
					className="w-full"
				/>
			</div>
		</div>
	);
};

export default Home;
