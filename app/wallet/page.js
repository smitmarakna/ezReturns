"use client";

import { Wallet as WalletIcon, Plus, ArrowDown } from "lucide-react";
import CustomerLayout from "@/components/layouts/CustomerLayout";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function WalletPage() {
	return (
		<CustomerLayout>
			<div className="space-y-6">
				{/* Page Header */}
				<div>
					<h1 className="text-3xl font-bold text-slate-800 mb-2">
						My Wallet
					</h1>
					<p className="text-slate-600">
						Your store credits and transaction history
					</p>
				</div>

				{/* Balance Card */}
				<Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-emerald-100 text-sm mb-2">
								Available Balance
							</p>
							<h2 className="text-5xl font-bold mb-4">₹300</h2>
							<Button
								variant="outline"
								size="sm"
								className="bg-white/20 hover:bg-white/30 border-white/50 text-white"
							>
								<Plus className="w-4 h-4 mr-2" />
								Add Money
							</Button>
						</div>
						<WalletIcon className="w-24 h-24 text-emerald-300 opacity-50" />
					</div>
				</Card>

				{/* Recent Transactions */}
				<Card>
					<h3 className="text-xl font-bold text-slate-800 mb-4">
						Recent Transactions
					</h3>
					<div className="space-y-3">
						<div className="flex items-center justify-between py-3 border-b border-gray-100">
							<div className="flex items-center gap-3">
								<div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
									<Plus className="w-5 h-5 text-emerald-600" />
								</div>
								<div>
									<p className="font-semibold text-slate-800">
										Exchange Bonus
									</p>
									<p className="text-sm text-slate-500">
										Order #ORD-2024-1001
									</p>
								</div>
							</div>
							<div className="text-right">
								<p className="font-bold text-emerald-600">
									+₹300
								</p>
								<p className="text-xs text-slate-500">Today</p>
							</div>
						</div>
					</div>
				</Card>
			</div>
		</CustomerLayout>
	);
}
