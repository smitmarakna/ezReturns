"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
	Package,
	LayoutDashboard,
	AlertTriangle,
	ShoppingBag,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navigation() {
	const pathname = usePathname();

	const customerLinks = [
		{ href: "/orders", label: "My Orders", icon: ShoppingBag },
	];

	const adminLinks = [
		{ href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
		{
			href: "/admin/pre-delivery",
			label: "Pre-Delivery Risk",
			icon: AlertTriangle,
		},
	];

	return (
		<nav className="bg-white border-b border-gray-200 sticky top-0 z-30">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-16">
					<div className="flex items-center gap-3">
						<div className="bg-black text-white p-2 rounded-lg">
							<Package className="w-6 h-6" />
						</div>
						<div>
							<h1 className="text-xl font-bold text-gray-900">
								Openleaf
							</h1>
							<p className="text-xs text-gray-500">
								Smart Returns Platform
							</p>
						</div>
					</div>

					<div className="flex items-center gap-8">
						<div className="flex items-center gap-1">
							{customerLinks.map((link) => {
								const Icon = link.icon;
								const isActive = pathname === link.href;
								return (
									<Link
										key={link.href}
										href={link.href}
										className={cn(
											"flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200",
											isActive ?
												"bg-black text-white"
											:	"text-gray-600 hover:bg-gray-100 hover:text-gray-900",
										)}
									>
										<Icon className="w-4 h-4" />
										{link.label}
									</Link>
								);
							})}
						</div>

						<div className="h-8 w-px bg-gray-200" />

						<div className="flex items-center gap-1">
							{adminLinks.map((link) => {
								const Icon = link.icon;
								const isActive = pathname === link.href;
								return (
									<Link
										key={link.href}
										href={link.href}
										className={cn(
											"flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200",
											isActive ?
												"bg-black text-white"
											:	"text-gray-600 hover:bg-gray-100 hover:text-gray-900",
										)}
									>
										<Icon className="w-4 h-4" />
										{link.label}
									</Link>
								);
							})}
						</div>
					</div>
				</div>
			</div>
		</nav>
	);
}
