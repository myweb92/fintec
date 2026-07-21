import React from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../data';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { Calculator, TrendingUp, Zap } from 'lucide-react';

export const Home = () => {
  const featuredArticle = articles.find(a => a.featured) || articles[0];
  const recentArticles = articles.filter(a => a.id !== featuredArticle.id).slice(0, 6);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <svg className="absolute right-0 bottom-0 opacity-10 text-emerald-500" width="240" height="240" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="currentColor" d="M44.7,-76.4C58.3,-69.2,70,-58.1,78.6,-44.8C87.2,-31.5,92.7,-15.7,92.2,-0.3C91.7,15.2,85.2,30.3,76.1,44.1C67,57.9,55.3,70.3,41.4,77.3C27.5,84.3,13.8,85.8,-0.5,86.7C-14.7,87.5,-29.4,87.6,-42.6,81.4C-55.8,75.1,-67.5,62.5,-75.6,48.5C-83.7,34.5,-88.2,19.2,-89.1,3.7C-90,-11.8,-87.3,-27.5,-79.8,-41C-72.3,-54.5,-60.1,-65.8,-46.3,-72.9C-32.5,-80,-16.2,-82.9,-0.1,-82.8C16.1,-82.6,31.2,-79.3,44.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold text-sm mb-6 border border-emerald-500/30">
              Welcome to the Future of Finance
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              Your Space for <span className="text-emerald-500">FinTech</span> Insights, Tools & Opportunities
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-lg">
              Empowering freelancers, small businesses, and modern investors with breaking news, unbiased reviews, and free calculators.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/tools" className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-bold text-center transition-colors flex items-center justify-center shadow-sm">
                <Calculator className="w-5 h-5 mr-2" />
                Try Free Calculators
              </Link>
              <Link to="/category/guides-tutorials" className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-6 py-3 rounded-lg font-bold text-center transition-colors shadow-sm">
                Start Learning
              </Link>
            </div>
          </div>
          <div className="hidden lg:block relative rounded-2xl overflow-hidden shadow-sm border border-slate-700/50">
            <img src={featuredArticle.imageUrl} alt={featuredArticle.imageAlt} className="w-full h-[400px] object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8">
              <Link to={`/category/${featuredArticle.category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`} className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 block">
                {featuredArticle.category}
              </Link>
              <Link to={`/article/${featuredArticle.slug}`}>
                <h2 className="text-2xl font-bold text-white mb-2 hover:text-emerald-400 transition-colors">
                  {featuredArticle.title}
                </h2>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* AdSense Placement */}
      <div className="max-w-7xl mx-auto px-4 w-full">
        <AdPlaceholder />
      </div>

      {/* Features Grid */}
      <section className="py-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Market Trends</h3>
              <p className="text-slate-600 dark:text-slate-400">Stay ahead of the curve with daily insights on AI, crypto, and traditional finance.</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Unbiased Reviews</h3>
              <p className="text-slate-600 dark:text-slate-400">In-depth comparisons of the best apps for budgeting, invoicing, and investing.</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Calculator className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Free Calculators</h3>
              <p className="text-slate-600 dark:text-slate-400">Instantly calculate compound interest, loan payoffs, and investment returns.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Latest Insights</h2>
              <p className="text-slate-600 dark:text-slate-400 mt-2">Discover the newest strategies and tools in the FinTech space.</p>
            </div>
            <Link to="/category/news-trends" className="hidden sm:block text-emerald-600 dark:text-emerald-400 font-semibold hover:underline">
              View All Articles &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentArticles.map((article) => (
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
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-700 mt-auto">
                    <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-600 flex items-center justify-center text-slate-500 dark:text-slate-300 font-bold text-xs">
                      {article.author.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{article.author}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section id="newsletter" className="py-20 bg-emerald-600 dark:bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=1200')] opacity-5 object-cover mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Join 50,000+ FinTech Enthusiasts</h2>
          <p className="text-emerald-100 dark:text-slate-300 mb-8 text-lg">Get the latest reviews, guides, and industry news delivered directly to your inbox every week.</p>
          {/* 
            To use a real newsletter service like Mailchimp or ConvertKit:
            1. Change the action URL to your service's HTML form endpoint
            2. Update the name attribute on the input if required (e.g., name="EMAIL")
            3. Remove onSubmit={(e) => e.preventDefault()}
          */}
          <form 
            className="flex flex-col sm:flex-row max-w-lg mx-auto gap-2" 
            action="https://your-newsletter-provider.com/subscribe" 
            method="POST"
            onSubmit={(e) => {
              // Remove this handler when you add your real action URL
              e.preventDefault();
              alert("Thanks for subscribing! (Connect your newsletter provider in Home.tsx)");
            }}
          >
            <input 
              type="email" 
              name="email"
              placeholder="Enter your email address" 
              required
              className="flex-grow px-4 py-3 rounded-lg text-slate-900 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            />
            <button type="submit" className="bg-slate-900 text-white font-bold px-6 py-3 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shadow-sm">
              Subscribe Now
            </button>
          </form>
          <p className="text-emerald-200 dark:text-slate-400 text-xs mt-4">We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </section>
    </div>
  );
};
