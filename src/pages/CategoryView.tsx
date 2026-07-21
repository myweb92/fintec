import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { articles } from '../data';
import { AdPlaceholder } from '../components/AdPlaceholder';

export const CategoryView = () => {
  const { slug } = useParams<{ slug: string }>();
  
  // Reverse map slug back to category name approximately
  const categoryMap: Record<string, string> = {
    'news-trends': 'News & Trends',
    'reviews-comparisons': 'Reviews & Comparisons',
    'guides-tutorials': 'Guides & Tutorials'
  };

  const categoryName = slug ? categoryMap[slug] : 'All Articles';
  
  const filteredArticles = categoryName && categoryName !== 'All Articles'
    ? articles.filter(a => a.category === categoryName)
    : articles;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 border-b border-slate-200 dark:border-slate-800 pb-8">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">{categoryName}</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Browse our latest articles, insights, and reviews in {categoryName}.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredArticles.map((article) => (
          <article key={article.id} className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow group flex flex-col">
            <Link to={`/article/${article.slug}`} className="block relative overflow-hidden h-48">
              <img src={article.imageUrl} alt={article.imageAlt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </Link>
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-0.5 rounded">
                  {article.category}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{article.date}</span>
              </div>
              <Link to={`/article/${article.slug}`}>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                  {article.title}
                </h3>
              </Link>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-3 flex-grow">
                {article.excerpt}
              </p>
            </div>
          </article>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-slate-500">No articles found in this category.</h2>
        </div>
      )}

      <div className="mt-12">
        <AdPlaceholder />
      </div>
    </div>
  );
};
