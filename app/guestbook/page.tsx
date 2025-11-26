'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUser, FaPaperPlane, FaClock, FaGoogle } from 'react-icons/fa';
import { useSession, signIn, signOut } from 'next-auth/react';
import { useLoadingAction } from '@/hooks/useLoadingAction';

interface GuestbookEntry {
  id: string;
  name: string;
  message: string;
  timestamp: number;
}

export default function GuestbookPage() {
  const { data: session, status: sessionStatus } = useSession();
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const { withLoading } = useLoadingAction();

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      const res = await fetch('/api/guestbook');
      const data = await res.json();
      setEntries(data);
    } catch (error) {
      console.error('Failed to fetch entries:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.user) return;
    
    setLoading(true);
    setStatus('');

    await withLoading(async () => {
      try {
        const res = await fetch('/api/guestbook', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            name: session.user.name || 'Anonymous',
            message 
          }),
        });

        if (res.ok) {
          setStatus('Message added successfully!');
          setMessage('');
          fetchEntries();
        } else {
          setStatus('Failed to add message');
        }
      } catch (error) {
        setStatus('Error occurred');
      } finally {
        setLoading(false);
        setTimeout(() => setStatus(''), 3000);
      }
    });
  };

  return (
    <main className="min-h-screen max-w-5xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-6xl font-bold text-white mb-4 glow-text">
          Guest<span className="gradient-accent">book</span>
        </h1>
        <p className="text-white/80 text-lg">
          Leave your mark! Share your thoughts and feedback
        </p>
      </motion.div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 mb-12"
      >
        {!session ? (
          <div className="text-center py-8">
            <FaGoogle className="text-6xl text-emerald-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">Sign in to leave a message</h3>
            <p className="text-white/70 mb-6">Use your Google account to sign the guestbook</p>
            <button
              onClick={() => signIn('google', { callbackUrl: '/guestbook' })}
              className="bg-gradient-to-r from-emerald-500 via-blue-500 to-cyan-500 hover:from-emerald-400 hover:via-blue-400 hover:to-cyan-400 text-white font-semibold px-8 py-4 rounded-lg transition-all glow-box inline-flex items-center gap-2"
            >
              <FaGoogle />
              Sign in with Google
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                {session.user.image && (
                  <img src={session.user.image} alt="Profile" className="w-10 h-10 rounded-full" />
                )}
                <div>
                  <p className="text-white font-semibold">Signed in as {session.user.name}</p>
                  <p className="text-white/60 text-sm">{session.user.email}</p>
                </div>
              </div>
              <button
                onClick={() => signOut()}
                className="text-red-400 hover:text-red-300 text-sm transition-colors"
              >
                Sign Out
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label htmlFor="message" className="block mb-2 text-sm font-medium text-white flex items-center gap-2">
                  <FaPaperPlane className="text-emerald-400" />
                  Your Message
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  maxLength={500}
                  rows={4}
                  className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-500/30 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 focus:outline-none resize-none transition-all text-white placeholder-white/50"
                  placeholder="Share your thoughts..."
                />
                <p className="text-white/50 text-sm mt-1">{message.length}/500</p>
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-emerald-500 via-blue-500 to-cyan-500 hover:from-emerald-400 hover:via-blue-400 hover:to-cyan-400 text-white font-semibold px-8 py-4 rounded-lg transition-all glow-box flex items-center justify-center gap-2 disabled:opacity-50"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaPaperPlane />
                {loading ? 'Sending...' : 'Sign Guestbook'}
              </motion.button>

              {status && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-emerald-400 font-medium"
                >
                  {status}
                </motion.p>
              )}
            </form>
          </>
        )}
      </motion.div>

      {/* Entries */}
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-white mb-6">
          Recent Messages ({entries.length})
        </h2>

        <AnimatePresence>
          {entries.map((entry, i) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card p-6"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center text-white font-bold">
                    {entry.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{entry.name}</p>
                    <div className="flex items-center gap-1 text-white/60 text-sm">
                      <FaClock className="text-xs" />
                      <time>
                        {new Date(entry.timestamp).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </time>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-white/80 leading-relaxed">{entry.message}</p>
            </motion.div>
          ))}
        </AnimatePresence>

        {entries.length === 0 && (
          <div className="text-center text-white/60 py-12">
            No messages yet. Be the first to sign the guestbook!
          </div>
        )}
      </div>
    </main>
  );
}
