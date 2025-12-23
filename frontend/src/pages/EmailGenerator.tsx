import { useState } from "react";
import { generateEmail } from "../api/emailService";

const toneOptions = ["Formal", "Casual", "Friendly", "Apologetic", "Neutral"];

const EmailGenerator = () => {
	const [bullets, setBullets] = useState<string>("");
	const [tone, setTone] = useState<string>("Formal");
	const [email, setEmail] = useState<string>("");
	const [isLoading, setIsLoading] = useState<boolean>(false);

	const handleSubmit = async () => {
		setIsLoading(true);
		try {
			const data = await generateEmail(bullets, tone);
			console.log(data.result);
			setEmail(data.result);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="space-y-6 text-white">
			<h2 className="text-3xl font-bold">Email Generator Tool</h2>

			{/* Smaller textarea */}
			<textarea
				placeholder="Enter your prompt"
				value={bullets}
				onChange={(e) => setBullets(e.target.value)}
				className="w-full p-3 bg-gray-800 rounded-lg leading-6"
				rows={3}
			/>

			{/* Tone selection */}
			<div className="space-y-3">
				<p className="font-semibold text-lg">Select Tone</p>

				<div className="flex gap-3 overflow-x-auto no-scrollbar">
					{toneOptions.map((option) => (
						<label
							key={option}
							className={`flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer whitespace-nowrap border 
                ${
					tone === option
						? "border-blue-500 bg-blue-900/40"
						: "border-gray-700 hover:bg-gray-800"
				}`}
						>
							<input
								type="radio"
								name="tone"
								value={option}
								checked={tone === option}
								onChange={() => setTone(option)}
								className="w-4 h-4"
							/>
							<span>{option}</span>
						</label>
					))}
				</div>
			</div>

			{/* Submit Button with Loader */}
			<button
				onClick={handleSubmit}
				disabled={isLoading}
				className={`px-6 py-2 rounded-lg font-medium transition flex items-center gap-2
          ${
				isLoading
					? "bg-blue-800 cursor-not-allowed opacity-70"
					: "bg-blue-600 hover:bg-blue-700"
			}
        `}
			>
				{isLoading ? (
					<>
						<span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
						Generating...
					</>
				) : (
					"Generate Email"
				)}
			</button>

			{/* Email Output */}
			{email && (
				<pre className="bg-gray-800 p-4 mt-4 rounded-lg whitespace-pre-wrap">
					{email}
				</pre>
			)}
		</div>
	);
};

export default EmailGenerator;
