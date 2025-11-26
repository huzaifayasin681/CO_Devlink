'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowRight, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

interface CaseStudy {
  id: string;
  title: string;
  slug: string;
  client: string;
  category: string;
  description: string;
  techStack: string[];
  images: string[];
  featured: boolean;
  projectUrl?: string;
  duration: string;
}

export default function CaseStudiesPage() {
  const [studies, setStudies] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/case-studies')
      .then(res => res.json())
      .then(data => {
        setStudies(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading case studies...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen max-w-7xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 glow-text">
          Case <span className="gradient-accent">Studies</span>
        </h1>
        <p className="text-white/70 text-lg max-w-2xl mx-auto">
          Explore our successful projects and see how we've helped clients achieve their goals
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {studies.map((study, index) => (
          <motion.div
            key={study.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-8 hover:scale-[1.02] transition-transform"
          >
            {study.featured && (
              <span className="inline-block px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm border border-emerald-500/30 mb-4">
                Featured
              </span>
            )}

            <h2 className="text-3xl font-bold text-white mb-2">{study.title}</h2>
            <p className="text-emerald-400 mb-4">{study.client} • {study.category}</p>
            
            <p className="text-white/80 mb-6">{study.description}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {study.techStack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded text-sm border border-blue-500/30"
                >
                  {tech}
                </span>
              ))}
              {study.techStack.length > 4 && (
                <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded text-sm border border-blue-500/30">
                  +{study.techStack.length - 4} more
                </span>
              )}
            </div>

            <div className="flex items-center gap-4">
              <Link
                href={`/case-studies/${study.slug}`}
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors font-semibold"
              >
                View Case Study <FaArrowRight />
              </Link>
              {study.projectUrl && (
                <a
                  href={study.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors"
                >
                  <FaExternalLinkAlt />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {studies.length === 0 && (
        <div className="text-center py-20">
          <p className="text-white/70 text-xl">No case studies available yet</p>
        </div>
      )}
    </main>
  );
}
