"use client";

import { Upload, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function FileUpload({ 
	label = "Upload File", 
	onUpload,
	accept = "image/*",
	multiple = false,
	className 
}) {
	const [dragActive, setDragActive] = useState(false);
	const [files, setFiles] = useState([]);

	const handleDrag = (e) => {
		e.preventDefault();
		e.stopPropagation();
		if (e.type === "dragenter" || e.type === "dragover") {
			setDragActive(true);
		} else if (e.type === "dragleave") {
			setDragActive(false);
		}
	};

	const handleDrop = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setDragActive(false);
		
		if (e.dataTransfer.files && e.dataTransfer.files[0]) {
			handleFiles(e.dataTransfer.files);
		}
	};

	const handleChange = (e) => {
		e.preventDefault();
		if (e.target.files && e.target.files[0]) {
			handleFiles(e.target.files);
		}
	};

	const handleFiles = (fileList) => {
		const newFiles = Array.from(fileList);
		setFiles(multiple ? [...files, ...newFiles] : newFiles);
		if (onUpload) {
			onUpload(newFiles);
		}
	};

	const removeFile = (index) => {
		setFiles(files.filter((_, i) => i !== index));
	};

	return (
		<div className={cn("w-full", className)}>
			<form
				onDragEnter={handleDrag}
				onDragLeave={handleDrag}
				onDragOver={handleDrag}
				onDrop={handleDrop}
				className="relative"
			>
				<input
					type="file"
					id="file-upload"
					accept={accept}
					multiple={multiple}
					onChange={handleChange}
					className="hidden"
				/>
				<label
					htmlFor="file-upload"
					className={cn(
						"flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-200",
						dragActive
							? "border-emerald-500 bg-emerald-50"
							: "border-slate-300 bg-white hover:bg-slate-50 hover:border-slate-400"
					)}
				>
					<Upload className={cn(
						"w-10 h-10 mb-3 transition-colors",
						dragActive ? "text-emerald-500" : "text-slate-400"
					)} />
					<p className="text-sm font-medium text-slate-700">
						{label}
					</p>
					<p className="text-xs text-slate-500 mt-1">
						Click or drag files here
					</p>
				</label>
			</form>

			{/* File Preview */}
			{files.length > 0 && (
				<div className="mt-4 space-y-2">
					{files.map((file, index) => (
						<div
							key={index}
							className="flex items-center justify-between bg-slate-50 rounded-lg p-3"
						>
							<div className="flex items-center gap-3">
								<div className="w-8 h-8 bg-emerald-100 rounded flex items-center justify-center">
									<Upload className="w-4 h-4 text-emerald-600" />
								</div>
								<div>
									<p className="text-sm font-medium text-slate-700">
										{file.name}
									</p>
									<p className="text-xs text-slate-500">
										{(file.size / 1024).toFixed(1)} KB
									</p>
								</div>
							</div>
							<button
								type="button"
								onClick={() => removeFile(index)}
								className="p-1 hover:bg-slate-200 rounded transition-colors"
							>
								<X className="w-4 h-4 text-slate-500" />
							</button>
						</div>
					))}
				</div>
			)}
		</div>
	);
}
