'use client';

import { signIn } from 'next-auth/react';
import { motion } from 'framer-motion';
import { FaGithub, FaGoogle } from 'react-icons/fa';
import { useSearchParams } from 'next/navigation';

export default function SignInPage() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';
  const isAdmin = searchParams.get('admin') === 'true';

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-12 max-w-md w-full"
      >
        <h1 className="text-4xl font-bold text-white mb-2 text-center glow-text">
          {isAdmin ? 'Admin' : 'Sign'} <span className="gradient-accent">In</span>
        </h1>
        <p className="text-white/70 text-center mb-8">
          {isAdmin ? 'Admin access only' : 'Choose your sign in method'}
        </p>

        <div className="space-y-4">
          {isAdmin ? (
            <motion.button
              onClick={() => signIn('github', { callbackUrl })}
              className="w-full bg-slate-800/80 hover:bg-slate-700/80 border border-emerald-500/30 text-white font-semibold px-6 py-4 rounded-lg transition-all flex items-center justify-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaGithub className="text-2xl" />
              Sign in with GitHub (Admin)
            </motion.button>
          ) : (
            <motion.button
              onClick={() => signIn('google', { callbackUrl })}
              className="w-full bg-slate-800/80 hover:bg-slate-700/80 border border-emerald-500/30 text-white font-semibold px-6 py-4 rounded-lg transition-all flex items-center justify-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaGoogle className="text-2xl" />
              Sign in with Google
            </motion.button>
          )}
        </div>

        <p className="text-white/50 text-sm text-center mt-6">
          {isAdmin
            ? 'Only the site owner can access admin panel'
            : 'Sign in to leave messages in the guestbook'}
        </p>
      </motion.div>
    </main>
  );
}
