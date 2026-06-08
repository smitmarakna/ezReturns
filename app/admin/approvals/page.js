"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
	CheckSquare,
	AlertOctagon,
	Check,
	X,
	Eye,
	ShieldAlert,
	Clock,
} from "lucide-react";
import AdminLayout from "@/components/layouts/AdminLayout";
import Card from "@/components/ui/Card";

// Initial Mock Data
const initialApprovals = [
	{
		id: "REV-9091",
		orderId: "ORD-2024-0998",
		customer: "Tarang",
		product: "Classic Denim Jacket",
		riskScore: 9,
		flagReason: "High COD Rejection History + Suspected AI Image Override",
		status: "Requires Manual Review",
		// time: "10 mins ago",
		amount: "₹3,499",
	},
];

export default function ApprovalsPage() {
	// 1. Move data into state so we can modify it
	const [approvals, setApprovals] = useState(initialApprovals);

	// 2. Action handler to remove the card (Removed TS type annotation)
	const handleResolveItem = (id) => {
		setApprovals((prev) => prev.filter((item) => item.id !== id));
	};

	return (
		<AdminLayout>
			<div className="space-y-6">
				{/* Page Header */}
				<div>
					<h1 className="text-3xl font-bold text-slate-800 mb-2 tracking-tight">
						Manual Approvals
					</h1>
					<p className="text-slate-600">
						Review and approve flagged return requests routed by the
						Risk Engine
					</p>
				</div>

				{/* 3. AnimatePresence handles the smooth transition between the list and empty state */}
				<AnimatePresence mode="wait">
					{approvals.length === 0 ?
						<motion.div
							key="empty-state"
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, scale: 0.95 }}
							transition={{ duration: 0.3 }}
						>
							<Card className="text-center py-24 border-2 border-dashed border-slate-200 bg-slate-50/50">
								<CheckSquare className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
								<h3 className="text-xl font-bold text-slate-700 mb-2">
									No Pending Approvals
								</h3>
								<p className="text-slate-500 font-medium">
									You're all caught up! All returns are being
									handled autonomously by AI.
								</p>
							</Card>
						</motion.div>
					:	<div className="space-y-6">
							<AnimatePresence>
								{approvals.map((approval, index) => (
									<motion.div
										key={approval.id}
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										// 4. The Exit Animation: Fades out, shrinks slightly, and collapses height
										exit={{
											opacity: 0,
											scale: 0.95,
											height: 0,
											marginBottom: 0,
											overflow: "hidden",
										}}
										transition={{
											duration: 0.3,
											delay: index * 0.05,
										}}
									>
										<Card className="p-0 border border-slate-200 shadow-sm rounded-[1.5rem]">
											{/* Card Header */}
											<div className="bg-white border-b border-slate-100 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
												<div className="flex items-center gap-4">
													<h3 className="text-lg font-bold text-slate-900 font-mono">
														{approval.orderId}
													</h3>
													<span className="px-3 py-1 bg-rose-100 text-rose-700 text-xs font-bold rounded-full flex items-center gap-1.5 uppercase tracking-wider">
														<AlertOctagon
															size={14}
														/>{" "}
														{approval.status}
													</span>
												</div>
												<div className="flex items-center text-slate-400 text-sm font-medium gap-1.5">
													<Clock size={16} />{" "}
													{approval.time}
												</div>
											</div>

											{/* Card Body */}
											<div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 bg-slate-50/30">
												{/* Left Side: Context Info */}
												<div className="space-y-5">
													<div className="grid grid-cols-2 gap-4">
														<div>
															<p className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-1">
																Customer
															</p>
															<p className="font-semibold text-slate-800">
																{
																	approval.customer
																}
															</p>
														</div>
														<div>
															<p className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-1">
																Amount
															</p>
															<p className="font-semibold text-slate-800">
																{
																	approval.amount
																}
															</p>
														</div>
													</div>
													<div>
														<p className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-1">
															Product to Return
														</p>
														<div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-sm w-fit pr-6">
															<div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
																<span className="text-lg">
																	👕
																</span>
															</div>
															<p className="font-semibold text-slate-800">
																{
																	approval.product
																}
															</p>
														</div>
													</div>
												</div>

												{/* Right Side: Risk Alert Panel */}
												<div className="bg-rose-50 border border-rose-100 rounded-2xl p-5 flex flex-col justify-center relative overflow-hidden">
													<div className="absolute right-0 top-0 w-32 h-32 bg-rose-100/50 rounded-full blur-2xl -mr-10 -mt-10" />

													<div className="relative z-10">
														<div className="flex items-center gap-2 mb-3">
															<ShieldAlert
																className="text-rose-600"
																size={24}
															/>
															<h4 className="font-extrabold text-rose-700 text-lg">
																Risk Score:{" "}
																{
																	approval.riskScore
																}
																/10
															</h4>
														</div>
														<p className="text-sm text-rose-800 font-medium leading-relaxed">
															<span className="font-bold">
																Flagged Reason:
															</span>{" "}
															{
																approval.flagReason
															}
														</p>
													</div>
												</div>
											</div>

											{/* Card Footer: Action Buttons */}
											<div className="bg-white p-6 border-t border-slate-100 flex flex-wrap items-center justify-end gap-3">
												<button className="px-5 py-2.5 flex items-center gap-2 text-sm font-bold text-slate-600 bg-white hover:bg-slate-50 border-2 border-slate-200 hover:border-slate-300 rounded-xl transition-all mr-auto">
													<Eye size={18} /> View Chat
													Logs
												</button>

												{/* 5. Attach the handler to the action buttons */}
												<button
													onClick={() =>
														handleResolveItem(
															approval.id,
														)
													}
													className="px-5 py-2.5 flex items-center gap-2 text-sm font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border-2 border-rose-200 hover:border-rose-300 rounded-xl transition-all active:scale-95"
												>
													<X size={18} /> Reject
													Return
												</button>

												<button
													onClick={() =>
														handleResolveItem(
															approval.id,
														)
													}
													className="px-5 py-2.5 flex items-center gap-2 text-sm font-bold text-white bg-emerald-500 hover:bg-emerald-600 border-2 border-emerald-500 hover:border-emerald-600 shadow-md shadow-emerald-200 rounded-xl transition-all active:scale-95"
												>
													<Check size={18} /> Force
													Approve
												</button>
											</div>
										</Card>
									</motion.div>
								))}
							</AnimatePresence>
						</div>
					}
				</AnimatePresence>
			</div>
		</AdminLayout>
	);
}
