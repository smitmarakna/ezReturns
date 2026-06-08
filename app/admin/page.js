"use client";

import { motion } from "framer-motion";
import {
	TrendingUp,
	Shield,
	Package,
	Sparkles,
	AlertTriangle,
	AlertCircle,
} from "lucide-react";
import AdminLayout from "@/components/layouts/AdminLayout";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import {
	inventoryMetrics,
	returnReasonsData,
	qualityAlerts,
	problematicSKUs,
	chartData,
	recentReturns,
} from "@/data/dummyData";
import { cn } from "@/lib/utils";

export default function AdminDashboardPage() {
	return (
		<AdminLayout>
			<div className="space-y-8">
				{/* Page Header */}
				<div>
					<h1 className="text-3xl font-bold text-slate-800 mb-2 tracking-tight">
						Business Impact Dashboard
					</h1>
					<p className="text-slate-600">
						AI-powered insights on returns, fraud, and revenue
						retention
					</p>
				</div>

				{/* Section A: Top Metrics Grid (4 cards) */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.2 }}
					className="grid grid-cols-1 md:grid-cols-4 gap-6"
				>
					{inventoryMetrics.map((metric, index) => {
						const Icon =
							metric.icon === "TrendingUp" ? TrendingUp
							: metric.icon === "Shield" ? Shield
							: metric.icon === "Sparkles" ? Sparkles
							: Package;

						return (
							<Card
								key={metric.id}
								className={cn(
									"hover:shadow-xl transition-all duration-300",
									metric.highlighted &&
										"relative overflow-hidden",
									metric.highlighted &&
										"before:absolute before:inset-0 before:rounded-xl before:p-[2px] before:bg-gradient-to-br before:from-emerald-400 before:via-emerald-500 before:to-emerald-600",
									metric.highlighted &&
										"before:-z-10 before:animate-pulse",
								)}
							>
								<div className="flex items-start justify-between">
									<div>
										<p className="text-sm font-medium text-slate-600 mb-1">
											{metric.label}
										</p>
										<h3
											className={cn(
												"text-3xl font-bold mb-2",
												metric.color === "emerald" ?
													"text-emerald-600"
												: metric.color === "rose" ?
													"text-rose-600"
												:	"text-slate-800",
											)}
										>
											{metric.value}
										</h3>
										{metric.change && (
											<div
												className={cn(
													"flex items-center gap-1 text-sm font-semibold",
													metric.trend === "up" ?
														"text-emerald-600"
													:	"text-rose-600",
												)}
											>
												{metric.change} from last month
											</div>
										)}
										{metric.subtitle && (
											<p className="text-sm text-slate-500">
												{metric.subtitle}
											</p>
										)}
									</div>
									<div
										className={cn(
											"p-3 rounded-xl",
											metric.color === "emerald" ?
												"bg-emerald-100 text-emerald-600"
											: metric.color === "rose" ?
												"bg-rose-100 text-rose-600"
											:	"bg-slate-100 text-slate-600",
										)}
									>
										<Icon className="w-6 h-6" />
									</div>
								</div>
							</Card>
						);
					})}
				</motion.div>

				{/* Section B: Root Cause & Alerts (Middle Row) */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
					{/* Left Column: Primary Return Drivers */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.3 }}
					>
						<Card>
							<h3 className="text-xl font-bold text-slate-800 mb-6 tracking-tight">
								Primary Return Drivers
							</h3>
							<div className="space-y-5">
								{returnReasonsData.map((reason, index) => (
									<div key={reason.id}>
										<div className="flex items-center justify-between mb-2">
											<span className="text-sm font-semibold text-slate-700">
												{reason.label}
											</span>
											<div className="flex items-center gap-3">
												<span className="text-sm font-bold text-slate-900">
													{reason.count} returns
												</span>
												<span
													className="text-sm font-bold"
													style={{
														color: reason.color,
													}}
												>
													{reason.percentage}%
												</span>
											</div>
										</div>
										<div className="h-3 bg-gray-100 rounded-full overflow-hidden">
											<motion.div
												initial={{ width: 0 }}
												animate={{
													width: `${reason.percentage}%`,
												}}
												transition={{
													delay: 0.5 + index * 0.1,
													duration: 0.6,
													ease: "easeOut",
												}}
												className="h-full rounded-full"
												style={{
													backgroundColor:
														reason.color,
												}}
											/>
										</div>
									</div>
								))}
							</div>
						</Card>
					</motion.div>

					{/* Right Column: Live Quality Control Alerts */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.4 }}
					>
						<Card>
							<h3 className="text-xl font-bold text-slate-800 mb-6 tracking-tight">
								Live Quality Control Alerts
							</h3>
							<div className="space-y-4">
								{qualityAlerts.map((alert, index) => (
									<motion.div
										key={alert.id}
										initial={{ opacity: 0, x: -10 }}
										animate={{ opacity: 1, x: 0 }}
										transition={{
											delay: 0.6 + index * 0.1,
										}}
										className={cn(
											"p-4 rounded-lg border-l-4 transition-all",
											alert.severity === "critical" ?
												"bg-red-50 border-red-500"
											:	"bg-amber-50 border-amber-500",
										)}
									>
										<div className="flex items-start justify-between gap-3">
											<div className="flex-1">
												<div className="flex items-center gap-2 mb-2">
													{(
														alert.severity ===
														"critical"
													) ?
														<AlertCircle className="w-5 h-5 text-red-600" />
													:	<AlertTriangle className="w-5 h-5 text-amber-600" />
													}
													<span
														className={cn(
															"text-sm font-bold uppercase tracking-wide",
															(
																alert.severity ===
																	"critical"
															) ?
																"text-red-600"
															:	"text-amber-600",
														)}
													>
														{alert.severity}
													</span>
												</div>
												<h4 className="font-semibold text-slate-800 mb-1">
													{alert.product}
												</h4>
												<p className="text-sm text-slate-600 mb-2">
													{alert.issue}
												</p>
												<p className="text-xs text-slate-500">
													{alert.timestamp}
												</p>
											</div>
											<button
												className={cn(
													"px-3 py-1.5 text-xs font-semibold rounded-lg border-2 transition-all whitespace-nowrap",
													(
														alert.severity ===
															"critical"
													) ?
														"border-red-500 text-red-600 hover:bg-red-600 hover:text-white"
													:	"border-amber-500 text-amber-600 hover:bg-amber-600 hover:text-white",
												)}
											>
												{alert.action}
											</button>
										</div>
									</motion.div>
								))}
							</div>
						</Card>
					</motion.div>
				</div>

				{/* Section C: Problematic Inventory Table (Bottom Row) */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.5 }}
					className="mt-8"
				>
					<Card>
						<h3 className="text-xl font-bold text-slate-800 mb-6 tracking-tight">
							High-Risk Inventory (Action Required)
						</h3>
						<div className="overflow-x-auto">
							<table className="w-full">
								<thead>
									<tr className="border-b border-gray-200">
										<th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
											Product Info
										</th>
										<th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
											SKU
										</th>
										<th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
											Return Rate
										</th>
										<th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
											Primary Issue
										</th>
										<th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
											Suggested Action
										</th>
									</tr>
								</thead>
								<tbody>
									{problematicSKUs.map((item, index) => (
										<motion.tr
											key={item.id}
											initial={{ opacity: 0, x: -20 }}
											animate={{ opacity: 1, x: 0 }}
											transition={{
												delay: 0.7 + index * 0.05,
											}}
											className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
										>
											<td className="py-4 px-4">
												<div>
													<p className="font-semibold text-slate-800">
														{item.productName}
													</p>
													<p className="text-sm text-slate-500">
														{item.category}
													</p>
												</div>
											</td>
											<td className="py-4 px-4">
												<span className="font-mono text-sm text-slate-700">
													{item.sku}
												</span>
											</td>
											<td className="py-4 px-4">
												<Badge
													variant={
														item.returnRate > 20 ?
															"danger"
														: item.returnRate > 10 ?
															"warning"
														:	"success"
													}
												>
													{item.returnRate}%
												</Badge>
											</td>
											<td className="py-4 px-4">
												<span className="text-sm text-slate-700">
													{item.primaryIssue}
												</span>
											</td>
											<td className="py-4 px-4">
												<button className="bg-slate-900 text-white hover:bg-slate-800 rounded-lg px-4 py-2 text-sm font-medium transition-colors">
													{item.suggestedAction}
												</button>
											</td>
										</motion.tr>
									))}
								</tbody>
							</table>
						</div>
					</Card>
				</motion.div>
			</div>
		</AdminLayout>
	);
}
