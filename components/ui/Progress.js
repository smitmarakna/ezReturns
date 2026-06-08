"use client";

import { cn } from "@/lib/utils";

export default function Progress({
	value = 0,
	className,
	showLabel = false,
	color = "emerald",
}) {
	const colors = {
		emerald: "bg-emerald-500",
		rose: "bg-rose-500",
		amber: "bg-amber-500",
		slate: "bg-slate-500",
	};

	return (
		<div className={cn("w-full", className)}>
			<div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
				<div
					className={cn(
						"h-2.5 rounded-full transition-all duration-500",
						colors[color],
					)}
					style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
				/>
			</div>
			{showLabel && (
				<p className="text-xs text-slate-600 mt-1">{value}%</p>
			)}
		</div>
	);
}
