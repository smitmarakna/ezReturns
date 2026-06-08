"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
	Check,
	Circle,
	Package,
	Upload,
	X,
	FileText,
	Sparkles,
	CheckCircle2,
	AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import CustomerLayout from "@/components/layouts/CustomerLayout";

export default function ConversationalReturnPage({ params }) {
	const chatEndRef = useRef(null);
	const [currentStep, setCurrentStep] = useState(3);
	const [selectedReason, setSelectedReason] = useState("size-small");
	const [selectedResolution, setSelectedResolution] = useState("exchange");
	const [files, setFiles] = useState([]);
	const [dragActive, setDragActive] = useState(false);

	// Auto-scroll to bottom when new messages appear
	useEffect(() => {
		chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [files]);

	// Journey Steps Configuration
	const journeySteps = [
		{
			id: 1,
			title: "Identify Item",
			description: "Select product to return",
			status: "completed",
		},
		{
			id: 2,
			title: "Select Issue",
			description: "Tell us what's wrong",
			status: "completed",
		},
		{
			id: 3,
			title: "Resolution",
			description: "Choose your option",
			status: "completed",
		},
		{
			id: 4,
			title: "Upload Proof",
			description: "Verify item condition",
			status: "active",
		},
	];

	// Return Reason Options
	const returnReasons = [
		{ id: "size-small", label: "Size is too small" },
		{ id: "size-large", label: "Size is too large" },
		{ id: "damaged", label: "Damaged product" },
		{ id: "quality", label: "Quality not as expected" },
		{ id: "changed-mind", label: "Changed my mind" },
	];

	/* ======================================================== */
	/* 🚀 BACKEND INTEGRATION: Return Reason Selection API 🚀   */
	/* ======================================================== */
	const handleReasonSelect = (reasonId) => {
		setSelectedReason(reasonId);
		setCurrentStep(3);

		// TODO: Call your backend API here
		// Example:
		// await fetch('/api/returns/intent', {
		//   method: 'POST',
		//   body: JSON.stringify({
		//     orderId: params.orderId,
		//     reason: reasonId,
		//     timestamp: new Date().toISOString()
		//   })
		// });

		console.log("📤 API Call: Return Reason -", reasonId);
	};

	/* ======================================================== */
	/* 🚀 BACKEND INTEGRATION: Resolution Decision API 🚀       */
	/* ======================================================== */
	const handleResolutionSelect = (resolutionType) => {
		setSelectedResolution(resolutionType);
		setCurrentStep(4);

		// TODO: Call your backend API here
		// Example:
		// await fetch('/api/returns/decision', {
		//   method: 'POST',
		//   body: JSON.stringify({
		//     orderId: params.orderId,
		//     decision: resolutionType,
		//     reason: selectedReason,
		//     timestamp: new Date().toISOString()
		//   })
		// });

		console.log("📤 API Call: Resolution Decision -", resolutionType);
	};

	// File Upload Handlers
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
			handleFiles(Array.from(e.dataTransfer.files));
		}
	};

	const handleFileInput = (e) => {
		if (e.target.files && e.target.files[0]) {
			handleFiles(Array.from(e.target.files));
		}
	};

	const handleFiles = (newFiles) => {
		// CRITICAL FIX: Append to existing files, don't overwrite
		// Limit to 2 files total
		const remainingSlots = 2 - files.length;
		const filesToAdd = newFiles.slice(0, remainingSlots);
		setFiles((prev) => [...prev, ...filesToAdd]);
	};

	const removeFile = (indexToRemove) => {
		setFiles((prev) => prev.filter((_, index) => index !== indexToRemove));
	};

	/* ======================================================== */
	/* 🚀 BACKEND INTEGRATION: Upload & Finalize Return API 🚀  */
	/* ======================================================== */
	const handleProceedWithReturn = async () => {
		if (files.length < 2) return;

		// TODO: Upload files and finalize the return request
		// Example:
		// const formData = new FormData();
		// files.forEach((file, index) => {
		//   formData.append(`file${index + 1}`, file);
		// });
		// formData.append('orderId', params.orderId);
		// formData.append('decision', selectedResolution);
		// formData.append('reason', selectedReason);
		//
		// await fetch('/api/returns/finalize', {
		//   method: 'POST',
		//   body: formData
		// });

		console.log("📤 API Call: Upload & Finalize -", {
			files: files.map((f) => f.name),
			resolution: selectedResolution,
			reason: selectedReason,
		});

		// Show success state or redirect
		alert("✅ Return request submitted successfully!");
	};

	return (
		<CustomerLayout>
			{/* CRITICAL FIX: Strict Flexbox Layout - h-screen overflow-hidden */}
			<div className="flex h-screen w-full bg-slate-50 overflow-hidden -mt-8">
				{/* LEFT PANEL: Journey Stepper (30%) */}
				<div className="w-[30%] min-w-[300px] border-r border-slate-200 bg-white p-8 h-full flex flex-col">
					<div className="mb-8">
						<div className="flex items-center gap-3 mb-6">
							<div className="p-2 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg shadow-lg">
								<Package className="w-5 h-5 text-white" />
							</div>
							<div>
								<h2 className="text-xl font-bold text-slate-800">
									Your Return Journey
								</h2>
								<p className="text-sm text-slate-500">
									Classic Denim Jacket
								</p>
							</div>
						</div>

						{/* Vertical Progress Stepper */}
						<div className="space-y-4">
							{journeySteps.map((step, index) => (
								<motion.div
									key={step.id}
									initial={{ opacity: 0, x: -20 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: index * 0.1 }}
									className="flex gap-4"
								>
									{/* Step Indicator */}
									<div className="flex flex-col items-center">
										<div
											className={cn(
												"w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-500 shadow-md",
												step.status === "completed" ?
													"bg-gradient-to-br from-emerald-500 to-emerald-600 text-white"
												: step.status === "active" ?
													"bg-white border-4 border-emerald-500 text-emerald-600 shadow-lg shadow-emerald-200"
												:	"bg-slate-100 text-slate-400 border-2 border-slate-200",
											)}
										>
											{step.status === "completed" ?
												<Check className="w-6 h-6" />
											: step.status === "active" ?
												<Circle className="w-5 h-5 fill-emerald-500" />
											:	<span className="text-sm">
													{step.id}
												</span>
											}
										</div>
										{index < journeySteps.length - 1 && (
											<div
												className={cn(
													"w-1 h-16 mt-2 rounded-full transition-all duration-500",
													(
														step.status ===
															"completed"
													) ?
														"bg-gradient-to-b from-emerald-500 to-emerald-400"
													:	"bg-slate-200",
												)}
											/>
										)}
									</div>

									{/* Step Content */}
									<div className="flex-1 pb-4">
										<h3
											className={cn(
												"font-bold text-base mb-1",
												step.status === "pending" ?
													"text-slate-400"
												:	"text-slate-800",
											)}
										>
											{step.title}
										</h3>
										<p
											className={cn(
												"text-sm",
												step.status === "pending" ?
													"text-slate-400"
												:	"text-slate-600",
											)}
										>
											{step.description}
										</p>
									</div>
								</motion.div>
							))}
						</div>
					</div>

					{/* Help Card */}
					<div className="mt-auto p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-xl">
						<div className="flex items-start gap-3">
							<Sparkles className="w-5 h-5 text-blue-600 mt-0.5" />
							<div>
								<p className="text-sm font-semibold text-blue-900 mb-1">
									Smart Tip
								</p>
								<p className="text-xs text-blue-800 leading-relaxed">
									Choosing exchange gets you instant approval
									+ bonus ₹300 credit. Resolution in under 2
									minutes!
								</p>
							</div>
						</div>
					</div>
				</div>

				{/* RIGHT PANEL: Chat Interface (70%) */}
				<div className="w-[70%] flex flex-col h-full relative bg-white">
					{/* Chat Header */}
					<div className="px-8 py-6 border-b border-slate-200 bg-gradient-to-r from-white to-slate-50">
						<div className="flex items-center justify-between">
							<div>
								<h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
									<span className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></span>
									AI Return Assistant
								</h3>
								<p className="text-sm text-slate-600 mt-1">
									Powered by advanced AI • Avg resolution: 2
									mins
								</p>
							</div>
							<div className="px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-full">
								<p className="text-xs font-semibold text-emerald-700">
									Order #ORD-2024-1001
								</p>
							</div>
						</div>
					</div>

					{/* CRITICAL FIX: Chat Messages Container with proper overflow */}
					<div className="flex-1 overflow-y-auto p-8 pr-6 pb-20 space-y-6 scroll-smooth">
						{/* Message 1: Bot Greeting */}
						<BotMessage delay={0}>
							Hi there! 👋 I see you want to return the{" "}
							<strong>Classic Denim Jacket</strong>. What seems to
							be the issue?
						</BotMessage>

						{/* Message 2: Reason Selection Pills */}
						<motion.div
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.15 }}
							className="flex gap-3 items-start"
						>
							<BotAvatar />
							<div className="flex-1">
								<div className="flex flex-wrap gap-2">
									{returnReasons.map((reason) => (
										<button
											key={reason.id}
											onClick={() =>
												handleReasonSelect(reason.id)
											}
											className={cn(
												"px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border-2",
												selectedReason === reason.id ?
													"bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-200"
												:	"bg-white border-slate-300 text-slate-700 hover:border-emerald-300 hover:shadow-md",
											)}
										>
											{reason.label}
										</button>
									))}
								</div>
							</div>
						</motion.div>

						{/* Message 3: User Selected Reason */}
						{selectedReason && (
							<UserMessage delay={0.3}>
								{
									returnReasons.find(
										(r) => r.id === selectedReason,
									)?.label
								}
							</UserMessage>
						)}

						{/* Message 4: Bot Adaptive Offer */}
						{selectedReason && (
							<BotMessage delay={0.45}>
								Got it! This jacket runs a bit tight. We have a{" "}
								<strong>Size L</strong> in stock right now. To
								make this right, I can offer you an instant
								exchange plus some extra credit, or we can
								process a standard refund.
							</BotMessage>
						)}

						{/* Message 5: Resolution Cards */}
						{selectedReason && (
							<motion.div
								initial={{ opacity: 0, y: 10 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.6 }}
								className="flex gap-3 items-start"
							>
								<div className="w-10 h-10 flex-shrink-0" />
								<div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
									{/* Exchange Card (Highlighted) */}
									<motion.button
										whileHover={{ scale: 1.02 }}
										whileTap={{ scale: 0.98 }}
										onClick={() =>
											handleResolutionSelect("exchange")
										}
										className={cn(
											"rounded-2xl p-6 border-2 transition-all duration-300 text-left relative overflow-hidden",
											selectedResolution === "exchange" ?
												"bg-gradient-to-br from-emerald-50 via-white to-emerald-50 border-emerald-500 shadow-2xl shadow-emerald-200 ring-4 ring-emerald-200"
											:	"bg-white border-slate-300 hover:border-emerald-300 hover:shadow-lg",
										)}
									>
										{selectedResolution === "exchange" && (
											<div className="absolute top-3 right-3">
												<CheckCircle2 className="w-6 h-6 text-emerald-600" />
											</div>
										)}
										<div className="inline-block px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-xs font-bold rounded-full mb-3 shadow-md">
											💰 Save ₹300 + Instant
										</div>
										<h4 className="font-bold text-xl text-slate-800 mb-2">
											Exchange for Size L
										</h4>
										<p className="text-emerald-600 font-bold text-lg mb-4">
											+ ₹300 Store Credit
										</p>
										<ul className="space-y-2.5">
											<li className="text-sm text-slate-700 flex items-center gap-2">
												<CheckCircle2 className="w-4 h-4 text-emerald-600" />
												Instant auto-approval
											</li>
											<li className="text-sm text-slate-700 flex items-center gap-2">
												<CheckCircle2 className="w-4 h-4 text-emerald-600" />
												Free pickup & delivery
											</li>
											<li className="text-sm text-slate-700 flex items-center gap-2">
												<CheckCircle2 className="w-4 h-4 text-emerald-600" />
												₹300 bonus credit applied
											</li>
											<li className="text-sm text-slate-700 flex items-center gap-2">
												<CheckCircle2 className="w-4 h-4 text-emerald-600" />
												Ships within 24 hours
											</li>
										</ul>
									</motion.button>

									{/* Refund Card (Standard) */}
									<motion.button
										whileHover={{ scale: 1.02 }}
										whileTap={{ scale: 0.98 }}
										onClick={() =>
											handleResolutionSelect("refund")
										}
										className={cn(
											"rounded-2xl p-6 border-2 transition-all duration-300 text-left",
											selectedResolution === "refund" ?
												"bg-slate-50 border-slate-400 shadow-lg"
											:	"bg-white border-slate-300 hover:border-slate-400 hover:shadow-md",
										)}
									>
										<div className="inline-block px-3 py-1.5 bg-slate-200 text-slate-700 text-xs font-bold rounded-full mb-3">
											Standard Option
										</div>
										<h4 className="font-bold text-xl text-slate-800 mb-2">
											Standard Refund
										</h4>
										<p className="text-slate-600 font-semibold text-lg mb-4">
											5-7 business days
										</p>
										<ul className="space-y-2.5">
											<li className="text-sm text-slate-700 flex items-center gap-2">
												<Circle className="w-4 h-4 text-slate-400" />
												Full refund to original payment
											</li>
											<li className="text-sm text-slate-700 flex items-center gap-2">
												<Circle className="w-4 h-4 text-slate-400" />
												Free pickup included
											</li>
										</ul>
									</motion.button>
								</div>
							</motion.div>
						)}

						{/* Message 6: User Selected Resolution */}
						{selectedResolution && (
							<UserMessage delay={0.75}>
								{selectedResolution === "exchange" ?
									"Exchange for Size L + ₹300 Credit"
								:	"Standard Refund"}
							</UserMessage>
						)}

						{/* Message 7: Bot Upload Request */}
						{selectedResolution && (
							<BotMessage delay={0.9}>
								Great choice! 🎉 To auto-approve this instantly,
								please upload <strong>2 clear photos</strong>:
								<br />
								1. The <strong>Product Front</strong> (showing
								tags intact)
								<br />
								2. The <strong>Invoice/Receipt</strong>
							</BotMessage>
						)}

						{/* Message 8: File Upload Dropzone */}
						{selectedResolution && (
							<motion.div
								initial={{ opacity: 0, y: 10 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 1.05 }}
								className="flex gap-3 items-start"
							>
								<BotAvatar />
								<div className="flex-1 bg-slate-50 rounded-2xl rounded-tl-sm p-6 max-w-3xl border-2 border-slate-200">
									{/* Dropzone */}
									<form
										onDragEnter={handleDrag}
										onDragLeave={handleDrag}
										onDragOver={handleDrag}
										onDrop={handleDrop}
										className="mb-6"
									>
										<input
											type="file"
											id="file-upload"
											accept="image/*"
											multiple
											onChange={handleFileInput}
											className="hidden"
										/>
										<label
											htmlFor="file-upload"
											className={cn(
												"flex flex-col items-center justify-center w-full h-48 border-3 border-dashed rounded-xl cursor-pointer transition-all duration-300",
												dragActive ?
													"border-emerald-500 bg-emerald-50 shadow-lg shadow-emerald-100"
												: files.length >= 2 ?
													"border-emerald-400 bg-emerald-50"
												:	"border-slate-300 bg-white hover:bg-slate-50 hover:border-slate-400",
											)}
										>
											<Upload
												className={cn(
													"w-12 h-12 mb-3 transition-colors",
													dragActive ?
														"text-emerald-500"
													: files.length >= 2 ?
														"text-emerald-500"
													:	"text-slate-400",
												)}
											/>
											<p className="text-base font-semibold text-slate-700 mb-1">
												{files.length >= 2 ?
													"✓ Both photos uploaded!"
												:	`Upload ${2 - files.length} more photo${2 - files.length !== 1 ? "s" : ""}`
												}
											</p>
											<p className="text-sm text-slate-500">
												Click or drag photos here
											</p>
											<p className="text-xs text-slate-400 mt-2">
												Accepted: JPG, PNG (max 5MB
												each)
											</p>
										</label>
									</form>

									{/* CRITICAL FIX: Uploaded Files Preview */}
									{files.length > 0 && (
										<div className="space-y-3 mb-6">
											<p className="text-sm font-semibold text-slate-700">
												Uploaded Files ({files.length}
												/2):
											</p>
											{files.map((file, index) => (
												<motion.div
													key={index}
													initial={{
														opacity: 0,
														scale: 0.95,
													}}
													animate={{
														opacity: 1,
														scale: 1,
													}}
													exit={{
														opacity: 0,
														scale: 0.95,
													}}
													className="flex items-center justify-between bg-white rounded-lg p-4 border-2 border-emerald-200 shadow-sm"
												>
													<div className="flex items-center gap-3">
														<div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
															<FileText className="w-5 h-5 text-emerald-600" />
														</div>
														<div>
															<p className="text-sm font-semibold text-slate-800">
																{file.name}
															</p>
															<p className="text-xs text-slate-500">
																{(
																	file.size /
																	1024
																).toFixed(
																	1,
																)}{" "}
																KB
															</p>
														</div>
													</div>
													<button
														type="button"
														onClick={() =>
															removeFile(index)
														}
														className="p-1.5 hover:bg-rose-100 rounded-lg transition-colors group"
													>
														<X className="w-5 h-5 text-slate-400 group-hover:text-rose-600" />
													</button>
												</motion.div>
											))}
										</div>
									)}

									{/* CRITICAL FIX: Submit Button with Validation */}
									<button
										onClick={handleProceedWithReturn}
										disabled={files.length < 2}
										className={cn(
											"w-full py-4 rounded-xl font-bold text-base transition-all duration-300 flex items-center justify-center gap-3 shadow-lg",
											files.length >= 2 ?
												"bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:shadow-2xl hover:shadow-emerald-300 hover:scale-[1.02] cursor-pointer"
											:	"bg-slate-200 text-slate-400 cursor-not-allowed opacity-60",
										)}
									>
										{files.length >= 2 ?
											<>
												<CheckCircle2 className="w-5 h-5" />
												Proceed & Auto-Approve Return
												<Sparkles className="w-5 h-5" />
											</>
										:	<>
												<AlertCircle className="w-5 h-5" />
												Upload both photos to continue
											</>
										}
									</button>

									{files.length >= 2 && (
										<p className="text-center text-xs text-emerald-700 mt-3 font-medium">
											🎉 Your return will be approved
											instantly upon submission
										</p>
									)}
								</div>
							</motion.div>
						)}

						<div ref={chatEndRef} />
					</div>
				</div>
			</div>
		</CustomerLayout>
	);
}

// Bot Message Component
function BotMessage({ children, delay = 0 }) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 10 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay }}
			className="flex gap-3 items-start"
		>
			<BotAvatar />
			<div className="flex-1 max-w-2xl">
				<div className="inline-block bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl rounded-tl-sm px-5 py-4 shadow-md border border-slate-200">
					<p className="text-slate-800 leading-relaxed">{children}</p>
				</div>
			</div>
		</motion.div>
	);
}

// User Message Component
function UserMessage({ children, delay = 0 }) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 10 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay }}
			className="flex gap-3 items-start justify-end"
		>
			<div className="flex-1 flex justify-end max-w-2xl">
				<div className="inline-block bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-2xl rounded-tr-sm px-5 py-4 shadow-lg">
					<p className="font-medium">{children}</p>
				</div>
			</div>
		</motion.div>
	);
}

// Bot Avatar Component
function BotAvatar() {
	return (
		<div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center flex-shrink-0 shadow-lg ring-2 ring-emerald-200">
			<span className="text-white text-sm font-bold">AI</span>
		</div>
	);
}
