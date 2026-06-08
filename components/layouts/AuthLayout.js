"use client";

import { Package } from "lucide-react";

export default function AuthLayout({ children }) {
	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex items-center justify-center p-4">
			{/* Subtle background pattern */}
			<div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />

			{/* Floating Brand Logo */}
			<div className="absolute top-8 left-8 flex items-center gap-3">
				<div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white p-3 rounded-xl shadow-lg">
					<Package className="w-6 h-6" />
				</div>
				<div>
					<h1 className="text-2xl font-bold text-slate-800">
						Openleaf
					</h1>
					<p className="text-sm text-slate-500">
						Smart Returns Platform
					</p>
				</div>
			</div>

			{/* Main Auth Content */}
			<div className="w-full max-w-5xl">{children}</div>
		</div>
	);
}
