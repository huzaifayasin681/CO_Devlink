'use client';

import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaPaperPlane, FaCalendar } from 'react-icons/fa';
import { MdSubject } from 'react-icons/md';
import { InlineWidget } from 'react-calendly';

export default function ContactPage() {
  const [status, setStatus] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('Message sent successfully!');
    setTimeout(() => setStatus(''), 3000);
  };

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-6 py-20">
      <motion.h1 
        className="text-6xl font-bold text-white text-center mb-4 glow-text"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Let&apos;s Build Together
      </motion.h1>
      <motion.p
        className="text-center text-white/80 mb-16 text-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Have a project in mind? Let&apos;s discuss how we can bring it to life.
      </motion.p>

      <motion.div 
        className="glass-card p-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block mb-2 text-sm font-medium text-white flex items-center gap-2">
              <FaUser className="text-emerald-400" />
              Name
            </label>
            <input
              type="text"
              id="name"
              required
              className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-500/30 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 focus:outline-none transition-all text-white placeholder-white/50"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-medium text-white flex items-center gap-2">
              <FaEnvelope className="text-emerald-400" />
              Email
            </label>
            <input
              type="email"
              id="email"
              required
              className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-500/30 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 focus:outline-none transition-all text-white placeholder-white/50"
              placeholder="your.email@example.com"
            />
          </div>

          <div>
            <label htmlFor="subject" className="block mb-2 text-sm font-medium text-white flex items-center gap-2">
              <MdSubject className="text-emerald-400" />
              Subject
            </label>
            <input
              type="text"
              id="subject"
              required
              className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-500/30 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 focus:outline-none transition-all text-white placeholder-white/50"
              placeholder="Project inquiry"
            />
          </div>

          <div>
            <label htmlFor="message" className="block mb-2 text-sm font-medium text-white flex items-center gap-2">
              <FaPaperPlane className="text-emerald-400" />
              Message
            </label>
            <textarea
              id="message"
              rows={6}
              required
              className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-500/30 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 focus:outline-none resize-none transition-all text-white placeholder-white/50"
              placeholder="Tell me about your project..."
            />
          </div>

          <motion.button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-500 via-blue-500 to-cyan-500 hover:from-emerald-400 hover:via-blue-400 hover:to-cyan-400 text-white font-semibold px-8 py-4 rounded-lg transition-all glow-box flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaPaperPlane />
            Send Message
          </motion.button>

          {status && (
            <motion.p 
              className="text-center text-emerald-400 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {status}
            </motion.p>
          )}
        </form>
      </motion.div>

      {/* Calendly Booking */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-16"
      >
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-white mb-4 glow-text">
            Or Schedule a <span className="gradient-accent">Meeting</span>
          </h2>
          <p className="text-white/80 text-lg">
            Book a time that works best for you
          </p>
        </div>

        <div className="glass-card p-2 overflow-hidden">
          <div className="bg-white rounded-lg">
            <InlineWidget
              url="https://calendly.com/your-username/30min"
              styles={{
                height: '700px',
                width: '100%',
              }}
              pageSettings={{
                backgroundColor: 'ffffff',
                hideEventTypeDetails: false,
                hideLandingPageDetails: false,
                primaryColor: '10b981',
                textColor: '1e293b',
              }}
            />
          </div>
        </div>
        
        <p className="text-center text-white/60 text-sm mt-4">
          💡 Replace the Calendly URL in the code with your actual Calendly link
        </p>
      </motion.div>
    </main>
  );
}
