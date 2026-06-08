"use client";

import { MessageSquare, Truck, AlertTriangle, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { preDeliveryOrders } from "@/data/dummyData";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function PreDeliveryPage() {
	const getRiskColor = (risk) => {
		if (risk >= 70) return "bg-rose-500";
		if (risk >= 40) return "bg-amber-500";
		return "bg-emerald-500";
	};

	const getRiskTextColor = (risk) => {
		if (risk >= 70) return "text-rose-600";
		if (risk >= 40) return "text-amber-600";
		return "text-emerald-600";
	};

	const handleAction = (orderId, action) => {
		console.log(`${action} triggered for ${orderId}`);
		// This would connect to your API
	};

	return (
		<div className="min-h-screen bg-gray-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				<div className="mb-8">
					<div className="flex items-center gap-3 mb-2">
						<AlertTriangle className="w-8 h-8 text-rose-600" />
						<h1 className="text-4xl font-bold text-gray-900">
							Pre-Delivery RTO Risk Management
						</h1>
					</div>
					<p className="text-gray-600">
						Manage Cash-on-Delivery (COD) orders and prevent RTO
						losses before shipping
					</p>
				</div>

				{/* Summary Cards */}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
					>
						<Card className="p-6">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-gray-600">
										Total COD Orders
									</p>
									<p className="text-3xl font-bold text-gray-900 mt-1">
										{preDeliveryOrders.length}
									</p>
								</div>
								<div className="p-3 bg-gray-100 rounded-lg">
									<Truck className="w-6 h-6 text-gray-600" />
								</div>
							</div>
						</Card>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.1 }}
					>
						<Card className="p-6">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-gray-600">
										High Risk Orders
									</p>
									<p className="text-3xl font-bold text-rose-600 mt-1">
										{
											preDeliveryOrders.filter(
												(o) => o.rtoRisk >= 70,
											).length
										}
									</p>
								</div>
								<div className="p-3 bg-rose-100 rounded-lg">
									<AlertTriangle className="w-6 h-6 text-rose-600" />
								</div>
							</div>
						</Card>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.2 }}
					>
						<Card className="p-6">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-gray-600">
										Low Risk Orders
									</p>
									<p className="text-3xl font-bold text-emerald-600 mt-1">
										{
											preDeliveryOrders.filter(
												(o) => o.rtoRisk < 40,
											).length
										}
									</p>
								</div>
								<div className="p-3 bg-emerald-100 rounded-lg">
									<CheckCircle className="w-6 h-6 text-emerald-600" />
								</div>
							</div>
						</Card>
					</motion.div>
				</div>

				{/* Orders Table */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.3 }}
				>
					<Card className="p-8">
						<h2 className="text-2xl font-bold text-gray-900 mb-6">
							Pending COD Orders
						</h2>

						<div className="overflow-x-auto">
							<table className="w-full">
								<thead>
									<tr className="border-b border-gray-200">
										<th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
											Order ID
										</th>
										<th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
											Customer
										</th>
										<th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
											Pincode
										</th>
										<th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
											Amount
										</th>
										<th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
											RTO Risk Score
										</th>
										<th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">
											Action
										</th>
									</tr>
								</thead>
								<tbody>
									{preDeliveryOrders.map((order, index) => (
										<motion.tr
											key={order.orderId}
											initial={{ opacity: 0 }}
											animate={{ opacity: 1 }}
											transition={{
												delay: 0.5 + index * 0.05,
											}}
											className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
										>
											<td className="py-4 px-4">
												<span className="font-mono text-sm font-medium text-gray-900">
													{order.orderId}
												</span>
											</td>
											<td className="py-4 px-4">
												<span className="text-sm text-gray-900">
													{order.customerName}
												</span>
											</td>
											<td className="py-4 px-4">
												<span className="text-sm text-gray-600 font-mono">
													{order.pincode}
												</span>
											</td>
											<td className="py-4 px-4">
												<span className="text-sm font-semibold text-gray-900">
													{order.amount}
												</span>
											</td>
											<td className="py-4 px-4">
												<div className="space-y-2">
													<div className="flex items-center gap-3">
														<div className="flex-grow bg-gray-200 rounded-full h-2 overflow-hidden">
															<motion.div
																initial={{
																	width: 0,
																}}
																animate={{
																	width: `${order.rtoRisk}%`,
																}}
																transition={{
																	delay:
																		0.7 +
																		index *
																			0.05,
																	duration: 0.5,
																}}
																className={cn(
																	"h-full",
																	getRiskColor(
																		order.rtoRisk,
																	),
																)}
															/>
														</div>
														<span
															className={cn(
																"text-sm font-bold min-w-[3rem] text-right",
																getRiskTextColor(
																	order.rtoRisk,
																),
															)}
														>
															{order.rtoRisk}%
														</span>
													</div>
												</div>
											</td>
											<td className="py-4 px-4 text-right">
												{order.rtoRisk >= 70 ?
													<Button
														variant="rose"
														onClick={() =>
															handleAction(
																order.orderId,
																"verify",
															)
														}
														className="text-sm"
													>
														<MessageSquare className="w-4 h-4" />
														Send Verification
													</Button>
												: order.rtoRisk >= 40 ?
													<Button
														variant="outline"
														onClick={() =>
															handleAction(
																order.orderId,
																"review",
															)
														}
														className="text-sm"
													>
														<AlertTriangle className="w-4 h-4" />
														Review
													</Button>
												:	<Button
														variant="emerald"
														onClick={() =>
															handleAction(
																order.orderId,
																"ship",
															)
														}
														className="text-sm"
													>
														<Truck className="w-4 h-4" />
														Ship Instantly
													</Button>
												}
											</td>
										</motion.tr>
									))}
								</tbody>
							</table>
						</div>
					</Card>
				</motion.div>
			</div>
		</div>
	);
}
