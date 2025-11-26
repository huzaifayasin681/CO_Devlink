'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaCalendar, FaUser, FaTag, FaArrowRight } from 'react-icons/fa';
import { BlogPost } from '@/lib/blog';

interface BlogListProps {
  posts: BlogPost[];
}

export default function BlogList({ posts }: BlogListProps) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, i) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 group hover:scale-[1.02] transition-all"
          >
            <div className="flex items-center gap-2 text-emerald-400 text-sm mb-3">
              <FaCalendar />
              <time>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </div>

            <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
              {post.title}
            </h2>

            <p className="text-white/80 mb-4 line-clamp-3">{post.description}</p>

            <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
              <FaUser />
              <span>{post.author}</span>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs border border-emerald-500/30"
                >
                  <FaTag className="text-xs" />
                  {tag}
                </span>
              ))}
            </div>

            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
            >
              Read More <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.article>
        ))}
    </div>
  );
}
