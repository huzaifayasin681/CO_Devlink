'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { FaCode, FaStar, FaMagic, FaCodeBranch, FaClock } from 'react-icons/fa';
import { useLoadingAction } from '@/hooks/useLoadingAction';

interface Repo {
  id: number;
  name: string;
  description: string | null;
  url: string;
  homepage?: string | null;
  stars: number;
  forks?: number;
  language: string | null;
  topics: string[];
  updated?: string;
}

interface Analysis {
  description: string;
  features: string[];
  highlights: string;
}

export default function PortfolioClient({ projects }: { projects: Repo[] }) {
  const [analyses, setAnalyses] = useState<Record<number, Analysis>>({});
  const [loading, setLoading] = useState<Record<number, boolean>>({});
  const { withLoading } = useLoadingAction();

  const analyzeProject = async (project: Repo) => {
    setLoading(prev => ({ ...prev, [project.id]: true }));
    
    await withLoading(async () => {
      try {
        const res = await fetch('/api/analyze-project', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(project)
        });
        
        const data = await res.json();
        
        if (!res.ok) {
          alert(`Analysis failed: ${data.error || 'Unknown error'}`);
          return;
        }
        
        setAnalyses(prev => ({ ...prev, [project.id]: data }));
      } catch (error) {
        alert('Analysis failed: Network error');
      } finally {
        setLoading(prev => ({ ...prev, [project.id]: false }));
      }
    });
  };

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project, i) => {
        const analysis = analyses[project.id];
        const isLoading = loading[project.id];
        
        return (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="glass-card p-6 relative group"
          >
            <Link href={project.url} target="_blank" className="absolute top-6 right-6 text-white/70 group-hover:text-emerald-400 transition-colors">
              <FiArrowUpRight size={24} />
            </Link>
            
            <h3 className="text-2xl font-bold text-white mb-3 pr-8">
              {project.name}
            </h3>
            
            <p className="text-white/80 mb-4 min-h-[60px] text-sm">
              {analysis?.description || project.description || 'No description available'}
            </p>
            
            {analysis && (
              <div className="mb-4 space-y-2">
                <p className="text-emerald-400 text-xs font-semibold">AI Analysis:</p>
                <ul className="text-white/70 text-xs space-y-1">
                  {analysis.features?.map((feature, idx) => (
                    <li key={idx}>• {feature}</li>
                  ))}
                </ul>
              </div>
            )}
            
            <div className="flex items-center gap-4 text-white/70 text-sm mb-4">
              {project.language && (
                <span className="flex items-center gap-2">
                  <FaCode className="text-emerald-400" />
                  {project.language}
                </span>
              )}
              <span className="flex items-center gap-1">
                <FaStar className="text-yellow-400" />
                {project.stars}
              </span>
              {project.forks !== undefined && (
                <span className="flex items-center gap-1">
                  <FaCodeBranch className="text-blue-400" />
                  {project.forks}
                </span>
              )}
            </div>

            {project.updated && (
              <div className="flex items-center gap-2 text-white/50 text-xs mb-4">
                <FaClock />
                Updated {new Date(project.updated).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </div>
            )}
            
            <div className="flex flex-wrap gap-2 mb-4">
              {project.topics.slice(0, 4).map((topic) => (
                <span key={topic} className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs border border-emerald-500/30">
                  {topic}
                </span>
              ))}
            </div>

            {project.homepage && (
              <a
                href={project.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="block mb-4 text-emerald-400 hover:text-emerald-300 text-sm flex items-center gap-2 transition-colors"
              >
                <FiArrowUpRight /> Live Demo
              </a>
            )}
            
            {!analysis && (
              <button
                onClick={() => analyzeProject(project)}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg transition-colors disabled:opacity-50"
              >
                <FaMagic />
                {isLoading ? 'Analyzing...' : 'AI Analyze'}
              </button>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
