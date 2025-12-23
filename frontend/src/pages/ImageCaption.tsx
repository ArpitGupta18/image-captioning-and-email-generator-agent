import { useState } from "react";
import { uploadImageForCaption } from "../api/imageService";
import ReactMarkdown from "react-markdown";

const ImageCaption = () => {
	const [file, setFile] = useState<File | null>(null);
	const [caption, setCaption] = useState<string>("");
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [preview, setPreview] = useState<string | null>(null);
	const maxSizeMB = 5;

	const handleUpload = async () => {
		if (!file) return;

		setIsLoading(true);

		try {
			const data = await uploadImageForCaption(file);
			setCaption(data.caption);
		} finally {
			setIsLoading(false);
		}
	};

	const handleFileSelect = (selectedFile: File) => {
		const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
		const maxSizeBytes = maxSizeMB * 1024 * 1024;

		if (!allowedTypes.includes(selectedFile.type)) {
			alert("Only JPG or PNG images are allowed.");
			return;
		}

		if (selectedFile.size > maxSizeBytes) {
			alert(`Image must be smaller than ${maxSizeMB} MB.`);
			return;
		}

		setFile(selectedFile);
		setPreview(URL.createObjectURL(selectedFile));
	};

	return (
		<div className="space-y-6 text-white">
			<h2 className="text-3xl font-bold">Image Caption Tool</h2>

			{/* Upload Box */}
			<div
				className="border-2 border-dashed border-gray-600 rounded-xl p-6 text-center cursor-pointer hover:border-blue-500 transition"
				onDrop={(e) => {
					e.preventDefault();
					const droppedFile = e.dataTransfer.files?.[0];
					if (droppedFile) handleFileSelect(droppedFile);
				}}
				onDragOver={(e) => e.preventDefault()}
			>
				{!file ? (
					<label className="block">
						<span className="text-gray-300">
							Click to upload or drag an image here
						</span>
						<input
							type="file"
							accept="image/*"
							className="hidden"
							onChange={(e) => {
								const selected = e.target.files?.[0] || null;
								if (selected) handleFileSelect(selected);
							}}
						/>
					</label>
				) : (
					<div className="space-y-4">
						{/* Image Preview */}
						{preview && (
							<img
								src={preview}
								alt="preview"
								className="w-64 mx-auto rounded-lg shadow-lg"
							/>
						)}

						<div className="text-gray-300">
							<p className="font-semibold">{file.name}</p>
							<p className="text-sm text-gray-400">
								{(file.size / 1024 / 1024).toFixed(2)} MB
							</p>
						</div>

						<button
							onClick={() => {
								setFile(null);
								setPreview(null);
								setCaption("");
							}}
							className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
						>
							Remove
						</button>
					</div>
				)}
			</div>

			{/* Preview */}
			{/* {file && (
				<img
					src={URL.createObjectURL(file)}
					alt="preview"
					className="w-64 rounded-lg"
				/>
			)} */}

			{/* Button */}
			<button
				onClick={handleUpload}
				disabled={isLoading}
				className={`px-6 py-2 rounded-lg transition font-medium 
    ${
		isLoading
			? "bg-blue-800 cursor-not-allowed opacity-70"
			: "bg-blue-600 hover:bg-blue-700"
	}`}
			>
				{isLoading ? (
					<div className="flex items-center gap-2">
						<span className="loader animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
						Generating...
					</div>
				) : (
					"Generate Caption"
				)}
			</button>

			{/* Caption Markdown */}
			{caption && (
				<div className="bg-gray-800 p-4 rounded-lg mt-4 prose prose-invert max-w-none">
					<ReactMarkdown
						components={{
							p: ({ children }) => (
								<p className="mb-3 text-lg leading-relaxed">
									{children}
								</p>
							),
							strong: ({ children }) => (
								<strong className="font-semibold">
									{children}
								</strong>
							),
							ul: ({ children }) => (
								<ul className="list-disc ml-6 space-y-1">
									{children}
								</ul>
							),
							ol: ({ children }) => (
								<ol className="list-decimal ml-6 space-y-1">
									{children}
								</ol>
							),
							li: ({ children }) => (
								<li className="text-base">{children}</li>
							),
							code: ({ children }) => (
								<code className="bg-gray-700 px-2 py-1 rounded text-sm">
									{children}
								</code>
							),
						}}
					>
						{caption}
					</ReactMarkdown>
				</div>
			)}
		</div>
	);
};

export default ImageCaption;
