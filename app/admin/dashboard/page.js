"use client";

import { TrendingUp, Shield, Package } from "lucide-react";
import { MetricCard, Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { adminMetrics, chartData, recentReturns } from "@/data/dummyData";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const iconMap = {
	TrendingUp: TrendingUp,
	Shield: Shield,
	Package: Package,
};

export default function AdminDashboard() {
	return (
		<div className="min-h-screen bg-gray-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				<div className="mb-8">
					<h1 className="text-4xl font-bold text-gray-900 mb-2">
						Business Impact Dashboard
					</h1>
					<p className="text-gray-600">
						Real-time insights into your returns & exchanges
						performance
					</p>
				</div>

				{/* Metrics Row */}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
					{adminMetrics.map((metric, index) => {
						const Icon = iconMap[metric.icon];
						return (
							
							<motion.div
								key={metric.id}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: index * 0.1 }}
							>
								<MetricCard
									label={metric.label}
									value={metric.value}
									subtitle={metric.subtitle}
									change={metric.change}
									icon={Icon}
									color={metric.color}
									trend={metric.trend}
								/>
							</motion.div>
						);
					})}
				</div>

				{/* Chart Section */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.4 }}
				>
					<Card className="p-8 mb-8">
						<h2 className="text-2xl font-bold text-gray-900 mb-6">
							Refunds vs. Exchanges (Last 30 Days)
						</h2>

						<div className="space-y-6">
							{chartData.labels.map((label, index) => {
								const refundValue = chartData.refunds[index];
								const exchangeValue =
									chartData.exchanges[index];
								const total = refundValue + exchangeValue;
								const refundPercent =
									(refundValue / total) * 100;
								const exchangePercent =
									(exchangeValue / total) * 100;

								return (
									<div key={label}>
										<div className="flex items-center justify-between mb-2">
											<span className="text-sm font-medium text-gray-700">
												{label}
											</span>
											<div className="flex items-center gap-6 text-sm">
												<span className="text-rose-600 font-medium">
													{refundValue} Refunds
												</span>
												<span className="text-emerald-600 font-medium">
													{exchangeValue} Exchanges
												</span>
											</div>
										</div>
										<div className="flex h-10 w-full rounded-lg overflow-hidden">
											<motion.div
												initial={{ width: 0 }}
												animate={{
													width: `${refundPercent}%`,
												}}
												transition={{
													delay: 0.5 + index * 0.1,
													duration: 0.8,
												}}
												className="bg-rose-500 flex items-center justify-center text-white text-sm font-medium"
											>
												{refundPercent > 15 &&
													`${Math.round(refundPercent)}%`}
											</motion.div>
											<motion.div
												initial={{ width: 0 }}
												animate={{
													width: `${exchangePercent}%`,
												}}
												transition={{
													delay: 0.5 + index * 0.1,
													duration: 0.8,
												}}
												className="bg-emerald-500 flex items-center justify-center text-white text-sm font-medium"
											>
												{exchangePercent > 15 &&
													`${Math.round(exchangePercent)}%`}
											</motion.div>
										</div>
									</div>
								);
							})}
						</div>

						<div className="mt-6 flex items-center justify-center gap-6 text-sm">
							<div className="flex items-center gap-2">
								<div className="w-3 h-3 rounded-full bg-rose-500" />
								<span className="text-gray-600">Refunds</span>
							</div>
							<div className="flex items-center gap-2">
								<div className="w-3 h-3 rounded-full bg-emerald-500" />
								<span className="text-gray-600">Exchanges</span>
							</div>
						</div>
					</Card>
				</motion.div>

				{/* Recent Returns Table */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.6 }}
				>
					<Card className="p-8">
						<h2 className="text-2xl font-bold text-gray-900 mb-6">
							Recent Return Decisions
						</h2>

						<div className="overflow-x-auto">
							<table className="w-full">
								<thead>
									<tr className="border-b border-gray-200">
										<th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
											Order ID
										</th>
										<th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
											Risk Score
										</th>
										<th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
											AI Decision
										</th>
										<th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">
											Financial Impact
										</th>
									</tr>
								</thead>
								<tbody>

									{recentReturns.map((item, index) => (
										<motion.tr
											key={item.orderId}
											initial={{ opacity: 0 }}
											animate={{ opacity: 1 }}
											transition={{
												delay: 0.8 + index * 0.05,
											}}
											className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
										>
											<td className="py-4 px-4">
												<span className="font-mono text-sm font-medium text-gray-900">
													{item.orderId}
												</span>
											</td>
											<td className="py-4 px-4">
												<Badge
													variant={
														(
															item.riskScore ===
															"Low"
														) ?
															"low"
														: (
															item.riskScore ===
															"Medium"
														) ?
															"medium"
														:	"high"
													}
												>
													{item.riskScore}
												</Badge>
											</td>
											<td className="py-4 px-4">
												<Badge
													variant={
														(
															item.aiDecision ===
															"Auto-Approved"
														) ?
															"success"
														: (
															item.aiDecision ===
															"Blocked"
														) ?
															"warning"
														:	"default"
													}
												>
													{item.aiDecision}
												</Badge>
											</td>
											<td className="py-4 px-4 text-right">
												<span
													className={cn(
														"font-semibold",
														(
															item.impact ===
																"positive"
														) ?
															"text-emerald-600"
														: (
															item.impact ===
															"neutral"
														) ?
															"text-gray-600"
														:	"text-rose-600",
													)}
												>
													{item.financialImpact}
												</span>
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
