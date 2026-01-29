"use client";

import { motion } from "framer-motion";
import { ArrowRight, Brain, Zap, Shield, Search } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-20 text-center">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto"
      >
        <motion.div variants={itemVariants} className="inline-flex items-center px-3 py-1 mb-8 text-sm font-medium rounded-full glass border-primary-500/20 text-primary-400">
          <Brain className="w-4 h-4 mr-2" />
          <span>Privacy-preserving intelligence</span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-8xl font-display font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-neutral-500 bg-clip-text text-transparent"
        >
          NeuroVault
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          A Living Second Brain for Trustworthy Knowledge.
          Transform raw information into evolving intelligence.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-xl hover:bg-neutral-200 transition-colors flex items-center justify-center group">
            Open your brain
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="w-full sm:w-auto px-8 py-4 border border-neutral-800 text-neutral-300 font-semibold rounded-xl hover:bg-neutral-900 transition-colors">
            Learn more
          </button>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32"
        >
          <FeatureCard
            icon={<Zap className="w-6 h-6" />}
            title="Instant Capture"
            description="Elegant capture flow for notes, links, and personal insights."
          />
          <FeatureCard
            icon={<Search className="w-6 h-6" />}
            title="Semantic Search"
            description="Deep understanding beyond keywords. Search by meaning and context."
          />
          <FeatureCard
            icon={<Shield className="w-6 h-6" />}
            title="Traceable AI"
            description="No hallucinations. Answers are always backed by your own knowledge."
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-8 rounded-2xl border border-neutral-900 bg-neutral-950/50 text-left hover:border-neutral-700 transition-colors group">
      <div className="w-12 h-12 rounded-lg bg-primary-500/10 text-primary-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
      <p className="text-neutral-500 leading-relaxed">{description}</p>
    </div>
  );
}
