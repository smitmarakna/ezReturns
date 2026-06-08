"use client";

import { cn } from "@/lib/utils";

export default function Button({
	children,
	variant = "primary",
	size = "md",
	className,
	...props
}) {
	const variants = {
		primary:
			"bg-emerald-500 hover:bg-emerald-600 text-white shadow-md hover:shadow-lg",
		secondary:
			"bg-slate-800 hover:bg-slate-900 text-white shadow-md hover:shadow-lg",
		outline:
			"bg-white border-2 border-slate-300 hover:border-slate-400 text-slate-700 hover:bg-slate-50",
		danger: "bg-rose-500 hover:bg-rose-600 text-white shadow-md hover:shadow-lg",
		ghost: "bg-transparent hover:bg-gray-100 text-slate-700",
	};

	const sizes = {
		sm: "px-3 py-1.5 text-sm",
		md: "px-4 py-2 text-base",
		lg: "px-6 py-3 text-lg",
	};

	return (
		<button
			className={cn(
				"rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
				variants[variant],
				sizes[size],
				className,
			)}
			{...props}
		>
			{children}
		</button>
	);
}
