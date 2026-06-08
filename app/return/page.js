"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
	Ruler,
	AlertCircle,
	RefreshCw,
	ThumbsDown,
	Check,
	Sparkles,
	Clock,
	Upload,
	X,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { returnReasons, exchangeOffer } from "@/data/dummyData";
import { cn } from "@/lib/utils";

const iconMap = {
	Ruler: Ruler,
	AlertCircle: AlertCircle,
	RefreshCw: RefreshCw,
	ThumbsDown: ThumbsDown,
};

export default function ReturnPage() {
	const searchParams = useSearchParams();
	const orderId = searchParams.get("orderId");
	const [step, setStep] = useState(1);
	const [selectedReason, setSelectedReason] = useState(null);
	const [uploadedFile, setUploadedFile] = useState(null);

	const handleReasonSelect = (reasonId) => {
		setSelectedReason(reasonId);
		setTimeout(() => {
			if (reasonId === "damaged") {
				setStep(2.5); // Risk upload step
			} else {
				setStep(2); // Offer step
			}
		}, 300);
	};

	const handleFileUpload = (e) => {
		const file = e.target.files?.[0];
		if (file) {
			setUploadedFile(file.name);
			setTimeout(() => setStep(2), 500);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
			<div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Progress Bar */}
				<div className="mb-8">
					<div className="flex items-center justify-center gap-2 mb-4">
						<div
							className={cn(
								"w-8 h-8 rounded-full flex items-center justify-center font-semibold transition-all",
								step >= 1 ?
									"bg-black text-white"
								:	"bg-gray-200 text-gray-500",
							)}
						>
							1
						</div>
						<div
							className={cn(
								"w-16 h-1 transition-all",
								step >= 2 ? "bg-black" : "bg-gray-200",
							)}
						/>
						<div
							className={cn(
								"w-8 h-8 rounded-full flex items-center justify-center font-semibold transition-all",
								step >= 2 ?
									"bg-black text-white"
								:	"bg-gray-200 text-gray-500",
							)}
						>
							2
						</div>
					</div>
					<p className="text-center text-sm text-gray-600">
						{step === 1 && "Select your reason"}
						{step === 2.5 && "Upload verification"}
						{step >= 2 && step !== 2.5 && "Choose your option"}
					</p>
				</div>

				<AnimatePresence mode="wait">
					{/* STEP 1: Select Return Reason */}
					{step === 1 && (
						<motion.div
							key="step1"
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{ opacity: 0, x: 20 }}
						>
							<Card className="p-8">
								<h2 className="text-3xl font-bold text-gray-900 mb-2">
									Why are you returning this?
								</h2>
								<p className="text-gray-600 mb-8">
									Help us understand so we can offer you the
									best solution
								</p>

								<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
									{returnReasons.map((reason) => {
										const Icon = iconMap[reason.icon];
										return (
											<motion.button
												key={reason.id}
												whileHover={{ scale: 1.02 }}
												whileTap={{ scale: 0.98 }}
												onClick={() =>
													handleReasonSelect(
														reason.id,
													)
												}
												className={cn(
													"p-6 rounded-xl border-2 transition-all text-left",
													(
														selectedReason ===
															reason.id
													) ?
														"border-black bg-gray-50"
													:	"border-gray-200 hover:border-gray-300 bg-white",
												)}
											>
												<div className="flex items-start gap-4">
													<div className="p-3 bg-gray-100 rounded-lg">
														<Icon className="w-6 h-6 text-gray-700" />
													</div>
													<div>
														<h3 className="font-bold text-gray-900 mb-1">
															{reason.label}
														</h3>
														<p className="text-sm text-gray-600">
															{reason.description}
														</p>
													</div>
												</div>
											</motion.button>
										);
									})}
								</div>
							</Card>
						</motion.div>
					)}

					{/* STEP 2.5: Risk Upload (for damaged items) */}
					{step === 2.5 && (
						<motion.div
							key="step2.5"
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{ opacity: 0, x: 20 }}
						>
							<Card className="p-8">
								<h2 className="text-3xl font-bold text-gray-900 mb-2">
									Upload Verification
								</h2>
								<p className="text-gray-600 mb-8">
									Please upload a photo of the product tags to
									verify the damage
								</p>

								<label
									htmlFor="file-upload"
									className="border-2 border-dashed border-gray-300 rounded-xl p-12 flex flex-col items-center justify-center cursor-pointer hover:border-gray-400 hover:bg-gray-50 transition-all"
								>
									<input
										id="file-upload"
										type="file"
										className="hidden"
										accept="image/*"
										onChange={handleFileUpload}
									/>
									<Upload className="w-12 h-12 text-gray-400 mb-4" />
									<p className="text-lg font-medium text-gray-900 mb-1">
										{uploadedFile ?
											uploadedFile
										:	"Click to upload or drag and drop"}
									</p>
									<p className="text-sm text-gray-500">
										PNG, JPG up to 10MB
									</p>
								</label>

								{uploadedFile && (
									<motion.div
										initial={{ opacity: 0, y: 10 }}
										animate={{ opacity: 1, y: 0 }}
										className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center justify-between"
									>
										<div className="flex items-center gap-2">
											<Check className="w-5 h-5 text-emerald-600" />
											<p className="text-sm font-medium text-emerald-900">
												File uploaded successfully
											</p>
										</div>
										<button
											onClick={() =>
												setUploadedFile(null)
											}
											className="text-emerald-600 hover:text-emerald-700"
										>
											<X className="w-5 h-5" />
										</button>
									</motion.div>
								)}

								<div className="flex gap-3 mt-8">
									<Button
										variant="outline"
										onClick={() => setStep(1)}
										className="flex-1"
									>
										Back
									</Button>
								</div>
							</Card>
						</motion.div>
					)}

					{/* STEP 2: AI-Powered Offer */}
					{step === 2 && (
						<motion.div
							key="step2"
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{ opacity: 0, x: 20 }}
						>
							<div className="space-y-6">
								<div className="text-center mb-8">
									<div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full mb-4">
										<Sparkles className="w-4 h-4" />
										<span className="text-sm font-medium">
											AI-Powered Recommendation
										</span>
									</div>
									<h2 className="text-3xl font-bold text-gray-900">
										We have a better option for you!
									</h2>
								</div>

								{/* Option A: Exchange (Highlighted) */}
								<motion.div
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.2 }}
								>
									<Card className="p-8 relative overflow-hidden border-2 border-emerald-500 bg-gradient-to-br from-emerald-50 to-white">
										<div className="absolute top-0 right-0 px-4 py-1 bg-emerald-500 text-white text-xs font-bold rounded-bl-lg">
											RECOMMENDED
										</div>

										<div className="flex items-start gap-4 mb-6">
											<div className="p-3 bg-emerald-100 rounded-lg">
												<RefreshCw className="w-6 h-6 text-emerald-600" />
											</div>
											<div className="flex-grow">
												<h3 className="text-2xl font-bold text-gray-900 mb-2">
													{
														exchangeOffer.options
															.exchange.title
													}
												</h3>
												<p className="text-lg font-semibold text-emerald-600">
													+{" "}
													{
														exchangeOffer.options
															.exchange.bonus
													}
												</p>
											</div>
										</div>

										<ul className="space-y-3 mb-6">
											{exchangeOffer.options.exchange.benefits.map(
												(benefit, i) => (
													<li
														key={i}
														className="flex items-center gap-3"
													>
														<Check className="w-5 h-5 text-emerald-600 flex-shrink-0" />
														<span className="text-gray-700">
															{benefit}
														</span>
													</li>
												),
											)}
										</ul>

										<Button
											variant="emerald"
											className="w-full text-lg py-4"
										>
											Accept Exchange Offer
											<Sparkles className="w-5 h-5" />
										</Button>
									</Card>
								</motion.div>

								{/* Option B: Refund (De-emphasized) */}
								<motion.div
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.3 }}
								>
									<Card className="p-6 bg-white border-gray-200">
										<div className="flex items-start gap-4 mb-4">
											<div className="p-2 bg-gray-100 rounded-lg">
												<Clock className="w-5 h-5 text-gray-600" />
											</div>
											<div className="flex-grow">
												<h3 className="text-lg font-bold text-gray-900 mb-1">
													{
														exchangeOffer.options
															.refund.title
													}
												</h3>
												<p className="text-sm text-gray-600">
													{
														exchangeOffer.options
															.refund.timeline
													}
												</p>
											</div>
										</div>

										<ul className="space-y-2 mb-4">
											{exchangeOffer.options.refund.benefits.map(
												(benefit, i) => (
													<li
														key={i}
														className="flex items-center gap-2 text-sm text-gray-600"
													>
														<div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
														{benefit}
													</li>
												),
											)}
										</ul>

										<Button
											variant="ghost"
											className="w-full"
										>
											Request Refund Instead
										</Button>
									</Card>
								</motion.div>

								<Button
									variant="outline"
									onClick={() => setStep(1)}
									className="w-full"
								>
									Change Reason
								</Button>
							</div>
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</div>
	);
}
