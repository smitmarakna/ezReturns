"use client";

import { motion } from "framer-motion";
import { Package, Calendar, ArrowRight } from "lucide-react";
import CustomerLayout from "@/components/layouts/CustomerLayout";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { orders } from "@/data/dummyData";
import Link from "next/link";

export default function OrdersPage() {
	return (
		<CustomerLayout>	
			<div className="space-y-6">
				{/* Page Header */}
				<div>
					<h1 className="text-3xl font-bold text-slate-800 mb-2">
						My Orders
					</h1>
					<p className="text-slate-600">
						Track, return, or exchange your recent purchases
					</p>
				</div>

				{/* Orders Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					{orders.map((order, index) => (
						<motion.div
							key={order.id}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: index * 0.1, duration: 0.4 }}
						>
							<Card className="hover:shadow-xl transition-shadow duration-300">
								<div className="flex gap-4">
									{/* Product Image */}
									<div className="flex-shrink-0">
										<div className="w-32 h-32 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg flex items-center justify-center">
											<Package className="w-16 h-16 text-slate-400" />
										</div>
									</div>

									{/* Order Details */}
									<div className="flex-1 flex flex-col justify-between">
										<div>
											<div className="flex items-start justify-between mb-2">
												<div>
													<h3 className="font-bold text-lg text-slate-800 mb-1">
														{order.productName}
													</h3>
													<p className="text-sm text-slate-500">
														Order ID: {order.id}
													</p>
												</div>
												<Badge
													variant={
														(
															order.status ===
															"Delivered"
														) ?
															"success"
														: (
															order.status ===
															"Returned"
														) ?
															"default"
														:	"warning"
													}
												>
													{order.status}
												</Badge>
											</div>

											<div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
												<div className="flex items-center gap-1">
													<Calendar className="w-4 h-4" />
													{new Date(
														order.date,
													).toLocaleDateString(
														"en-US",
														{
															month: "short",
															day: "numeric",
															year: "numeric",
														},
													)}
												</div>
												<div className="font-semibold text-slate-800">
													{order.price}
												</div>
											</div>
										</div>

										{/* Action Button */}
										{order.canReturn ?
											<Link href={`/orders/${order.id}`}>
												<Button
													variant="primary"
													size="sm"
													className="w-full group"
												>
													<span className="flex items-center justify-center gap-2">
														Need Help / Return Item
														<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
													</span>
												</Button>
											</Link>
										:	<Button
												variant="ghost"
												size="sm"
												disabled
												className="w-full cursor-not-allowed"
											>
												Return window closed
											</Button>
										}
									</div>
								</div>
							</Card>
						</motion.div>
					))}
				</div>

				{/* Empty State for Demo */}
				{orders.length === 0 && (
					<div className="text-center py-20">
						<Package className="w-20 h-20 text-slate-300 mx-auto mb-4" />
						<h3 className="text-xl font-semibold text-slate-700 mb-2">
							No orders yet
						</h3>
						<p className="text-slate-500">
							Your orders will appear here once you make a
							purchase
						</p>
					</div>
				)}
			</div>
		</CustomerLayout>
	);
}
