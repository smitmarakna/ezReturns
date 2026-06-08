"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
	LayoutDashboard,
	CheckSquare,
	AlertTriangle,
	Package,
	Menu,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function AdminLayout({ children }) {
	const pathname = usePathname();
	const [sidebarOpen, setSidebarOpen] = useState(true);

	const sidebarLinks = [
		{ href: "/admin", label: "Dashboard", icon: LayoutDashboard },
		{ href: "/admin/approvals", label: "Approvals", icon: CheckSquare },
		{
			href: "/admin/rto",
			label: "Pre-Delivery Risk",
			icon: AlertTriangle,
		},
	];

	return (
		<div className="min-h-screen bg-gray-50 flex">
			{/* Admin Sidebar */}
			<aside
				className={cn(
					"bg-white border-r border-gray-200 transition-all duration-300 fixed h-screen z-20",
					sidebarOpen ? "w-64" : "w-20",
				)}
			>
				<div className="flex flex-col h-full">
					{/* Brand Header */}
					<div className="h-16 border-b border-gray-200 flex items-center justify-between px-4">
						{sidebarOpen && (
							<div className="flex items-center gap-3">
								<div className="bg-gradient-to-br from-slate-700 to-slate-900 text-white p-2 rounded-xl shadow-md">
									<Package className="w-5 h-5" />
								</div>
								<div>
									<h1 className="text-lg font-bold text-slate-800">
										Openleaf
									</h1>
									<p className="text-xs text-slate-500">
										Admin Portal
									</p>
								</div>
							</div>
						)}
						<button
							onClick={() => setSidebarOpen(!sidebarOpen)}
							className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
						>
							<Menu className="w-5 h-5 text-slate-600" />
						</button>
					</div>

					{/* Navigation Links */}
					<nav className="flex-1 p-4 space-y-2">
						{sidebarLinks.map((link) => {
							const Icon = link.icon;
							const isActive = pathname === link.href;
							return (
								<Link
									key={link.href}
									href={link.href}
									className={cn(
										"flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200",
										isActive ?
											"bg-slate-800 text-white shadow-md"
										:	"text-slate-600 hover:bg-gray-100 hover:text-slate-900",
									)}
								>
									<Icon className="w-5 h-5 flex-shrink-0" />
									{sidebarOpen && <span>{link.label}</span>}
								</Link>
							);
						})}
					</nav>
				</div>
			</aside>

			{/* Main Content Area */}
			<div
				className={cn(
					"flex-1 transition-all duration-300",
					sidebarOpen ? "ml-64" : "ml-20",
				)}
			>
				<main className="p-8">{children}</main>
			</div>
		</div>
	);
}
