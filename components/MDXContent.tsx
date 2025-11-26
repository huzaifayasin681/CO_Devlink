'use client';

import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote';

interface MDXContentProps {
  source: MDXRemoteSerializeResult;
}

const components = {
  h1: (props: any) => <h1 className="text-4xl font-bold text-white mb-6 mt-8" {...props} />,
  h2: (props: any) => <h2 className="text-3xl font-bold text-white mb-4 mt-6" {...props} />,
  h3: (props: any) => <h3 className="text-2xl font-bold text-white mb-3 mt-4" {...props} />,
  p: (props: any) => <p className="text-white/80 mb-4 leading-relaxed" {...props} />,
  ul: (props: any) => <ul className="list-disc list-inside text-white/80 mb-4 space-y-2" {...props} />,
  ol: (props: any) => <ol className="list-decimal list-inside text-white/80 mb-4 space-y-2" {...props} />,
  li: (props: any) => <li className="ml-4" {...props} />,
  code: (props: any) => {
    const { className, children } = props;
    if (className?.includes('language-')) {
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    }
    return (
      <code className="bg-slate-800/80 text-emerald-400 px-2 py-1 rounded text-sm" {...props}>
        {children}
      </code>
    );
  },
  pre: (props: any) => (
    <pre className="bg-slate-900/90 border border-emerald-500/20 rounded-xl p-4 overflow-x-auto mb-6 backdrop-blur-xl" {...props} />
  ),
  a: (props: any) => (
    <a className="text-emerald-400 hover:text-emerald-300 underline transition-colors" {...props} />
  ),
  blockquote: (props: any) => (
    <blockquote className="border-l-4 border-emerald-500 pl-4 italic text-white/70 my-4" {...props} />
  ),
};

export function MDXContent({ source }: MDXContentProps) {
  return <MDXRemote {...source} components={components} />;
}
