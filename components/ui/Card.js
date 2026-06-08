"use client";

import { cn } from "@/lib/utils";

export default function Card({ children, className, ...props }) {
	return (
		<div
			className={cn(
				"bg-white rounded-xl border border-gray-200 shadow-sm p-6",
				className,
			)}
			{...props}
		>
			{children}
		</div>
	);
}

export { Card };

export function MetricCard({
	label,
	value,
	subtitle,
	change,
	icon: Icon,
	color = "emerald",
	trend,
}) {
	const colors = {
		emerald: "bg-emerald-50 text-emerald-600",
		rose: "bg-rose-50 text-rose-600",
		gray: "bg-gray-50 text-gray-600",
	};

	return (
		<Card className="p-6">
			<div className="flex items-start justify-between">
				<div>
					<p className="text-sm font-medium text-gray-600">{label}</p>
					<p className="text-3xl font-bold text-gray-900 mt-2">
						{value}
					</p>
					{subtitle && (
						<p className="text-sm text-gray-500 mt-1">{subtitle}</p>
					)}
					{change && (
						<p
							className={cn(
								"text-sm font-medium mt-2",
								trend === "up" ? "text-emerald-600" : (
									"text-rose-600"
								),
							)}
						>
							{change}
						</p>
					)}
				</div>
				<div className={cn("p-3 rounded-lg", colors[color])}>
					{Icon && <Icon className="w-6 h-6" />}
				</div>
			</div>
		</Card>
	);
}
