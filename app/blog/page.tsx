import { getAllPosts } from '@/lib/blog';
import BlogList from '@/components/BlogList';

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <h1 className="text-6xl font-bold text-white mb-4 glow-text">
          Our <span className="gradient-accent">Blog</span>
        </h1>
        <p className="text-white/80 text-lg">
          Insights, tutorials, and thoughts on modern web development
        </p>
      </div>
      <BlogList posts={posts} />
    </main>
  );
}
