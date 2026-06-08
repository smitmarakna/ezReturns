"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Wallet, User, Package, FileText } from "lucide-react"; // Added FileText
import { cn } from "@/lib/utils";

export default function CustomerLayout({ children }) {
    const pathname = usePathname();

    const navLinks = [
        { href: "/orders", label: "My Orders", icon: ShoppingBag },
        { href: "/requests", label: "Requests", icon: FileText }, // New Link
        { href: "/wallet", label: "Wallet", icon: Wallet },
        { href: "/profile", label: "Profile", icon: User },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Customer Navbar */}
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Brand */}
                        <Link
                            href="/orders"
                            className="flex items-center gap-3"
                        >
                            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white p-2 rounded-xl shadow-md">
                                <Package className="w-6 h-6" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-slate-800">
                                    Openleaf
                                </h1>
                                <p className="text-xs text-slate-500">
                                    Customer Dashboard
                                </p>
                            </div>
                        </Link>

                        {/* Customer Navigation Links */}
                        <div className="flex items-center gap-2">
                            {navLinks.map((link) => {
                                const Icon = link.icon;
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={cn(
                                            "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200",
                                            isActive
                                                ? "bg-emerald-500 text-white shadow-md"
                                                : "text-slate-600 hover:bg-gray-100 hover:text-slate-900",
                                        )}
                                    >
                                        <Icon className="w-4 h-4" />
                                        <span className="hidden sm:inline">
                                            {link.label}
                                        </span>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>
        </div>
    );
}