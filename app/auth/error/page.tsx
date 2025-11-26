'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaExclamationTriangle } from 'react-icons/fa';

export default function AuthErrorPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-12 max-w-md w-full text-center"
      >
        <FaExclamationTriangle className="text-6xl text-red-400 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-white mb-4">
          Authentication <span className="text-red-400">Failed</span>
        </h1>
        <p className="text-white/70 mb-8">
          You don't have permission to access this area. Admin access is restricted to the site owner only.
        </p>
        <Link
          href="/"
          className="inline-block bg-gradient-to-r from-emerald-500 via-blue-500 to-cyan-500 text-white font-semibold px-8 py-3 rounded-lg transition-all glow-box"
        >
          Go Home
        </Link>
      </motion.div>
    </main>
  );
}
