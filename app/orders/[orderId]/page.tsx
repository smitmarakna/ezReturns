"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
	Package,
	CheckCircle2,
	Loader2,
	Sparkles,
	ArrowRight,
	ShieldCheck,
	Upload,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { orders } from "@/data/dummyData";
import { useParams } from "next/navigation";

// Define message type interface
interface Message {
	role: string;
	content: string;
	timestamp: Date;
	showUpload?: boolean;
	showOffer?: boolean;
	actionType?: "none" | "full_options" | "exchange_only" | "admin_review";
	options?: string[];
}

// Force dynamic rendering (prevents static generation)
export const dynamic = "force-dynamic";
export const dynamicParams = true;

export default function OrderReturnChatPage() {
	const params = useParams();
	const orderId = params.orderId as string;

	// Find the order from dummy data
	const orderData = orders.find((o) => o.id === orderId);

	// Chat state management
	const [messages, setMessages] = useState<Message[]>([
		{
			role: "bot",
			content:
				"Hi! To start your return for this item, please upload a clear photo of the product.",
			timestamp: new Date(),
			showUpload: true,
		},
	]);
	const [isChatClosed, setIsChatClosed] = useState(false);
	const [userInput, setUserInput] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [hasPhotoUploaded, setHasPhotoUploaded] = useState(false);
	const [isOfferPresented, setIsOfferPresented] = useState(false);
	const [hasOptionsDisplayed, setHasOptionsDisplayed] = useState(false);
	const [riskScore, setRiskScore] = useState(5);
	const chatEndRef = useRef<HTMLDivElement>(null);

	const scrollToBottom = () => {
		chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
	};

	useEffect(() => {
		scrollToBottom();
	}, [messages, isLoading]);

	// Handle file upload via Cloudinary and external verification
	const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;

		setIsLoading(true);
		setHasPhotoUploaded(true);

		// Add user upload message
		setMessages((prev) => [
			...prev,
			{
				role: "user",
				content: "📷 Photo uploaded",
				timestamp: new Date(),
			},
		]);

		// Add AI scanning loading message
		setMessages((prev) => [
			...prev,
			{
				role: "bot",
				content: "⏳ System is scanning image for authenticity...",
				timestamp: new Date(),
			},
		]);

		try {
			// Send file to our API route
			const formData = new FormData();
			formData.append("file", file);

			const response = await fetch("/api/verify-image", {
				method: "POST",
				body: formData,
			});

			console.log(response);
			if (!response.ok) {
				throw new Error("Verification failed");
			}

			const result = await response.json();
			console.log(result);
			// Remove loading message
			setMessages((prev) => prev.slice(0, -1));

			const isAuthentic =
				result.analysis && !result.analysis.is_ai_generated;
			console.log(isAuthentic);
			if (isAuthentic) {
				// Pass analysis data to AI agent for dynamic follow-up questions
				await sendMessageToAgent(
					"[SYSTEM: Image authenticated. Analysis complete. Ask follow-up questions based on the damage detected.]",
					{
						productName: orderData?.productName,
						hasImage: true,
						analysis: result.analysis,
					},
				);
			} else {
				// Fraud detected: Show warning and end chat
				setMessages((prev) => [
					...prev,
					{
						role: "bot",
						content:
							"🚨 Our system detected an anomaly with this image. This return has been flagged for manual review.",
						timestamp: new Date(),
					},
				]);
			}
		} catch (error) {
			console.error("Verification error:", error);
			// Remove loading message
			setMessages((prev) => prev.slice(0, -1));
			setMessages((prev) => [
				...prev,
				{
					role: "bot",
					content:
						"Sorry, I encountered an error during verification. Please try again.",
					timestamp: new Date(),
				},
			]);
		} finally {
			setIsLoading(false);
		}
	};

	// Handle offer selection
	const handleOfferSelection = (offerType: "exchange" | "refund") => {
		const offerText =
			offerType === "exchange" ? "Instant Exchange" : "Standard Refund";

		setMessages((prev) => [
			...prev,
			{
				role: "user",
				content: offerText,
				timestamp: new Date(),
			},
			{
				role: "bot",
				content:
					offerType === "exchange" ?
						"Perfect choice! 🎉 Your exchange has been approved. We'll ship the new size within 24 hours and send you a pickup link for the return."
					:	"Understood. Your refund has been initiated. You'll receive ₹" +
						orderData?.price.replace("₹", "").replace(",", "") +
						" in 5-7 business days.",
				timestamp: new Date(),
			},
		]);

		// Clear offer state
		setIsChatClosed(true);
		setIsOfferPresented(false);
		setHasOptionsDisplayed(false);
	};

	// Determine if input should be disabled
	const isInputDisabled = hasOptionsDisplayed || isOfferPresented;
	// --- NEW FUNCTION: Send messages to Gemini ---
	const sendMessageToAgent = async (
		userText: string,
		contextOverride: any = null,
	) => {
		setIsLoading(true);

		// Format history for Gemini (exclude UI-only messages)
		const chatHistory = messages
			.filter((m) => !m.showUpload && !m.showOffer)
			.map((m) => ({ role: m.role, content: m.content }));

		try {
			const response = await fetch("/api/chat-agent", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					history: chatHistory,
					userInput: userText,
					productContext: contextOverride || {
						productName: orderData?.productName,
					},
				}),
			});

			if (!response.ok) throw new Error("Failed to get AI response");

			const aiResponse = await response.json();

			// Add AI's response and any dynamic options to the UI
			setMessages((prev) => [
				...prev,
				{
					role: "bot",
					content: aiResponse.reply_text,
					timestamp: new Date(),
					options: aiResponse.suggested_options,
					showOffer:
						aiResponse.action_type === "full_options" ||
						aiResponse.action_type === "exchange_only",
					actionType: aiResponse.action_type,
				},
			]);

			// Control input state based on AI's command
			if (
				aiResponse.disable_input ||
				aiResponse.action_type === "full_options" ||
				aiResponse.action_type === "exchange_only" ||
				aiResponse.action_type === "admin_review"
			) {
				setHasOptionsDisplayed(true);
			} else {
				setHasOptionsDisplayed(false);
			}

			// Sync the isOfferPresented state for journey stepper
			if (
				aiResponse.action_type === "full_options" ||
				aiResponse.action_type === "exchange_only"
			) {
				setIsOfferPresented(true);
			}
		} catch (error) {
			console.error("Agent Error:", error);
		} finally {
			setIsLoading(false);
		}
	};

	const submitTextMsg = async (text: string) => {
		if (!text.trim() || isLoading) return;
		setMessages((prev) => [
			...prev,
			{ role: "user", content: text, timestamp: new Date() },
		]);
		setUserInput("");
		await sendMessageToAgent(text);
	};

	// If order not found
	if (!orderData) {
		return (
			<div className="flex h-screen items-center justify-center">
				<div className="text-center">
					<Package className="w-20 h-20 text-slate-300 mx-auto mb-4" />
					<h2 className="text-2xl font-bold text-slate-700 mb-2">
						Order Not Found
					</h2>
					<p className="text-slate-500">
						The order ID "{orderId}" doesn't exist.
					</p>
				</div>
			</div>
		);
	}

	return (
		<div className="flex h-screen w-full bg-gradient-to-br from-slate-50 via-white to-emerald-50/20 overflow-hidden font-sans">
			{/* Left Panel: Resolution Journey */}
			<aside className="w-[30%] min-w-[320px] bg-white shadow-2xl shadow-slate-200/50 p-10 flex flex-col shrink-0 z-10">
				{/* Logo */}
				<div className="flex items-center gap-4 mb-12">
					<div className="bg-gradient-to-br from-emerald-500 to-teal-500 p-3 rounded-[1.25rem] shadow-lg shadow-emerald-200/70">
						<Package className="text-white w-6 h-6" />
					</div>
					<h1 className="text-2xl font-bold text-slate-900 tracking-tighter">
						Openleaf
					</h1>
				</div>

				{/* Journey Stepper */}
				{/* <nav className="flex-1">
					<h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-8 letterspacing-wider">
						Your Return Journey
					</h3>
					<ul className="space-y-10">
						{[
							{
								title: "Item Details",
								desc: orderData.productName,
								status: "complete",
							},
							{
								title: "Photo Upload",
								desc:
									hasPhotoUploaded ? "Photo verified" : (
										"Waiting for photo"
									),
								status:
									hasPhotoUploaded ? "complete" : "active",
							},
							{
								title: "Resolution",
								desc:
									isOfferPresented ? "Choose your option" : (
										"Pending"
									),
								status: isOfferPresented ? "active" : "pending",
							},
							{
								title: "Confirmation",
								desc: "Final steps",
								status: "pending",
							},
						].map((step, i) => (
							<li key={i} className="flex gap-6 relative">
								{i < 3 && (
									<div className="absolute left-[15px] top-10 w-0.5 h-10 bg-slate-100" />
								)}
								<div
									className={cn(
										"w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-500",
										step.status === "complete" ?
											"bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-200/60"
										: step.status === "active" ?
											"bg-white border-2 border-emerald-500 text-emerald-600 shadow-xl shadow-emerald-100/80 ring-4 ring-emerald-50"
										:	"bg-slate-50 border border-slate-200 text-slate-300",
									)}
								>
									{step.status === "complete" ?
										<CheckCircle2 size={18} />
									:	i + 1}
								</div>
								<div>
									<h4
										className={cn(
											"font-bold text-sm tracking-tight",
											step.status === "pending" ?
												"text-slate-400"
											:	"text-slate-900",
										)}
									>
										{step.title}
									</h4>
									<p className="text-xs text-slate-500 mt-1">
										{step.desc}
									</p>
								</div>
							</li>
						))}
					</ul>
				</nav> */}

				{/* Journey Stepper */}
				<nav className="flex-1">
					<h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-8 letterspacing-wider">
						Your Return Journey
					</h3>
					<ul className="space-y-10">
						{[
							{
								title: "Item Details",
								desc: orderData.productName,
								status: "complete",
							},
							{
								title: "Photo Upload",
								desc:
									hasPhotoUploaded ? "Photo verified" : (
										"Waiting for photo"
									),
								status:
									hasPhotoUploaded ? "complete" : "active",
							},
							{
								title: "Resolution",
								// --- FIXED LOGIC ---
								desc:
									isChatClosed ? "Option selected"
									: isOfferPresented ? "Choose your option"
									: (
										messages[messages.length - 1]
											?.actionType === "admin_review"
									) ?
										"Under Review"
									:	"Pending",
								status:
									(
										isChatClosed ||
										messages[messages.length - 1]
											?.actionType === "admin_review"
									) ?
										"complete"
									: isOfferPresented ? "active"
									: "pending",
							},
							{
								title: "Confirmation",
								// --- FIXED LOGIC ---
								desc:
									isChatClosed ? "Return processed"
									: (
										messages[messages.length - 1]
											?.actionType === "admin_review"
									) ?
										"Awaiting Admin"
									:	"Final steps",
								status:
									(
										isChatClosed ||
										messages[messages.length - 1]
											?.actionType === "admin_review"
									) ?
										"complete"
									:	"pending",
							},
						].map((step, i) => (
							<li key={i} className="flex gap-6 relative">
								{i < 3 && (
									<div className="absolute left-[15px] top-10 w-0.5 h-10 bg-slate-100" />
								)}
								<div
									className={cn(
										"w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-500",
										step.status === "complete" ?
											"bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-200/60"
										: step.status === "active" ?
											"bg-white border-2 border-emerald-500 text-emerald-600 shadow-xl shadow-emerald-100/80 ring-4 ring-emerald-50"
										:	"bg-slate-50 border border-slate-200 text-slate-300",
									)}
								>
									{step.status === "complete" ?
										<CheckCircle2 size={18} />
									:	i + 1}
								</div>
								<div>
									<h4
										className={cn(
											"font-bold text-sm tracking-tight",
											step.status === "pending" ?
												"text-slate-400"
											:	"text-slate-900",
										)}
									>
										{step.title}
									</h4>
									<p className="text-xs text-slate-500 mt-1">
										{step.desc}
									</p>
								</div>
							</li>
						))}
					</ul>
				</nav>

				{/* Footer Message */}
				<div className="mt-auto p-6 backdrop-blur-md bg-white/40 border border-white/60 rounded-[2rem] italic text-xs text-slate-600 leading-relaxed shadow-sm">
					"Our AI helps you get resolutions 10x faster than standard
					support."
				</div>
			</aside>

			{/* Right Panel: Chat Interface */}
			<main className="flex-1 flex flex-col relative bg-transparent">
				{/* Order Header */}
				<div className="bg-white/90 backdrop-blur-md border-b border-slate-200/60 p-6 px-12 shadow-sm">
					<div className="flex items-center gap-4">
						<div className="w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-200 rounded-[1.25rem] flex items-center justify-center shadow-inner">
							<Package className="w-8 h-8 text-slate-400" />
						</div>
						<div>
							<h2 className="text-xl font-bold text-slate-900 tracking-tight">
								{orderData.productName}
							</h2>
							<p className="text-sm text-slate-500">
								Order ID: {orderData.id} • {orderData.price}
							</p>
						</div>
					</div>
				</div>

				{/* Chat History */}
				<div className="flex-1 overflow-y-auto p-12 pr-16 space-y-8 scroll-smooth pb-32">
					<AnimatePresence>
						{messages.map((msg, i) => (
							<motion.div
								key={i}
								initial={{ opacity: 0, y: 20, scale: 0.95 }}
								animate={{ opacity: 1, y: 0, scale: 1 }}
								className={cn(
									"flex gap-4",
									msg.role === "user" ?
										"flex-row-reverse"
									:	"flex-row",
								)}
							>
								{/* Avatar */}
								<div
									className={cn(
										"flex-shrink-0 w-10 h-10 rounded-[1.25rem] flex items-center justify-center shadow-md",
										msg.role === "bot" ?
											"bg-gradient-to-br from-emerald-500 to-teal-500 text-white"
										:	"bg-white border border-slate-200/80 text-slate-400",
									)}
								>
									{msg.role === "bot" ?
										<Sparkles size={20} />
									:	<div className="w-5 h-5 bg-slate-100 rounded-lg" />
									}
								</div>

								<div
									className={cn(
										"max-w-[80%] space-y-4",
										msg.role === "user" ?
											"items-end"
										:	"items-start",
									)}
								>
									{/* Message Bubble */}
									<div
										className={cn(
											"p-6 rounded-[2rem] shadow-sm text-sm leading-relaxed tracking-tight",
											msg.role === "bot" ?
												"bg-white text-slate-800 rounded-tl-none border border-slate-100/50 shadow-md"
											:	"bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-tr-none shadow-emerald-500/20 shadow-lg",
										)}
									>
										<p
											dangerouslySetInnerHTML={{
												__html: msg.content?.replace(
													/\*\*(.*?)\*\*/g,
													"<strong>$1</strong>",
												),
											}}
										/>
									</div>

									{/* File Upload Zone */}
									{msg.role === "bot" &&
										msg.showUpload &&
										!hasPhotoUploaded &&
										i === messages.length - 1 && (
											<motion.div
												initial={{
													opacity: 0,
													scale: 0.95,
												}}
												animate={{
													opacity: 1,
													scale: 1,
												}}
												className="mt-4 w-full"
											>
												<div className="border-2 border-dashed border-slate-200 rounded-[2rem] p-10 bg-white hover:border-emerald-500 hover:border-solid transition-all duration-300 text-center group cursor-pointer shadow-sm hover:shadow-emerald-100 hover:shadow-lg">
													<input
														type="file"
														id="photo-upload"
														className="hidden"
														onChange={
															handleFileUpload
														}
														accept="image/*"
													/>
													<label
														htmlFor="photo-upload"
														className="cursor-pointer block"
													>
														<div className="w-16 h-16 bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-600 rounded-[1.25rem] flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-inner">
															<Upload size={32} />
														</div>
														<p className="text-sm font-bold text-slate-900 tracking-tight">
															Click to upload or
															drag & drop
														</p>
														<p className="text-xs text-slate-400 mt-1">
															Verification takes
															seconds
														</p>
													</label>
												</div>
											</motion.div>
										)}

									{/* Offer Cards */}
									{msg.role === "bot" &&
										msg.showOffer &&
										i === messages.length - 1 && (
											<motion.div
												initial={{
													opacity: 0,
													scale: 0.95,
												}}
												animate={{
													opacity: 1,
													scale: 1,
												}}
												className="grid grid-cols-2 gap-4 mt-4 w-full max-w-2xl"
											>
												{/* Exchange Option */}
												{(msg.actionType ===
													"full_options" ||
													msg.actionType ===
														"exchange_only") && (
													<motion.div
														whileHover={{
															scale: 1.02,
														}}
														onClick={() =>
															handleOfferSelection(
																"exchange",
															)
														}
														className="p-6 bg-white border-2 border-transparent bg-gradient-to-br from-white via-white to-emerald-50/30 rounded-[2rem] shadow-2xl shadow-emerald-200/60 cursor-pointer relative overflow-hidden group ring-2 ring-emerald-500/40 hover:ring-emerald-500 transition-all duration-300"
													>
														<div className="absolute -right-4 -top-4 w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rotate-12 group-hover:rotate-45 transition-transform duration-500" />
														<Sparkles className="absolute right-2 top-2 text-white w-4 h-4" />
														<h4 className="font-bold text-slate-900 mb-1 relative z-10 tracking-tight">
															Instant Exchange
														</h4>
														<p className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500 font-bold text-lg mb-4 relative z-10 tracking-tight">
															+ ₹300 Store Credit
														</p>
														<div className="flex items-center gap-2 text-[10px] text-emerald-600 font-bold uppercase tracking-widest relative z-10">
															<ShieldCheck
																size={14}
																className="text-emerald-500"
															/>{" "}
															Auto-Approved
														</div>
													</motion.div>
												)}

												{/* Refund Option */}
												{msg.actionType ===
													"full_options" && (
													<motion.div
														whileHover={{
															scale: 1.02,
														}}
														onClick={() =>
															handleOfferSelection(
																"refund",
															)
														}
														className="p-6 bg-white border border-slate-200 rounded-3xl cursor-pointer hover:bg-slate-50 transition-colors"
													>
														<h4 className="font-bold text-slate-900 mb-1 tracking-tight">
															Standard Refund
														</h4>
														<p className="text-slate-500 text-sm mb-4 italic">
															5-7 Business Days
														</p>
														<div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
															<Package
																size={14}
															/>{" "}
															Normal Processing
														</div>
													</motion.div>
												)}
											</motion.div>
										)}

									{/* Dynamic Options Pills */}
									{msg.role === "bot" &&
										msg.options &&
										msg.options.length > 0 &&
										i === messages.length - 1 && (
											<motion.div
												initial={{
													opacity: 0,
													scale: 0.95,
												}}
												animate={{
													opacity: 1,
													scale: 1,
												}}
												className="flex flex-wrap gap-3 mt-4"
											>
												{msg.options.map(
													(option, idx) => (
														<motion.button
															key={idx}
															whileHover={{
																scale: 1.05,
															}}
															whileTap={{
																scale: 0.95,
															}}
															onClick={async () => {
																// Append user's choice to chat
																setMessages(
																	(prev) => [
																		...prev,
																		{
																			role: "user",
																			content:
																				option,
																			timestamp:
																				new Date(),
																		},
																	],
																);
																// Send to AI for next response
																await sendMessageToAgent(
																	option,
																);
															}}
															className="px-6 py-3 bg-emerald-50 text-emerald-700 font-semibold text-sm rounded-2xl border-2 border-emerald-200 hover:bg-emerald-100 hover:border-emerald-400 transition-all shadow-sm"
														>
															{option}
														</motion.button>
													),
												)}
											</motion.div>
										)}

									{/* Timestamp */}
									<span className="text-[10px] text-slate-400 font-medium px-2">
										{msg.timestamp.toLocaleTimeString([], {
											hour: "2-digit",
											minute: "2-digit",
										})}
									</span>
								</div>
							</motion.div>
						))}

						{/* Loading Indicator */}
						{isLoading && (
							<motion.div
								initial={{ opacity: 0, scale: 0.9 }}
								animate={{ opacity: 1, scale: 1 }}
								className="flex gap-4"
							>
								<div className="w-10 h-10 rounded-[1.25rem] bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg animate-pulse">
									<Loader2 className="text-white w-5 h-5 animate-spin" />
								</div>
								<div className="p-4 bg-white rounded-[2rem] rounded-tl-none border border-slate-100/50 shadow-sm flex items-center gap-3">
									<span className="text-xs font-bold text-slate-400">
										System is thinking...
									</span>
								</div>
							</motion.div>
						)}
					</AnimatePresence>
					<div ref={chatEndRef} />
				</div>

				{/* Chat Input Bar */}
				<div className="absolute bottom-6 left-6 right-6 bg-white/70 backdrop-blur-xl border border-white/80 rounded-[2rem] p-6 shadow-2xl">
					<div className="max-w-4xl mx-auto relative group">
						<input
							type="text"
							value={userInput}
							onChange={(e) => setUserInput(e.target.value)}
							onKeyDown={(e) => {
								if (
									e.key === "Enter" &&
									!isInputDisabled &&
									userInput.trim()
								) {
									submitTextMsg(userInput);
								}
							}}
							disabled={isInputDisabled}
							placeholder={
								isInputDisabled ?
									"Please select an option above..."
								:	"Type your message..."
							}
							className={cn(
								"w-full bg-slate-50/50 border-2 border-slate-100 focus:border-emerald-400/50 focus:bg-white rounded-[1.75rem] px-8 py-5 pr-20 transition-all outline-none text-slate-800 font-medium shadow-sm tracking-tight placeholder:text-slate-400",
								isInputDisabled &&
									"opacity-50 cursor-not-allowed",
							)}
						/>
						<button
							disabled={
								!userInput.trim() ||
								isLoading ||
								isInputDisabled
							}
							onClick={() => submitTextMsg(userInput)}
							className="absolute right-3 top-3 w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 disabled:opacity-30 disabled:grayscale transition-all rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-300/40 active:scale-95 disabled:cursor-not-allowed"
						>
							<ArrowRight size={24} />
						</button>
					</div>
					<p className="text-center text-[10px] text-slate-400 font-semibold uppercase tracking-widest mt-4 opacity-40">
						Encrypted & Secure Session • Openleaf AI Agent v2.4
					</p>
				</div>
			</main>
		</div>
	);
}

// ----------------------------------------------------------------------------
// "use client";

// import { useState, useRef, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
// 	Package,
// 	CheckCircle2,
// 	Loader2,
// 	Sparkles,
// 	ArrowRight,
// 	ShieldCheck,
// 	Upload,
// } from "lucide-react";
// import { cn } from "@/lib/utils";
// import { orders } from "@/data/dummyData";
// import { useParams } from "next/navigation";

// // Define message type interface
// interface Message {
// 	role: string;
// 	content: string;
// 	timestamp: Date;
// 	showUpload?: boolean;
// 	showOffer?: boolean;
// 	options?: string[];
// }

// export default function OrderReturnChatPage() {
// 	const params = useParams();
// 	const orderId = params.orderId as string;

// 	// Find the order from dummy data
// 	const orderData = orders.find((o) => o.id === orderId) || {
// 		productName: "Sample Product",
// 		price: "₹1,500",
// 		id: "123",
// 	};

// 	// Chat state management
// 	const [messages, setMessages] = useState<Message[]>([
// 		{
// 			role: "bot",
// 			content:
// 				"Hi! To start your return for this item, please upload a clear photo of the product.",
// 			timestamp: new Date(),
// 			showUpload: true,
// 		},
// 	]);
// 	const [userInput, setUserInput] = useState("");
// 	const [isLoading, setIsLoading] = useState(false);
// 	const [hasPhotoUploaded, setHasPhotoUploaded] = useState(false);
// 	const [isOfferPresented, setIsOfferPresented] = useState(false);
// 	const [hasOptionsDisplayed, setHasOptionsDisplayed] = useState(false);
// 	const [isChatClosed, setIsChatClosed] = useState(false);
// 	const chatEndRef = useRef<HTMLDivElement>(null);

// 	const scrollToBottom = () => {
// 		chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
// 	};

// 	useEffect(() => {
// 		scrollToBottom();
// 	}, [messages, isLoading]);

// 	// Handle file upload via Cloudinary and external verification
// 	const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
// 		const file = e.target.files?.[0];
// 		if (!file) return;

// 		setIsLoading(true);
// 		setHasPhotoUploaded(true);

// 		// Add user upload message
// 		setMessages((prev) => [
// 			...prev,
// 			{
// 				role: "user",
// 				content: "📷 Photo uploaded",
// 				timestamp: new Date(),
// 			},
// 		]);

// 		// Add AI scanning loading message
// 		setMessages((prev) => [
// 			...prev,
// 			{
// 				role: "bot",
// 				content: "⏳ AI is scanning image for authenticity...",
// 				timestamp: new Date(),
// 			},
// 		]);

// 		try {
// 			// --- MOCKED EXTERNAL VERIFICATION FOR TESTING ---
// 			// We skip the fetch to /api/verify-image to avoid rendering/Cloudinary issues during testing
// 			await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate wait

// 			const result = {
// 				analysis: {
// 					is_authentic: true, // Force success
// 					is_ai_generated: false,
// 					verdict: "Image looks real.",
// 				},
// 			};

// 			// Remove loading message
// 			setMessages((prev) => prev.slice(0, -1));

// 			const isAuthentic = result.analysis?.is_authentic === true;

// 			if (isAuthentic) {
// 				// Pass analysis data to AI agent
// 				await sendMessageToAgent(
// 					"[SYSTEM: Image authenticated. Analysis complete. Ask follow-up questions based on the damage detected.]",
// 					{
// 						productName: orderData?.productName,
// 						hasImage: true,
// 						analysis: result.analysis,
// 					},
// 				);
// 			} else {
// 				// Fraud detected
// 				setMessages((prev) => [
// 					...prev,
// 					{
// 						role: "bot",
// 						content:
// 							"🚨 Our system detected an anomaly with this image. This return has been flagged for manual review.",
// 						timestamp: new Date(),
// 					},
// 				]);
// 				setIsChatClosed(true); // Lock chat
// 			}
// 		} catch (error) {
// 			console.error("Verification error:", error);
// 			setMessages((prev) => prev.slice(0, -1));
// 			setMessages((prev) => [
// 				...prev,
// 				{
// 					role: "bot",
// 					content:
// 						"Sorry, I encountered an error during verification. Please try again.",
// 					timestamp: new Date(),
// 				},
// 			]);
// 		} finally {
// 			setIsLoading(false);
// 		}
// 	};

// 	// --- MOCKED SEND MESSAGE TO AGENT ---
// 	const sendMessageToAgent = async (
// 		userText: string,
// 		contextOverride: any = null,
// 	) => {
// 		setIsLoading(true);

// 		try {
// 			/* ======================================================== */
// 			/* 🛑 REAL API CALL (COMMENTED OUT FOR MOCK TESTING) 🛑     */
// 			/* ======================================================== */
// 			// const response = await fetch("/api/chat-agent", {
// 			//         method: "POST",
// 			//         headers: { "Content-Type": "application/json" },
// 			//         body: JSON.stringify({
// 			//                 history: chatHistory,
// 			//                 userInput: userText,
// 			//                 productContext: contextOverride || { productName: orderData?.productName },
// 			//         }),
// 			// });
// 			// const aiResponse = await response.json();

// 			/* ======================================================== */
// 			/* 🛠️ MOCK AI RESPONSE GENERATOR 🛠️                         */
// 			/* ======================================================== */
// 			await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate AI thinking
// 			let aiResponse = {
// 				reply_text: "",
// 				suggested_options: [],
// 				is_offer_made: false,
// 				disable_input: false,
// 			};

// 			if (userText.includes("[SYSTEM: Image authenticated")) {
// 				aiResponse = {
// 					reply_text:
// 						"Thanks for the photo. I can see the issue. Did this happen during delivery or after opening?",
// 					suggested_options: [
// 						"Arrived like this",
// 						"Happened after opening",
// 						"Not sure",
// 					],
// 					is_offer_made: false,
// 					disable_input: true, // Lock text input so they must click an option
// 				};
// 			} else {
// 				// If they clicked an option, mock the final offer
// 				aiResponse = {
// 					reply_text:
// 						"I understand. To make this right, I can offer you an instant exchange plus some store credit, or we can process a standard refund.",
// 					suggested_options: [],
// 					is_offer_made: true,
// 					disable_input: true, // Keep locked
// 				};
// 			}
// 			/* ======================================================== */

// 			// Add AI's response to UI
// 			setMessages((prev) => [
// 				...prev,
// 				{
// 					role: "bot",
// 					content: aiResponse.reply_text,
// 					timestamp: new Date(),
// 					options: aiResponse.suggested_options,
// 					showOffer: aiResponse.is_offer_made,
// 				},
// 			]);

// 			// Control input state
// 			if (aiResponse.disable_input || aiResponse.is_offer_made) {
// 				setHasOptionsDisplayed(true);
// 			} else {
// 				setHasOptionsDisplayed(false);
// 			}

// 			// Sync the isOfferPresented state for journey stepper
// 			if (aiResponse.is_offer_made) {
// 				setIsOfferPresented(true);
// 			}
// 		} catch (error) {
// 			console.error("Agent Error:", error);
// 		} finally {
// 			setIsLoading(false);
// 		}
// 	};

// 	const submitTextMsg = async (text: string) => {
// 		if (!text.trim() || isLoading) return;
// 		setMessages((prev) => [
// 			...prev,
// 			{ role: "user", content: text, timestamp: new Date() },
// 		]);
// 		setUserInput("");
// 		await sendMessageToAgent(text);
// 	};

// 	const handleOfferSelection = (offerType: "exchange" | "refund") => {
// 		const offerText =
// 			offerType === "exchange" ? "Instant Exchange" : "Standard Refund";

// 		setMessages((prev) => [
// 			...prev,
// 			{
// 				role: "user",
// 				content: offerText,
// 				timestamp: new Date(),
// 			},
// 			{
// 				role: "bot",
// 				content:
// 					offerType === "exchange" ?
// 						"Perfect choice! 🎉 Your exchange is approved. Check your email for pickup instructions. You may now close this window."
// 					:	"Understood. Your refund of " +
// 						orderData?.price +
// 						" has been initiated. Check your email for tracking. You may now close this window.",
// 				timestamp: new Date(),
// 			},
// 		]);

// 		setIsChatClosed(true); // <--- TERMINAL STATE ACTIVATED
// 		setIsOfferPresented(false);
// 		setHasOptionsDisplayed(false);
// 	};

// 	const isInputDisabled =
// 		hasOptionsDisplayed || isOfferPresented || isChatClosed;

// 	if (!orderData) return <div>Order not found</div>;

// 	return (
// 		<div className="flex h-screen w-full bg-slate-50 overflow-hidden font-sans">
// 			{/* Left Panel: Resolution Journey */}
// 			<aside className="w-[30%] min-w-[320px] bg-white border-r border-slate-200 p-10 flex flex-col shrink-0">
// 				<div className="flex items-center gap-4 mb-12">
// 					<div className="bg-emerald-500 p-3 rounded-2xl shadow-lg shadow-emerald-200">
// 						<Package className="text-white w-6 h-6" />
// 					</div>
// 					<h1 className="text-2xl font-bold text-slate-900 tracking-tight">
// 						Openleaf
// 					</h1>
// 				</div>

// 				<nav className="flex-1">
// 					<h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">
// 						Your Return Journey
// 					</h3>
// 					<ul className="space-y-10">
// 						{[
// 							{
// 								title: "Item Details",
// 								desc: orderData.productName,
// 								status: "complete",
// 							},
// 							{
// 								title: "Photo Upload",
// 								desc:
// 									hasPhotoUploaded ? "Photo verified" : (
// 										"Waiting for photo"
// 									),
// 								status:
// 									hasPhotoUploaded ? "complete" : "active",
// 							},
// 							{
// 								title: "Resolution",
// 								desc:
// 									isChatClosed ? "Option selected"
// 									: isOfferPresented ? "Choose your option"
// 									: "Pending",
// 								status:
// 									isChatClosed ? "complete"
// 									: isOfferPresented ? "active"
// 									: "pending",
// 							},
// 							{
// 								title: "Confirmation",
// 								desc:
// 									isChatClosed ? "Return processed" : (
// 										"Final steps"
// 									),
// 								status: isChatClosed ? "complete" : "pending",
// 							},
// 						].map((step, i) => (
// 							<li key={i} className="flex gap-6 relative">
// 								{i < 3 && (
// 									<div className="absolute left-[15px] top-10 w-0.5 h-10 bg-slate-100" />
// 								)}
// 								<div
// 									className={cn(
// 										"w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-500",
// 										step.status === "complete" ?
// 											"bg-emerald-500 text-white shadow-lg shadow-emerald-100"
// 										: step.status === "active" ?
// 											"bg-white border-2 border-emerald-500 text-emerald-500 shadow-xl shadow-emerald-50"
// 										:	"bg-slate-50 border border-slate-200 text-slate-300",
// 									)}
// 								>
// 									{step.status === "complete" ?
// 										<CheckCircle2 size={18} />
// 									:	i + 1}
// 								</div>
// 								<div>
// 									<h4
// 										className={cn(
// 											"font-bold text-sm",
// 											step.status === "pending" ?
// 												"text-slate-400"
// 											:	"text-slate-900",
// 										)}
// 									>
// 										{step.title}
// 									</h4>
// 									<p className="text-xs text-slate-500 mt-1">
// 										{step.desc}
// 									</p>
// 								</div>
// 							</li>
// 						))}
// 					</ul>
// 				</nav>
// 			</aside>

// 			{/* Right Panel: Chat Interface */}
// 			<main className="flex-1 flex flex-col relative bg-slate-50/50">
// 				{/* Order Header */}
// 				<div className="bg-white border-b border-slate-200 p-6 px-12">
// 					<div className="flex items-center gap-4">
// 						<div className="w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl flex items-center justify-center">
// 							<Package className="w-8 h-8 text-slate-400" />
// 						</div>
// 						<div>
// 							<h2 className="text-xl font-bold text-slate-900">
// 								{orderData.productName}
// 							</h2>
// 							<p className="text-sm text-slate-500">
// 								Order ID: {orderData.id} • {orderData.price}
// 							</p>
// 						</div>
// 					</div>
// 				</div>

// 				{/* Chat History */}
// 				<div className="flex-1 overflow-y-auto p-12 pr-16 space-y-8 scroll-smooth pb-32">
// 					<AnimatePresence>
// 						{messages.map((msg, i) => (
// 							<motion.div
// 								key={i}
// 								initial={{ opacity: 0, y: 20, scale: 0.95 }}
// 								animate={{ opacity: 1, y: 0, scale: 1 }}
// 								className={cn(
// 									"flex gap-4",
// 									msg.role === "user" ?
// 										"flex-row-reverse"
// 									:	"flex-row",
// 								)}
// 							>
// 								<div
// 									className={cn(
// 										"flex-shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center shadow-md",
// 										msg.role === "bot" ?
// 											"bg-emerald-500 text-white"
// 										:	"bg-white border border-slate-200 text-slate-400",
// 									)}
// 								>
// 									{msg.role === "bot" ?
// 										<Sparkles size={20} />
// 									:	<div className="w-5 h-5 bg-slate-100 rounded-lg" />
// 									}
// 								</div>

// 								<div
// 									className={cn(
// 										"max-w-[80%] space-y-4",
// 										msg.role === "user" ?
// 											"items-end"
// 										:	"items-start",
// 									)}
// 								>
// 									<div
// 										className={cn(
// 											"p-6 rounded-3xl shadow-sm text-sm leading-relaxed",
// 											msg.role === "bot" ?
// 												"bg-white text-slate-800 rounded-tl-none border border-slate-100"
// 											:	"bg-emerald-600 text-white rounded-tr-none",
// 										)}
// 									>
// 										<p
// 											dangerouslySetInnerHTML={{
// 												__html: msg.content?.replace(
// 													/\*\*(.*?)\*\*/g,
// 													"<strong>$1</strong>",
// 												),
// 											}}
// 										/>
// 									</div>

// 									{/* Dynamic Options Pills */}
// 									{msg.role === "bot" &&
// 										msg.options &&
// 										msg.options.length > 0 &&
// 										i === messages.length - 1 && (
// 											<div className="flex flex-wrap gap-3 mt-4">
// 												{msg.options.map(
// 													(option, idx) => (
// 														<motion.button
// 															key={idx}
// 															whileHover={{
// 																scale: 1.05,
// 															}}
// 															whileTap={{
// 																scale: 0.95,
// 															}}
// 															onClick={() =>
// 																submitTextMsg(
// 																	option,
// 																)
// 															}
// 															className="px-6 py-3 bg-emerald-50 text-emerald-700 font-semibold text-sm rounded-2xl border-2 border-emerald-200 hover:bg-emerald-100 hover:border-emerald-400 transition-all shadow-sm"
// 														>
// 															{option}
// 														</motion.button>
// 													),
// 												)}
// 											</div>
// 										)}

// 									{/* File Upload Zone */}
// 									{msg.role === "bot" &&
// 										msg.showUpload &&
// 										!hasPhotoUploaded &&
// 										i === messages.length - 1 && (
// 											<div className="mt-4 w-full border-2 border-dashed border-slate-200 rounded-3xl p-10 bg-white hover:border-emerald-500 transition-all text-center cursor-pointer relative">
// 												<input
// 													type="file"
// 													className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
// 													onChange={handleFileUpload}
// 													accept="image/*"
// 												/>
// 												<div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
// 													<Upload size={32} />
// 												</div>
// 												<p className="text-sm font-bold text-slate-900">
// 													Click to upload or drag &
// 													drop
// 												</p>
// 											</div>
// 										)}

// 									{/* Offer Cards */}
// 									{msg.role === "bot" &&
// 										msg.showOffer &&
// 										i === messages.length - 1 && (
// 											<div className="grid grid-cols-2 gap-4 mt-4 w-full max-w-2xl">
// 												<div
// 													onClick={() =>
// 														handleOfferSelection(
// 															"exchange",
// 														)
// 													}
// 													className="p-6 bg-white border-2 border-emerald-500 rounded-3xl shadow-2xl cursor-pointer relative overflow-hidden group"
// 												>
// 													<h4 className="font-bold text-slate-900 mb-1">
// 														Instant Exchange
// 													</h4>
// 													<p className="text-emerald-600 font-bold text-lg mb-4">
// 														+ ₹300 Store Credit
// 													</p>
// 													<div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
// 														<ShieldCheck
// 															size={14}
// 															className="text-emerald-500"
// 														/>{" "}
// 														Auto-Approved
// 													</div>
// 												</div>
// 												<div
// 													onClick={() =>
// 														handleOfferSelection(
// 															"refund",
// 														)
// 													}
// 													className="p-6 bg-white border border-slate-200 rounded-3xl cursor-pointer hover:bg-slate-50 transition-colors"
// 												>
// 													<h4 className="font-bold text-slate-900 mb-1">
// 														Standard Refund
// 													</h4>
// 													<p className="text-slate-500 text-sm mb-4 italic">
// 														5-7 Business Days
// 													</p>
// 												</div>
// 											</div>
// 										)}
// 								</div>
// 							</motion.div>
// 						))}

// 						{/* Loading Indicator */}
// 						{isLoading && (
// 							<motion.div
// 								initial={{ opacity: 0, scale: 0.9 }}
// 								animate={{ opacity: 1, scale: 1 }}
// 								className="flex gap-4"
// 							>
// 								<div className="w-10 h-10 rounded-2xl bg-emerald-500 flex items-center justify-center animate-pulse">
// 									<Loader2 className="text-white w-5 h-5 animate-spin" />
// 								</div>
// 								<div className="p-4 bg-white rounded-3xl rounded-tl-none border border-slate-100 flex items-center gap-3">
// 									<span className="text-xs font-bold text-slate-400">
// 										AI is thinking...
// 									</span>
// 								</div>
// 							</motion.div>
// 						)}
// 					</AnimatePresence>
// 					<div ref={chatEndRef} />
// 				</div>

// 				{/* Chat Input Bar */}
// 				<div className="absolute bottom-0 w-full bg-white/80 backdrop-blur-xl border-t border-slate-200/60 p-6 px-12">
// 					<div className="max-w-4xl mx-auto relative flex gap-2">
// 						<input
// 							type="text"
// 							value={userInput}
// 							onChange={(e) => setUserInput(e.target.value)}
// 							onKeyDown={(e) => {
// 								if (
// 									e.key === "Enter" &&
// 									!isInputDisabled &&
// 									userInput.trim()
// 								)
// 									submitTextMsg(userInput);
// 							}}
// 							disabled={isInputDisabled}
// 							placeholder={
// 								isChatClosed ?
// 									"Session closed. Resolution in progress."
// 								: isInputDisabled ?
// 									"Please select an option above..."
// 								:	"Type your message..."
// 							}
// 							className={cn(
// 								"flex-1 bg-slate-100/50 border-2 border-transparent focus:border-emerald-500/20 focus:bg-white rounded-[24px] px-8 py-5 transition-all outline-none text-slate-800 font-medium",
// 								isInputDisabled &&
// 									"opacity-50 cursor-not-allowed bg-gray-100 text-gray-400",
// 							)}
// 						/>
// 						<button
// 							disabled={
// 								!userInput.trim() ||
// 								isLoading ||
// 								isInputDisabled
// 							}
// 							onClick={() => submitTextMsg(userInput)}
// 							className="w-16 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-30 disabled:bg-gray-400 transition-all rounded-[24px] flex items-center justify-center text-white cursor-pointer disabled:cursor-not-allowed"
// 						>
// 							<ArrowRight size={24} />
// 						</button>
// 					</div>
// 				</div>
// 			</main>
// 		</div>
// 	);
// }
