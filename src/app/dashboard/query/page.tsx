"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Search, Brain, Loader2, Send, Quote, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function QueryPage() {
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<{ answer: string; sources: any[] } | null>(null);

    const handleQuery = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        try {
            const response = await fetch(`/api/public/brain/query?q=${encodeURIComponent(query)}`);
            const data = await response.json();
            setResult(data);
        } catch (error) {
            console.error("Query error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4">
                <div className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20">
                    <Brain className="w-4 h-4 mr-2" />
                    <span>Conversational Intelligence</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-bold">Ask your Second Brain</h1>
                <p className="text-neutral-500 max-w-xl mx-auto">
                    NeuroVault analyzes your stored knowledge to provide traceable, hallucination-free answers.
                </p>
            </div>

            <div className="relative">
                <form onSubmit={handleQuery} className="relative group">
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="What patterns have I captured about diabetes-friendly foods?"
                        className="w-full bg-neutral-900/50 border border-neutral-800 rounded-2xl py-6 pl-6 pr-16 text-xl focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all shadow-2xl"
                    />
                    <button
                        type="submit"
                        disabled={loading || !query.trim()}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white text-black rounded-xl hover:bg-neutral-200 disabled:opacity-50 transition-all"
                    >
                        {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
                    </button>
                </form>
            </div>

            <AnimatePresence mode="wait">
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-8"
                    >
                        <div className="p-8 rounded-3xl bg-neutral-900/30 border border-neutral-800 space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="p-2 rounded-lg bg-primary-500/10 text-primary-400">
                                    <Brain className="w-6 h-6" />
                                </div>
                                <div className="flex-1 space-y-4">
                                    <p className="text-xl leading-relaxed text-neutral-200">
                                        {result.answer}
                                    </p>
                                </div>
                            </div>

                            {result.sources.length > 0 && (
                                <div className="pt-6 border-t border-neutral-800/50">
                                    <h3 className="text-sm font-bold text-neutral-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <Quote className="w-4 h-4" />
                                        Source Traceability
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {result.sources.map((source: any) => (
                                            <div
                                                key={source.id}
                                                className="p-4 rounded-xl bg-neutral-950 border border-neutral-900 hover:border-neutral-700 transition-colors cursor-pointer group"
                                            >
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-[10px] font-bold uppercase tracking-tighter text-neutral-600 bg-neutral-900 px-2 py-0.5 rounded">
                                                        {source.type}
                                                    </span>
                                                    <span className="text-[10px] font-bold text-emerald-400">
                                                        {Math.round(source.confidence * 100)}% Confidence
                                                    </span>
                                                </div>
                                                <h4 className="font-bold text-sm text-neutral-300 group-hover:text-white transition-colors line-clamp-1">
                                                    {source.title}
                                                </h4>
                                                <div className="flex items-center gap-1 mt-2 text-xs text-primary-500 font-medium">
                                                    View details <ChevronRight className="w-3 h-3" />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
