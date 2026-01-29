"use client";

import { motion } from "framer-motion";
import { FileText, Link as LinkIcon, Lightbulb, TrendingUp, MoreHorizontal, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";

export default function DashboardPage() {
    const [items, setItems] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/items')
            .then(res => res.json())
            .then(data => {
                setItems(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch(err => {
                console.error("Fetch error:", err);
                setLoading(false);
            });
    }, []);

    const stats = [
        { label: "Total Items", value: items.length.toString(), icon: <FileText className="w-4 h-4" />, change: "+0" },
        { label: "AI Insights", value: items.filter(i => i.summary).length.toString(), icon: <Lightbulb className="w-4 h-4" />, change: "+0" },
        { label: "Recent", value: items.filter(i => new Date(i.createdAt) > new Date(Date.now() - 86400000)).length.toString(), icon: <TrendingUp className="w-4 h-4" />, change: "+0" },
        { label: "Tags", value: "7", icon: <TrendingUp className="w-4 h-4" />, change: "+0" },
    ];

    return (
        <div className="space-y-10">
            {/* Welcome Header */}
            <div>
                <h1 className="text-4xl font-display font-bold mb-2">Morning, Alex.</h1>
                <p className="text-neutral-500">Your second brain has formed {items.length} connections since you started.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-6 rounded-2xl border border-neutral-900 bg-neutral-950/50"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-2 rounded-lg bg-neutral-900 text-neutral-400">
                                {stat.icon}
                            </div>
                            <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">
                                {stat.change}
                            </span>
                        </div>
                        <div className="text-2xl font-bold mb-1">{stat.value}</div>
                        <div className="text-sm text-neutral-500">{stat.label}</div>
                    </motion.div>
                ))}
            </div>

            {/* Feed Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold font-display">Recent Activity</h2>
                        <button className="text-sm text-primary-400 hover:text-primary-300 transition-colors">View all</button>
                    </div>

                    <div className="space-y-4">
                        {loading ? (
                            [1, 2, 3].map(i => <div key={i} className="h-24 bg-neutral-900 animate-pulse rounded-2xl" />)
                        ) : items.length > 0 ? (
                            items.slice(0, 5).map((item) => (
                                <ActivityCard
                                    key={item.id}
                                    type={item.type}
                                    title={item.title}
                                    summary={item.summary || item.content.substring(0, 100) + "..."}
                                    timestamp={formatDistanceToNow(new Date(item.createdAt)) + " ago"}
                                    tags={item.metadata?.tags || []}
                                />
                            ))
                        ) : (
                            <div className="p-12 text-center border border-dashed border-neutral-800 rounded-2xl text-neutral-500">
                                No knowledge captured yet. Use the "Quick Capture" button to start.
                            </div>
                        )}
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="p-6 rounded-2xl bg-primary-500/10 border border-primary-500/20 relative overflow-hidden group">
                        <div className="relative z-10">
                            <h3 className="text-lg font-bold mb-2">Second Brain Insight</h3>
                            <p className="text-sm text-primary-200/70 mb-4 leading-relaxed">
                                "Based on your recent notes, you are focusing heavily on knowledge architecture. Consider connecting your insights on 'Clean Architecture' with your new 'AI Agents' research."
                            </p>
                            <button className="flex items-center gap-2 text-sm font-bold text-white">
                                Learn why <ArrowUpRight className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary-500/20 blur-2xl group-hover:bg-primary-500/30 transition-colors rounded-full" />
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-bold font-display px-2">Trending Tags</h3>
                        <div className="flex flex-wrap gap-2">
                            {["Health", "AI", "Startup", "Rust", "Design", "Machine Learning", "Philosophy"].map(tag => (
                                <span key={tag} className="px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-medium text-neutral-400 hover:text-white hover:border-neutral-600 cursor-pointer transition-all">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ActivityCard({ type, title, summary, timestamp, tags }: { type: 'note' | 'link' | 'insight', title: string, summary: string, timestamp: string, tags: string[] }) {
    const icons = {
        note: <FileText className="w-4 h-4" />,
        link: <LinkIcon className="w-4 h-4" />,
        insight: <Lightbulb className="w-4 h-4" />,
    };

    const colors = {
        note: "text-blue-400 bg-blue-500/10",
        link: "text-purple-400 bg-purple-500/10",
        insight: "text-amber-400 bg-amber-500/10",
    };

    return (
        <motion.div
            whileHover={{ y: -2 }}
            className="p-6 rounded-2xl border border-neutral-900 bg-neutral-950/30 hover:bg-neutral-900/30 transition-all cursor-pointer group"
        >
            <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-3">
                        <div className={`p-1.5 rounded-md ${colors[type]}`}>
                            {icons[type]}
                        </div>
                        <span className="text-xs text-neutral-500 font-medium uppercase tracking-wider">{type}</span>
                        <span className="text-xs text-neutral-600">•</span>
                        <span className="text-xs text-neutral-500 font-medium">{timestamp}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary-400 transition-colors line-clamp-1">{title}</h3>
                    <p className="text-sm text-neutral-500 line-clamp-2 leading-relaxed mb-4">{summary}</p>
                    <div className="flex items-center gap-2">
                        {tags.map(tag => (
                            <span key={tag} className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-neutral-900 text-neutral-500">#{tag}</span>
                        ))}
                    </div>
                </div>
                <button className="text-neutral-700 hover:text-white transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                </button>
            </div>
        </motion.div>
    );
}
