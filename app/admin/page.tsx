'use client';

import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSignOutAlt, FaUsers, FaComments, FaBlog, FaChartLine, FaGithub, FaStar, FaCodeBranch, FaExternalLinkAlt, FaPlus, FaEdit, FaSave, FaTimes, FaTrash, FaQuoteLeft, FaFileInvoice } from 'react-icons/fa';
import { useLoadingAction } from '@/hooks/useLoadingAction';
import TestimonialManager from '@/components/TestimonialManager';
import QuoteManager from '@/components/QuoteManager';
import TeamManager from '@/components/TeamManager';

interface PortfolioRepo {
  id: number;
  name: string;
  description: string;
  url: string;
  stars: number;
  forks: number;
  language: string;
  topics: string[];
  updated: string;
  isPrivate: boolean;
  showInPortfolio?: boolean;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  topics: string[];
  updated_at: string;
  private: boolean;
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { withLoading } = useLoadingAction();
  const [guestbookCount, setGuestbookCount] = useState(0);
  const [portfolioData, setPortfolioData] = useState<{
    total: number;
    portfolioCount: number;
    repos: PortfolioRepo[];
  } | null>(null);
  const [loadingPortfolio, setLoadingPortfolio] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [uploadingFor, setUploadingFor] = useState<number | null>(null);
  const [thumbnails, setThumbnails] = useState<Record<number, string>>({});
  const [showFetchModal, setShowFetchModal] = useState(false);
  const [allRepos, setAllRepos] = useState<GitHubRepo[]>([]);
  const [fetchingRepos, setFetchingRepos] = useState(false);
  const [selectedRepos, setSelectedRepos] = useState<Set<number>>(new Set());
  const [editingProject, setEditingProject] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ name: '', description: '' });
  const [testimonialsCount, setTestimonialsCount] = useState(0);
  const [quotesCount, setQuotesCount] = useState(0);
  const [teamCount, setTeamCount] = useState(0);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin?admin=true&callbackUrl=/admin');
    } else if (status === 'authenticated' && !session?.user?.isAdmin) {
      router.push('/auth/error');
    }
  }, [status, session, router]);

  const fetchPortfolio = () => {
    setLoadingPortfolio(true);
    fetch('/api/portfolio')
      .then((res) => res.json())
      .then((data) => {
        setPortfolioData(data);
        setLoadingPortfolio(false);
      })
      .catch((err) => {
        console.error(err);
        setLoadingPortfolio(false);
      });
  };

  const syncGitHub = async () => {
    setSyncing(true);
    await withLoading(async () => {
      try {
        const res = await fetch('/api/portfolio/sync', { method: 'POST' });
        const data = await res.json();
        if (data.success) {
          fetchPortfolio();
          alert(`Synced ${data.synced} projects from GitHub!`);
        }
      } catch (error) {
        alert('Failed to sync projects');
      } finally {
        setSyncing(false);
      }
    });
  };

  const fetchAllRepos = async () => {
    setFetchingRepos(true);
    await withLoading(async () => {
      try {
        const res = await fetch('/api/portfolio/fetch-all');
        const data = await res.json();
        if (data.repos) {
          setAllRepos(data.repos);
          setShowFetchModal(true);
        }
      } catch (error) {
        alert('Failed to fetch repositories');
      } finally {
        setFetchingRepos(false);
      }
    });
  };

  const addSelectedRepos = async () => {
    if (selectedRepos.size === 0) return;
    await withLoading(async () => {
      try {
        const reposToAdd = allRepos.filter(r => selectedRepos.has(r.id));
        const res = await fetch('/api/portfolio/add', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ repos: reposToAdd })
        });
        const data = await res.json();
        if (data.success) {
          alert(`Added ${data.added} project${data.added !== 1 ? 's' : ''}!`);
          setShowFetchModal(false);
          setSelectedRepos(new Set());
          fetchPortfolio();
        } else {
          alert('Failed to add projects: ' + (data.error || 'Unknown error'));
        }
      } catch (error) {
        alert('Failed to add projects');
      }
    });
  };

  const startEdit = (repo: PortfolioRepo) => {
    setEditingProject(repo.id);
    setEditForm({ name: repo.name, description: repo.description || '' });
  };

  const saveEdit = async (repoId: number) => {
    await withLoading(async () => {
      try {
        const res = await fetch('/api/portfolio/update', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: repoId, ...editForm })
        });
        const data = await res.json();
        if (data.success) {
          alert('Project updated!');
          setEditingProject(null);
          fetchPortfolio();
        }
      } catch (error) {
        alert('Failed to update project');
      }
    });
  };

  const deleteProject = async (repoId: number) => {
    if (!confirm('Remove this project from portfolio?')) return;
    await withLoading(async () => {
      try {
        const res = await fetch('/api/portfolio/delete', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: repoId })
        });
        const data = await res.json();
        if (data.success) {
          alert('Project removed!');
          fetchPortfolio();
        }
      } catch (error) {
        alert('Failed to delete project');
      }
    });
  };

  const togglePortfolioVisibility = async (repoId: number, currentState: boolean) => {
    try {
      const res = await fetch('/api/portfolio/toggle', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: repoId, showInPortfolio: !currentState })
      });
      const data = await res.json();
      if (data.success) {
        fetchPortfolio();
      }
    } catch (error) {
      alert('Failed to update visibility');
    }
  };

  const uploadThumbnail = async (projectId: number, file: File) => {
    setUploadingFor(projectId);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('projectId', projectId.toString());

    try {
      const res = await fetch('/api/portfolio/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setThumbnails((prev) => ({ ...prev, [projectId]: data.url }));
        alert('Thumbnail uploaded successfully!');
      }
    } catch (error) {
      alert('Failed to upload thumbnail');
    } finally {
      setUploadingFor(null);
    }
  };

  useEffect(() => {
    if (showFetchModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showFetchModal]);

  useEffect(() => {
    if (session?.user?.isAdmin) {
      fetch('/api/guestbook')
        .then((res) => res.json())
        .then((data) => setGuestbookCount(data.length))
        .catch(console.error);

      fetch('/api/testimonials/admin')
        .then((res) => res.json())
        .then((data) => setTestimonialsCount(data.length))
        .catch(console.error);

      fetch('/api/quotes')
        .then((res) => res.json())
        .then((data) => setQuotesCount(data.length))
        .catch(console.error);

      fetch('/api/team')
        .then((res) => res.json())
        .then((data) => setTeamCount(data.length))
        .catch(console.error);

      fetchPortfolio();
    }
  }, [session]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!session?.user?.isAdmin) {
    return null;
  }

  return (
    <main className="min-h-screen max-w-7xl mx-auto px-6 py-20">
      <div className="flex justify-between items-center mb-12">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-5xl font-bold text-white glow-text">
            Admin <span className="gradient-accent">Dashboard</span>
          </h1>
          <p className="text-white/70 mt-2">Welcome back, {session.user.name}</p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => signOut({ callbackUrl: '/' })}
          className="flex items-center gap-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-400 px-6 py-3 rounded-lg transition-all"
        >
          <FaSignOutAlt />
          Sign Out
        </motion.button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-4 md:gap-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="stat-card p-6"
        >
          <FaUsers className="text-4xl text-emerald-400 mb-3" />
          <div className="text-3xl font-bold text-white mb-1">1</div>
          <div className="text-white/70">Admin Users</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="stat-card p-6"
        >
          <FaComments className="text-4xl text-blue-400 mb-3" />
          <div className="text-3xl font-bold text-white mb-1">{guestbookCount}</div>
          <div className="text-white/70">Guestbook Entries</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="stat-card p-6"
        >
          <FaBlog className="text-4xl text-purple-400 mb-3" />
          <div className="text-3xl font-bold text-white mb-1">3</div>
          <div className="text-white/70">Blog Posts</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="stat-card p-6"
        >
          <FaGithub className="text-4xl text-emerald-400 mb-3" />
          <div className="text-3xl font-bold text-white mb-1">
            {loadingPortfolio ? '...' : portfolioData?.repos?.filter((r: any) => r.showInPortfolio !== false).length || 0}
          </div>
          <div className="text-white/70">Visible Projects</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="stat-card p-6"
        >
          <FaChartLine className="text-4xl text-cyan-400 mb-3" />
          <div className="text-3xl font-bold text-white mb-1">
            {loadingPortfolio ? '...' : portfolioData?.total || 0}
          </div>
          <div className="text-white/70">Total Repos</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="stat-card p-6"
        >
          <FaQuoteLeft className="text-4xl text-pink-400 mb-3" />
          <div className="text-3xl font-bold text-white mb-1">{testimonialsCount}</div>
          <div className="text-white/70">Testimonials</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="stat-card p-6"
        >
          <FaFileInvoice className="text-4xl text-orange-400 mb-3" />
          <div className="text-3xl font-bold text-white mb-1">{quotesCount}</div>
          <div className="text-white/70">Quote Requests</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="stat-card p-6"
        >
          <FaUsers className="text-4xl text-purple-400 mb-3" />
          <div className="text-3xl font-bold text-white mb-1">{teamCount}</div>
          <div className="text-white/70">Team Members</div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-8"
      >
        <h2 className="text-3xl font-bold text-white mb-6">Quick Actions</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <button
            onClick={() => router.push('/guestbook')}
            className="bg-slate-800/50 hover:bg-slate-700/50 border border-emerald-500/30 text-white p-6 rounded-lg transition-all text-left"
          >
            <FaComments className="text-3xl text-emerald-400 mb-3" />
            <div className="font-semibold mb-1">Manage Guestbook</div>
            <div className="text-sm text-white/60">View and moderate messages</div>
          </button>

          <button
            onClick={() => router.push('/blog')}
            className="bg-slate-800/50 hover:bg-slate-700/50 border border-blue-500/30 text-white p-6 rounded-lg transition-all text-left"
          >
            <FaBlog className="text-3xl text-blue-400 mb-3" />
            <div className="font-semibold mb-1">Manage Blog</div>
            <div className="text-sm text-white/60">Add or edit blog posts</div>
          </button>

          <button
            onClick={() => router.push('/portfolio')}
            className="bg-slate-800/50 hover:bg-slate-700/50 border border-purple-500/30 text-white p-6 rounded-lg transition-all text-left"
          >
            <FaChartLine className="text-3xl text-purple-400 mb-3" />
            <div className="font-semibold mb-1">View Portfolio</div>
            <div className="text-sm text-white/60">Check your projects</div>
          </button>
        </div>
      </motion.div>

      {/* Portfolio Projects */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card p-8 mt-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">Portfolio Projects</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchAllRepos}
              disabled={fetchingRepos}
              className="bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 text-blue-400 px-4 py-2 rounded-lg transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <FaPlus />
              {fetchingRepos ? 'Loading...' : 'Add Projects'}
            </button>
            <button
              onClick={syncGitHub}
              disabled={syncing}
              className="bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-400 px-4 py-2 rounded-lg transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <FaGithub className={syncing ? 'animate-spin' : ''} />
              {syncing ? 'Syncing...' : 'Sync Portfolio'}
            </button>
            <a
              href={`https://github.com/${process.env.NEXT_PUBLIC_GITHUB_USERNAME || 'huzaifayasin681'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 flex items-center gap-2 transition-colors"
            >
              <FaExternalLinkAlt /> GitHub
            </a>
          </div>
        </div>

        {loadingPortfolio ? (
          <div className="text-center py-12 text-white/70">Loading projects...</div>
        ) : portfolioData?.repos && portfolioData.repos.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-4">
            {portfolioData.repos.map((repo) => (
              <div
                key={repo.id}
                className="bg-slate-800/50 border border-emerald-500/20 rounded-lg p-5 hover:border-emerald-500/40 transition-all"
              >
                {thumbnails[repo.id] && (
                  <img
                    src={thumbnails[repo.id]}
                    alt={repo.name}
                    className="w-full h-40 object-cover rounded-lg mb-4"
                  />
                )}

                <div className="flex items-center gap-2 mb-3">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={repo.showInPortfolio !== false}
                      onChange={() => togglePortfolioVisibility(repo.id, repo.showInPortfolio !== false)}
                      className="w-4 h-4 accent-emerald-500"
                    />
                    <span className="text-white/80 text-sm">Show in Portfolio</span>
                  </label>
                </div>

                {editingProject === repo.id ? (
                  <div className="space-y-3 mb-4">
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      className="w-full bg-slate-700 text-white px-3 py-2 rounded border border-emerald-500/30 focus:outline-none focus:border-emerald-500"
                      placeholder="Project name"
                    />
                    <textarea
                      value={editForm.description}
                      onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                      className="w-full bg-slate-700 text-white px-3 py-2 rounded border border-emerald-500/30 focus:outline-none focus:border-emerald-500 resize-none"
                      rows={3}
                      placeholder="Project description"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => saveEdit(repo.id)}
                        className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-2 rounded flex items-center justify-center gap-2 text-sm"
                      >
                        <FaSave /> Save
                      </button>
                      <button
                        onClick={() => setEditingProject(null)}
                        className="flex-1 bg-slate-600 hover:bg-slate-700 text-white px-3 py-2 rounded flex items-center justify-center gap-2 text-sm"
                      >
                        <FaTimes /> Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-white">{repo.name}</h3>
                      <div className="flex gap-2">
                        <button
                          onClick={() => startEdit(repo)}
                          className="text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          <FaEdit />
                        </button>
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-400 hover:text-emerald-300 transition-colors"
                        >
                          <FaExternalLinkAlt />
                        </a>
                        <button
                          onClick={() => deleteProject(repo.id)}
                          className="text-red-400 hover:text-red-300 transition-colors"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>

                    <p className="text-white/70 text-sm mb-4 line-clamp-2">
                      {repo.description || 'No description available'}
                    </p>
                  </>
                )}

                <div className="flex items-center gap-4 text-white/60 text-sm mb-3">
                  {repo.language && (
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
                      {repo.language}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <FaStar className="text-yellow-400" />
                    {repo.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaCodeBranch className="text-blue-400" />
                    {repo.forks}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  {repo.topics.slice(0, 3).map((topic) => (
                    <span
                      key={topic}
                      className="px-2 py-1 bg-emerald-500/20 text-emerald-400 rounded text-xs border border-emerald-500/30"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                <div className="mt-3 pt-3 border-t border-white/10">
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) uploadThumbnail(repo.id, file);
                      }}
                      disabled={uploadingFor === repo.id}
                    />
                    <span className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors">
                      {uploadingFor === repo.id ? 'Uploading...' : thumbnails[repo.id] ? 'Change Thumbnail' : '+ Add Thumbnail'}
                    </span>
                  </label>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <FaGithub className="text-6xl text-white/30 mx-auto mb-4" />
            <p className="text-white/70 mb-2">No portfolio projects found</p>
            <p className="text-white/50 text-sm">
              Add the &quot;portfolio&quot; topic to your GitHub repos to display them here
            </p>
          </div>
        )}
      </motion.div>

      {/* Fetch Projects Modal */}
      <AnimatePresence>
        {showFetchModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 md:p-6 overflow-y-auto"
            onClick={() => setShowFetchModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-6 md:p-8 max-w-4xl w-full my-8 relative"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-white">Select Projects from GitHub</h2>
                <button
                  onClick={() => setShowFetchModal(false)}
                  className="text-white/70 hover:text-white transition-colors"
                >
                  <FaTimes size={24} />
                </button>
              </div>

              <p className="text-white/70 mb-6">
                Select repositories to add to your portfolio. Selected: {selectedRepos.size}
              </p>

              <div className="space-y-3 mb-6 max-h-[50vh] overflow-y-auto pr-2">
                {allRepos.map((repo) => (
                  <div
                    key={repo.id}
                    onClick={() => {
                      const newSelected = new Set(selectedRepos);
                      if (newSelected.has(repo.id)) {
                        newSelected.delete(repo.id);
                      } else {
                        newSelected.add(repo.id);
                      }
                      setSelectedRepos(newSelected);
                    }}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedRepos.has(repo.id)
                        ? 'bg-emerald-500/20 border-emerald-500'
                        : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-white mb-1">{repo.name}</h3>
                        <p className="text-white/70 text-sm mb-2">
                          {repo.description || 'No description'}
                        </p>
                        <div className="flex items-center gap-4 text-white/60 text-xs">
                          {repo.language && <span>{repo.language}</span>}
                          <span className="flex items-center gap-1">
                            <FaStar className="text-yellow-400" /> {repo.stargazers_count}
                          </span>
                          <span className="flex items-center gap-1">
                            <FaCodeBranch className="text-blue-400" /> {repo.forks_count}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <input
                          type="checkbox"
                          checked={selectedRepos.has(repo.id)}
                          onChange={() => {}}
                          className="w-5 h-5 accent-emerald-500"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={addSelectedRepos}
                  disabled={selectedRepos.size === 0}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-lg transition-all"
                >
                  Add {selectedRepos.size} Project{selectedRepos.size !== 1 ? 's' : ''}
                </button>
                <button
                  onClick={() => setShowFetchModal(false)}
                  className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quote Requests */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
        className="glass-card p-8 mt-6"
      >
        <h2 className="text-3xl font-bold text-white mb-6">Quote Requests</h2>
        <QuoteManager />
      </motion.div>

      {/* Team Management */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="glass-card p-8 mt-6"
      >
        <h2 className="text-3xl font-bold text-white mb-6">Manage Team</h2>
        <TeamManager />
      </motion.div>

      {/* Testimonials Management */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75 }}
        className="glass-card p-8 mt-6"
      >
        <h2 className="text-3xl font-bold text-white mb-6">Manage Testimonials</h2>
        <TestimonialManager />
      </motion.div>

      {/* System Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="glass-card p-8 mt-6"
      >
        <h2 className="text-2xl font-bold text-white mb-4">System Information</h2>
        <div className="space-y-2 text-white/70">
          <div className="flex justify-between">
            <span>Next.js Version:</span>
            <span className="text-emerald-400">16.0.1</span>
          </div>
          <div className="flex justify-between">
            <span>Authentication:</span>
            <span className="text-emerald-400">NextAuth.js</span>
          </div>
          <div className="flex justify-between">
            <span>Database:</span>
            <span className="text-emerald-400">Vercel KV (In-Memory)</span>
          </div>
          <div className="flex justify-between">
            <span>Deployment:</span>
            <span className="text-emerald-400">Ready for Vercel</span>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
