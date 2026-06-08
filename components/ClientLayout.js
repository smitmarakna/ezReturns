"use client";

import Navigation from "@/components/Navigation";

export default function ClientLayout({ children }) {
	return (
		<>
			<Navigation />
			{children}
		</>
	);
}
