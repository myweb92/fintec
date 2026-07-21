import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { articles } from '../data';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { AffiliateLink } from '../components/AffiliateLink';

export const ArticleView = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find(a => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
        <Link to="/" className="text-emerald-600 hover:underline">Return to Home</Link>
      </div>
    );
  }

  const renderBlock = (block: any, index: number) => {
    switch (block.type) {
      case 'paragraph':
        return <p key={index} className="mb-6 text-lg text-slate-700 dark:text-slate-300 leading-relaxed">{block.text}</p>;
      case 'h2':
        return <h2 key={index} className="text-3xl font-bold mt-12 mb-6 text-slate-900 dark:text-white">{block.text}</h2>;
      case 'h3':
        return <h3 key={index} className="text-2xl font-bold mt-8 mb-4 text-slate-900 dark:text-white">{block.text}</h3>;
      case 'ul':
        return (
          <ul key={index} className="list-disc pl-6 mb-6 space-y-2 text-lg text-slate-700 dark:text-slate-300">
            {block.items.map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        );
      case 'ad':
        return <div key={index} className="my-8"><AdPlaceholder /></div>;
      case 'affiliate':
        return <AffiliateLink key={index} text={block.text} link={block.link} disclaimer={block.disclaimer} />;
      default:
        return null;
    }
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Article Header */}
      <header className="mb-10 text-center">
        <Link to={`/category/${article.category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`} className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-4 inline-block bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1 rounded">
          {article.category}
        </Link>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
          {article.title}
        </h1>
        <div className="flex items-center justify-center gap-4 text-sm text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-slate-700 flex items-center justify-center text-emerald-700 dark:text-slate-300 font-bold">
              {article.author.charAt(0)}
            </div>
            <span className="font-medium text-slate-900 dark:text-white">{article.author}</span>
          </div>
          <span>•</span>
          <span>{article.date}</span>
        </div>
      </header>

      {/* Featured Image */}
      <div className="mb-12 rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800">
        <img src={article.imageUrl} alt={article.imageAlt} className="w-full h-auto max-h-[600px] object-cover" />
      </div>

      {/* Main Content */}
      <div className="max-w-none">
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 leading-relaxed mb-8 font-medium">
          {article.excerpt}
        </p>
        
        {article.markdown ? (
          <div className="markdown-body max-w-none">
            <ReactMarkdown>{article.markdown}</ReactMarkdown>
          </div>
        ) : (
          article.content.map((block, index) => renderBlock(block, index))
        )}
      </div>

      {/* Article Footer & Social Share (Mock) */}
      <footer className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-slate-900 dark:text-white">Share this article:</span>
            <button className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 text-sm font-medium">Twitter</button>
            <button className="px-4 py-2 bg-slate-800 text-white rounded hover:bg-slate-900 text-sm font-medium">LinkedIn</button>
          </div>
        </div>
      </footer>
    </article>
  );
};
