import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import PortfolioClient from './PortfolioClient';

async function getPortfolioProjects() {
  try {
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/portfolio/public`, {
      cache: 'no-store'
    });
    
    if (!res.ok) return [];
    
    const projects = await res.json();
    return projects;
  } catch (error) {
    console.error('Failed to fetch portfolio projects:', error);
    return [];
  }
}

export default async function PortfolioPage() {
  const projects = await getPortfolioProjects();

  return (
    <main className="min-h-screen max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <h1 className="text-6xl font-bold text-white mb-4 glow-text">
          My Digital <span className="gradient-accent">Portfolio</span>
        </h1>
        <p className="text-white/90 mb-4">
          Curated projects showcasing my development expertise
        </p>
        <div className="flex items-center justify-center gap-4 text-white/70 text-sm">
          <span className="flex items-center gap-2">
            <FaGithub className="text-emerald-400" />
            {projects.length} Projects
          </span>
          <span>•</span>
          <a
            href={`https://github.com/${process.env.GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            View on GitHub <FaExternalLinkAlt className="text-xs" />
          </a>
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="text-center text-white/90 text-xl glass-card p-12">
          New projects are being polished. Check back soon!
        </div>
      ) : (
        <PortfolioClient projects={projects} />
      )}
    </main>
  );
}
