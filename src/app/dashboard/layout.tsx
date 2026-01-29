"use client";

import { motion } from "framer-motion";
import { Brain, Search, Plus, Settings, LogOut, Clock, Tag, Layout } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import CaptureModal from "@/components/CaptureModal";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [isCaptureOpen, setIsCaptureOpen] = useState(false);

    const navItems = [
        { icon: <Layout className="w-5 h-5" />, label: "Overview", href: "/dashboard" },
        { icon: <Search className="w-5 h-5" />, label: "Queries", href: "/dashboard/query" },
        { icon: <Clock className="w-5 h-5" />, label: "Recent", href: "/dashboard/recent" },
        { icon: <Tag className="w-5 h-5" />, label: "Tags", href: "/dashboard/tags" },
    ];

    return (
        <div className="flex h-screen bg-[#050505] text-white">
            {/* Sidebar */}
            <aside className="w-64 border-r border-neutral-900 flex flex-col p-6">
                <div className="flex items-center gap-3 mb-12">
                    <div className="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center">
                        <Brain className="w-6 h-6 text-black" />
                    </div>
                    <span className="font-display font-bold text-xl tracking-tight">NeuroVault</span>
                </div>

                <nav className="flex-1 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${pathname === item.href
                                ? "bg-neutral-900 text-white shadow-lg"
                                : "text-neutral-500 hover:text-white hover:bg-neutral-900/50"
                                }`}
                        >
                            {item.icon}
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="pt-6 border-t border-neutral-900 space-y-2">
                    <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-500 hover:text-white hover:bg-neutral-900/50 w-full transition-all">
                        <Settings className="w-5 h-5" />
                        <span className="font-medium">Settings</span>
                    </button>
                    <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/5 w-full transition-all">
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto relative">
                <header className="sticky top-0 z-20 glass border-b border-neutral-900 px-8 py-4 flex items-center justify-between">
                    <div className="relative w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                        <input
                            type="text"
                            placeholder="Search your brain..."
                            className="w-full bg-neutral-900/50 border border-neutral-800 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all"
                        />
                    </div>


                    <button
                        onClick={() => setIsCaptureOpen(true)}
                        className="bg-white text-black px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-neutral-200 transition-colors shadow-lg"
                    >
                        <Plus className="w-4 h-4" />
                        Quick Capture
                    </button>
                </header>

                <div className="p-8">
                    {children}
                </div>
            </main>

            <CaptureModal isOpen={isCaptureOpen} onClose={() => setIsCaptureOpen(false)} />
        </div>
    );
}
