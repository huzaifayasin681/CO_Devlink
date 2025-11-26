'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownViewerProps {
  content: string;
  className?: string;
}

export default function MarkdownViewer({ content, className = '' }: MarkdownViewerProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      className={`markdown-content ${className}`}
      components={{
        p: ({ children }) => <p className="text-white/80 mb-2 leading-relaxed">{children}</p>,
        strong: ({ children }) => <strong className="text-white font-bold">{children}</strong>,
        em: ({ children }) => <em className="text-emerald-400 italic">{children}</em>,
        code: ({ children }) => (
          <code className="bg-slate-800/80 text-emerald-400 px-1.5 py-0.5 rounded text-xs">
            {children}
          </code>
        ),
        ul: ({ children }) => <ul className="list-disc list-inside text-white/80 space-y-1">{children}</ul>,
        ol: ({ children }) => <ol className="list-decimal list-inside text-white/80 space-y-1">{children}</ol>,
        li: ({ children }) => <li className="text-sm">{children}</li>,
        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:text-emerald-300 underline transition-colors"
          >
            {children}
          </a>
        ),
        h1: ({ children }) => <h1 className="text-xl font-bold text-white mb-2">{children}</h1>,
        h2: ({ children }) => <h2 className="text-lg font-bold text-white mb-2">{children}</h2>,
        h3: ({ children }) => <h3 className="text-base font-bold text-white mb-1">{children}</h3>,
        blockquote: ({ children }) => (
          <blockquote className="border-l-2 border-emerald-500 pl-3 italic text-white/70">
            {children}
          </blockquote>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
