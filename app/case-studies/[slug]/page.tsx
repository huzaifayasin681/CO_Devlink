'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaGithub, FaExternalLinkAlt, FaCheckCircle } from 'react-icons/fa';
import Link from 'next/link';

interface CaseStudy {
  title: string;
  client: string;
  category: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  techStack: string[];
  projectUrl?: string;
  githubUrl?: string;
  duration: string;
  teamSize: number;
}

export default function CaseStudyDetail() {
  const params = useParams();
  const router = useRouter();
  const [study, setStudy] = useState<CaseStudy | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/case-studies')
      .then(res => res.json())
      .then((data: any[]) => {
        const found = data.find((s: any) => s.slug === params.slug);
        setStudy(found || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [params.slug]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </main>
    );
  }

  if (!study) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Case Study Not Found</h1>
          <Link href="/case-studies" className="text-emerald-400 hover:text-emerald-300">
            ← Back to Case Studies
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen max-w-5xl mx-auto px-6 py-20">
      <Link
        href="/case-studies"
        className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 mb-8 transition-colors"
      >
        <FaArrowLeft /> Back to Case Studies
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 glow-text">
          {study.title}
        </h1>
        <p className="text-emerald-400 text-xl mb-8">{study.client} • {study.category}</p>

        <div className="flex flex-wrap gap-4 mb-12">
          {study.projectUrl && (
            <a
              href={study.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg transition-colors"
            >
              <FaExternalLinkAlt /> View Live Project
            </a>
          )}
          {study.githubUrl && (
            <a
              href={study.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 glass-card px-6 py-3 text-white hover:bg-white/10 transition-colors"
            >
              <FaGithub /> View Code
            </a>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="glass-card p-6">
            <h3 className="text-white/60 text-sm mb-2">Duration</h3>
            <p className="text-white text-xl font-semibold">{study.duration}</p>
          </div>
          <div className="glass-card p-6">
            <h3 className="text-white/60 text-sm mb-2">Team Size</h3>
            <p className="text-white text-xl font-semibold">{study.teamSize} members</p>
          </div>
        </div>

        <div className="glass-card p-8 mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">Overview</h2>
          <p className="text-white/80 text-lg leading-relaxed">{study.description}</p>
        </div>

        <div className="glass-card p-8 mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">The Challenge</h2>
          <p className="text-white/80 text-lg leading-relaxed">{study.challenge}</p>
        </div>

        <div className="glass-card p-8 mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">Our Solution</h2>
          <p className="text-white/80 text-lg leading-relaxed">{study.solution}</p>
        </div>

        <div className="glass-card p-8 mb-8">
          <h2 className="text-3xl font-bold text-white mb-6">Results & Impact</h2>
          <div className="space-y-4">
            {study.results.map((result, index) => (
              <div key={index} className="flex items-start gap-3">
                <FaCheckCircle className="text-emerald-400 text-xl mt-1 flex-shrink-0" />
                <p className="text-white/80 text-lg">{result}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-8">
          <h2 className="text-3xl font-bold text-white mb-6">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {study.techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg text-lg border border-blue-500/30"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </main>
  );
}
