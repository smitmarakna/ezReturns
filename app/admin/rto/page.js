"use client";

import { motion } from "framer-motion";
import { Send, CheckCircle, AlertTriangle } from "lucide-react";
import AdminLayout from "@/components/layouts/AdminLayout";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Progress from "@/components/ui/Progress";
import { preDeliveryOrders } from "@/data/dummyData";
import { cn } from "@/lib/utils";

export default function RTORiskPage() {
	return (
		<AdminLayout>
			<div className="space-y-6">
				{/* Page Header */}
				<div>
					<h1 className="text-3xl font-bold text-slate-800 mb-2">
						Pre-Delivery RTO Risk Assessment
					</h1>
					<p className="text-slate-600">
						AI-powered Cash-on-Delivery risk analysis before
						shipping
					</p>
				</div>

				{/* Summary Stats */}
				<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
					<Card className="bg-gradient-to-br from-emerald-50 to-white border-emerald-200">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm font-medium text-slate-600 mb-1">
									Low Risk Orders
								</p>
								<h3 className="text-2xl font-bold text-emerald-600">
									{
										preDeliveryOrders.filter(
											(o) => o.rtoRisk < 30,
										).length
									}
								</h3>
							</div>
							<CheckCircle className="w-8 h-8 text-emerald-500" />
						</div>
					</Card>

					<Card className="bg-gradient-to-br from-amber-50 to-white border-amber-200">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm font-medium text-slate-600 mb-1">
									Medium Risk
								</p>
								<h3 className="text-2xl font-bold text-amber-600">
									{
										preDeliveryOrders.filter(
											(o) =>
												o.rtoRisk >= 30 &&
												o.rtoRisk < 70,
										).length
									}
								</h3>
							</div>
							<AlertTriangle className="w-8 h-8 text-amber-500" />
						</div>
					</Card>

					<Card className="bg-gradient-to-br from-rose-50 to-white border-rose-200">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm font-medium text-slate-600 mb-1">
									High Risk Orders
								</p>
								<h3 className="text-2xl font-bold text-rose-600">
									{
										preDeliveryOrders.filter(
											(o) => o.rtoRisk >= 70,
										).length
									}
								</h3>
							</div>
							<AlertTriangle className="w-8 h-8 text-rose-500" />
						</div>
					</Card>

					<Card className="bg-gradient-to-br from-slate-50 to-white border-slate-200">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm font-medium text-slate-600 mb-1">
									Total Pending
								</p>
								<h3 className="text-2xl font-bold text-slate-800">
									{preDeliveryOrders.length}
								</h3>
							</div>
							<Send className="w-8 h-8 text-slate-500" />
						</div>
					</Card>
				</div>

				{/* Orders Table */}
				<Card>
					<h3 className="text-xl font-bold text-slate-800 mb-6">
						COD Orders Awaiting Verification
					</h3>
					<div className="overflow-x-auto">
						<table className="w-full">
							<thead>
								<tr className="border-b border-gray-200">
									<th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
										Order ID
									</th>
									<th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
										Customer Name
									</th>
									<th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
										Pincode
									</th>
									<th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
										Payment
									</th>
									<th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
										Amount
									</th>
									<th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
										RTO Risk Score
									</th>
									<th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">
										Actions
									</th>
								</tr>
							</thead>
							<tbody>
								{preDeliveryOrders.map((order, index) => {
									const getRiskLevel = (score) => {
										if (score >= 70) return "high";
										if (score >= 30) return "medium";
										return "low";
									};

									const riskLevel = getRiskLevel(
										order.rtoRisk,
									);

									return (
										<motion.tr
											key={order.orderId}
											initial={{ opacity: 0, y: 10 }}
											animate={{ opacity: 1, y: 0 }}
											transition={{ delay: index * 0.05 }}
											className={cn(
												"border-b border-gray-100 transition-colors",
												riskLevel === "high" ?
													"bg-rose-50 hover:bg-rose-100"
												: riskLevel === "medium" ?
													"bg-amber-50 hover:bg-amber-100"
												:	"hover:bg-gray-50",
											)}
										>
											<td className="py-4 px-4">
												<span className="font-mono text-sm text-slate-800 font-semibold">
													{order.orderId}
												</span>
											</td>
											<td className="py-4 px-4">
												<span className="text-sm text-slate-700">
													{order.customerName}
												</span>
											</td>
											<td className="py-4 px-4">
												<span className="text-sm text-slate-700 font-mono">
													{order.pincode}
												</span>
											</td>
											<td className="py-4 px-4">
												<Badge variant="warning">
													{order.paymentMethod}
												</Badge>
											</td>
											<td className="py-4 px-4">
												<span className="text-sm font-semibold text-slate-800">
													{order.amount}
												</span>
											</td>
											<td className="py-4 px-4">
												<div className="space-y-2">
													<div className="flex items-center gap-3">
														<Progress
															value={
																order.rtoRisk
															}
															color={
																(
																	riskLevel ===
																	"high"
																) ?
																	"rose"
																: (
																	riskLevel ===
																	"medium"
																) ?
																	"amber"
																:	"emerald"
															}
															className="w-32"
														/>
														<span className="text-sm font-bold text-slate-700">
															{order.rtoRisk}%
														</span>
													</div>
													<Badge
														variant={
															(
																riskLevel ===
																"high"
															) ?
																"danger"
															: (
																riskLevel ===
																"medium"
															) ?
																"warning"
															:	"success"
														}
													>
														{riskLevel === "high" ?
															"High Risk"
														: (
															riskLevel ===
															"medium"
														) ?
															"Medium Risk"
														:	"Low Risk"}
													</Badge>
												</div>
											</td>
											<td className="py-4 px-4 text-right">
												<div className="flex justify-end gap-2">
													{riskLevel === "high" ?
														<Button
															variant="danger"
															size="sm"
															className="flex items-center gap-2"
														>
															<Send className="w-4 h-4" />
															Send Mail
															Verification
														</Button>
													:	<Button
															variant="primary"
															size="sm"
															className="flex items-center gap-2"
														>
															<CheckCircle className="w-4 h-4" />
															Approve Shipping
														</Button>
													}
												</div>
											</td>
										</motion.tr>
									);
								})}
							</tbody>
						</table>
					</div>
				</Card>

				{/* Information Panel */}
				<Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
					<div className="flex items-start gap-4">
						<div className="p-3 bg-blue-100 rounded-lg">
							<AlertTriangle className="w-6 h-6 text-blue-600" />
						</div>
						<div>
							<h4 className="font-bold text-slate-800 mb-2">
								How RTO Risk is Calculated
							</h4>
							<p className="text-sm text-slate-700 leading-relaxed">
								Our AI analyzes multiple factors including
								customer history, delivery location patterns,
								order value, phone number verification status,
								and historical RTO rates in the area. High-risk
								orders (70%+) are flagged for additional
								verification via Mail before shipping to
								prevent costly return-to-origin scenarios.
							</p>
						</div>
					</div>
				</Card>
			</div>
		</AdminLayout>
	);
}
