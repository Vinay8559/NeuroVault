"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Save, Type, Link as LinkIcon, Lightbulb, Loader2 } from "lucide-react";
import { useState } from "react";

export default function CaptureModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [loading, setLoading] = useState(false);
    const [type, setType] = useState<'note' | 'link' | 'insight'>('note');
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [sourceUrl, setSourceUrl] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('/api/items', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, content, type, sourceUrl }),
            });

            if (response.ok) {
                onClose();
                // Reset form
                setTitle('');
                setContent('');
                setSourceUrl('');
            } else {
                console.error("Failed to save");
            }
        } catch (error) {
            console.error("Error saving knowledge:", error);
        } finally {
            // Keep loading state briefly for UX transition, then set to false
            setTimeout(() => setLoading(false), 500);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-[#0a0a0a] border border-neutral-800 rounded-2xl shadow-2xl z-[101] overflow-hidden"
                    >
                        <div className="flex items-center justify-between p-6 border-b border-neutral-900">
                            <h2 className="text-xl font-bold font-display">Capture Knowledge</h2>
                            <button onClick={onClose} className="text-neutral-500 hover:text-white transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-6">
                            <div className="flex gap-4">
                                {[
                                    { id: 'note', icon: <Type className="w-4 h-4" />, label: 'Deep Note' },
                                    { id: 'link', icon: <LinkIcon className="w-4 h-4" />, label: 'Web Link' },
                                    { id: 'insight', icon: <Lightbulb className="w-4 h-4" />, label: 'Insight' },
                                ].map((item) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => setType(item.id as any)}
                                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border transition-all ${type === item.id
                                            ? "bg-primary-500/10 border-primary-500 text-primary-400"
                                            : "bg-neutral-900 border-neutral-800 text-neutral-500 hover:bg-neutral-800"
                                            }`}
                                    >
                                        {item.icon}
                                        <span className="text-sm font-bold">{item.label}</span>
                                    </button>
                                ))}
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-2 block">Title</label>
                                    <input
                                        required
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        placeholder="Enter a descriptive title..."
                                        className="w-full bg-neutral-900 border border-neutral-800 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all"
                                    />
                                </div>

                                {type === 'link' && (
                                    <div>
                                        <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-2 block">Source URL</label>
                                        <input
                                            required
                                            value={sourceUrl}
                                            onChange={(e) => setSourceUrl(e.target.value)}
                                            placeholder="https://..."
                                            className="w-full bg-neutral-900 border border-neutral-800 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all font-mono text-sm"
                                        />
                                    </div>
                                )}

                                <div>
                                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-2 block">Content</label>
                                    <textarea
                                        required
                                        value={content}
                                        onChange={(e) => setContent(e.target.value)}
                                        placeholder="Write your thoughts here..."
                                        rows={6}
                                        className="w-full bg-neutral-900 border border-neutral-800 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all resize-none"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-6">
                                <p className="text-xs text-neutral-500 max-w-[240px]">
                                    Saving will trigger the AI pipeline for summarization and semantic tagging.
                                </p>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-white text-black px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-neutral-200 disabled:opacity-50 transition-all"
                                >
                                    {loading ? (
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                    ) : (
                                        <Save className="w-4 h-4" />
                                    )}
                                    Save to Vault
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
