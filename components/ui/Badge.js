"use client";

import { cn } from "@/lib/utils";

export default function Badge({ children, variant = "default", className }) {
	const variants = {
		default: "bg-gray-100 text-gray-700",
		low: "bg-emerald-50 text-emerald-700 border border-emerald-200",
		medium: "bg-amber-50 text-amber-700 border border-amber-200",
		high: "bg-rose-50 text-rose-700 border border-rose-200",
		success: "bg-emerald-50 text-emerald-700 border border-emerald-200",
		warning: "bg-amber-50 text-amber-700 border border-amber-200",
		danger: "bg-rose-50 text-rose-700 border border-rose-200",
	};

	return (
		<span
			className={cn(
				"inline-flex items-center px-3 py-1 rounded-full text-xs font-medium",
				variants[variant],
				className,
			)}
		>
			{children}
		</span>
	);
}

export { Badge };
