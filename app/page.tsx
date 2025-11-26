'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaDatabase, FaMobile, FaCode, FaTools, FaCloud } from 'react-icons/fa';
import { SiNextdotjs, SiFlutter, SiMongodb, SiExpress } from 'react-icons/si';
import { useState, useEffect } from 'react';
import Testimonials from '@/components/Testimonials';

const skills = [
  'Expert MERN Stack Developer',
  'Flutter & React Native Specialist',
  'Full-Cycle Web & App Solutions'
];

export default function Home() {
  const [skillIndex, setSkillIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSkillIndex((prev) => (prev + 1) % skills.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-32 text-center">
        <motion.h1 
          className="text-7xl font-bold mb-6 text-white glow-text"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Devlink: Engineering Your <span className="gradient-accent">Digital Reality</span>
        </motion.h1>
        
        <motion.div
          key={skillIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="text-2xl text-white/90 mb-12 h-8"
        >
          {skills[skillIndex]}
        </motion.div>

        <motion.div 
          className="flex gap-4 justify-center flex-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Link
            href="/portfolio"
            className="bg-gradient-to-r from-emerald-500 via-blue-500 to-cyan-500 text-white hover:from-emerald-400 hover:via-blue-400 hover:to-cyan-400 font-bold px-8 py-4 rounded-xl transition-all glow-box"
          >
            View My Work
          </Link>
          <Link
            href="/quote"
            className="glass-card px-8 py-4 font-semibold text-white hover:bg-white/10 transition-all"
          >
            Get a Quote
          </Link>
          <Link
            href="/contact"
            className="glass-card px-8 py-4 font-semibold text-white hover:bg-white/10 transition-all"
          >
            Get In Touch
          </Link>
        </motion.div>
      </section>

      {/* Bento Grid Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[200px]">
          {/* Box 1 - Web Development (Large) */}
          <motion.div 
            className="glass-card p-8 md:col-span-2 md:row-span-2 flex flex-col justify-between"
            whileHover={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div>
              <div className="flex gap-4 text-4xl text-emerald-400 mb-4">
                <FaReact />
                <SiNextdotjs />
              </div>
              <div className="hidden">
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">Web Development</h3>
              <p className="text-white/80">Building modern, scalable web applications with React, Next.js, and cutting-edge technologies.</p>
            </div>
          </motion.div>

          {/* Box 2 - Mobile Development (Small) */}
          <motion.div 
            className="glass-card p-6 flex flex-col justify-between"
            whileHover={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex gap-3 text-3xl text-emerald-400 mb-3">
              <SiFlutter />
              <FaMobile />
            </div>
            <div className="hidden">
            </div>
            <h3 className="text-xl font-bold text-white">Mobile Apps</h3>
          </motion.div>

          {/* Box 3 - About Me (Medium) */}
          <motion.div 
            className="glass-card p-6 md:row-span-2"
            whileHover={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">About Me</h3>
            <p className="text-white/80 text-sm leading-relaxed">
              Full-stack developer passionate about creating exceptional digital experiences. Specialized in MERN stack, Flutter, and React Native.
            </p>
          </motion.div>

          {/* Box 4 - Core Technologies (Medium) */}
          <motion.div 
            className="glass-card p-6 md:col-span-2"
            whileHover={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">Core Technologies</h3>
            <div className="flex gap-6 text-4xl text-emerald-400">
              <SiMongodb />
              <SiExpress />
              <FaReact />
              <FaNodeJs />
            </div>
            <div className="hidden">
            </div>
          </motion.div>

          {/* Box 5 - GitHub Stats (Small) */}
          <motion.div 
            className="glass-card p-6 flex flex-col justify-center items-center"
            whileHover={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="text-4xl font-bold gradient-accent">500+</div>
            <p className="text-white/80 text-sm">Commits This Year</p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-5xl font-bold text-white text-center mb-16 glow-text">Why Choose <span className="gradient-accent">Devlink</span>?</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <motion.div 
            className="stat-card p-8 text-center group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-6xl font-bold gradient-accent mb-3">50+</div>
            <p className="text-white/90 font-medium text-lg">Projects Completed</p>
            <div className="mt-3 text-white/60 text-sm">Successfully delivered</div>
          </motion.div>
          <motion.div 
            className="stat-card p-8 text-center group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-6xl font-bold gradient-accent mb-3">5+</div>
            <p className="text-white/90 font-medium text-lg">Years Experience</p>
            <div className="mt-3 text-white/60 text-sm">In the industry</div>
          </motion.div>
          <motion.div 
            className="stat-card p-8 text-center group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-6xl font-bold gradient-accent mb-3">100%</div>
            <p className="text-white/90 font-medium text-lg">Client Satisfaction</p>
            <div className="mt-3 text-white/60 text-sm">Happy clients</div>
          </motion.div>
          <motion.div 
            className="stat-card p-8 text-center group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-6xl font-bold gradient-accent mb-3">24/7</div>
            <p className="text-white/90 font-medium text-lg">Support Available</p>
            <div className="mt-3 text-white/60 text-sm">Always here for you</div>
          </motion.div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-5xl font-bold text-white text-center mb-16 glow-text">Technical <span className="gradient-accent">Expertise</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            className="expertise-card p-10 group"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <FaReact className="text-4xl mb-4 text-emerald-400" />
            <h3 className="text-3xl font-bold text-white mb-6 gradient-text">Frontend Development</h3>
            <ul className="space-y-3 text-white/90">
              <li className="flex items-center gap-3"><span className="text-emerald-400">▹</span> React.js & Next.js</li>
              <li className="flex items-center gap-3"><span className="text-emerald-400">▹</span> TypeScript & JavaScript</li>
              <li className="flex items-center gap-3"><span className="text-emerald-400">▹</span> Tailwind CSS & Styled Components</li>
              <li className="flex items-center gap-3"><span className="text-emerald-400">▹</span> Responsive & Accessible Design</li>
            </ul>
          </motion.div>
          <motion.div 
            className="expertise-card p-10 group"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <FaTools className="text-4xl mb-4 text-emerald-400" />
            <h3 className="text-3xl font-bold text-white mb-6 gradient-text">Backend Development</h3>
            <ul className="space-y-3 text-white/90">
              <li className="flex items-center gap-3"><span className="text-emerald-400">▹</span> Node.js & Express.js</li>
              <li className="flex items-center gap-3"><span className="text-emerald-400">▹</span> MongoDB & PostgreSQL</li>
              <li className="flex items-center gap-3"><span className="text-emerald-400">▹</span> RESTful APIs & GraphQL</li>
              <li className="flex items-center gap-3"><span className="text-emerald-400">▹</span> Authentication & Security</li>
            </ul>
          </motion.div>
          <motion.div 
            className="expertise-card p-10 group"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <FaMobile className="text-4xl mb-4 text-emerald-400" />
            <h3 className="text-3xl font-bold text-white mb-6 gradient-text">Mobile Development</h3>
            <ul className="space-y-3 text-white/90">
              <li className="flex items-center gap-3"><span className="text-emerald-400">▹</span> Flutter for iOS & Android</li>
              <li className="flex items-center gap-3"><span className="text-emerald-400">▹</span> React Native</li>
              <li className="flex items-center gap-3"><span className="text-emerald-400">▹</span> Cross-platform Solutions</li>
              <li className="flex items-center gap-3"><span className="text-emerald-400">▹</span> App Store Deployment</li>
            </ul>
          </motion.div>
          <motion.div 
            className="expertise-card p-10 group"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <FaCloud className="text-4xl mb-4 text-emerald-400" />
            <h3 className="text-3xl font-bold text-white mb-6 gradient-text">DevOps & Cloud</h3>
            <ul className="space-y-3 text-white/90">
              <li className="flex items-center gap-3"><span className="text-emerald-400">▹</span> AWS & Vercel Deployment</li>
              <li className="flex items-center gap-3"><span className="text-emerald-400">▹</span> Docker & CI/CD</li>
              <li className="flex items-center gap-3"><span className="text-emerald-400">▹</span> Performance Optimization</li>
              <li className="flex items-center gap-3"><span className="text-emerald-400">▹</span> Monitoring & Analytics</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <motion.div
          className="glass-card p-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-5xl font-bold text-white mb-6 glow-text">Ready to Start Your <span className="gradient-accent">Project</span>?</h2>
          <p className="text-white/90 mb-10 text-xl">Let's collaborate and bring your ideas to life with cutting-edge technology.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/quote"
              className="inline-block bg-gradient-to-r from-emerald-500 via-blue-500 to-cyan-500 text-white hover:from-emerald-400 hover:via-blue-400 hover:to-cyan-400 font-bold px-12 py-5 rounded-xl transition-all glow-box text-lg"
            >
              Get Free Quote
            </Link>
            <Link
              href="/contact"
              className="inline-block glass-card text-white font-bold px-12 py-5 rounded-xl text-lg hover:bg-white/10 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
