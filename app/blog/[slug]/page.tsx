import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FaCalendar, FaUser, FaTag, FaArrowLeft } from 'react-icons/fa';
import { getAllPosts, getPostBySlug } from '@/lib/blog';
import { serialize } from 'next-mdx-remote/serialize';
import { MDXContent } from '@/components/MDXContent';
import rehypePrettyCode from 'rehype-pretty-code';

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const mdxSource = await serialize(post.content, {
    mdxOptions: {
      rehypePlugins: [
        [
          rehypePrettyCode,
          {
            theme: 'github-dark',
            keepBackground: false,
          },
        ],
      ],
    },
  });

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-6 py-20">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 mb-8 transition-colors"
      >
        <FaArrowLeft /> Back to Blog
      </Link>

      <article className="glass-card p-8 md:p-12">
        <header className="mb-8 border-b border-white/10 pb-8">
          <h1 className="text-5xl font-bold text-white mb-4 glow-text">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-white/70 mb-4">
            <div className="flex items-center gap-2">
              <FaCalendar className="text-emerald-400" />
              <time>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </div>
            <div className="flex items-center gap-2">
              <FaUser className="text-emerald-400" />
              <span>{post.author}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm border border-emerald-500/30"
              >
                <FaTag className="text-xs" />
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="prose prose-invert max-w-none">
          <MDXContent source={mdxSource} />
        </div>
      </article>
    </main>
  );
}
