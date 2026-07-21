import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun, Search, TrendingUp, BookOpen, PenTool, Home } from 'lucide-react';

export const Layout = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Check system preference on initial load
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'News & Trends', path: '/category/news-trends', icon: <TrendingUp className="w-4 h-4 mr-2" /> },
    { name: 'Reviews', path: '/category/reviews-comparisons', icon: <PenTool className="w-4 h-4 mr-2" /> },
    { name: 'Guides', path: '/category/guides-tutorials', icon: <BookOpen className="w-4 h-4 mr-2" /> },
    { name: 'Free Tools', path: '/tools', icon: <Home className="w-4 h-4 mr-2" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 flex flex-col">
      
      {/* Top Banner (Optional Monetization Space) */}
      <div className="bg-emerald-600 text-white text-center py-2 text-sm px-4">
        <span className="font-semibold">Newsletter:</span> Join 50,000+ readers getting our weekly FinTech insights. <Link to="/#newsletter" className="underline font-bold ml-1 hover:text-emerald-200">Subscribe Free</Link>
      </div>

      <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <span className="font-extrabold text-2xl tracking-tight text-slate-900 dark:text-white">
                FinTec<span className="text-emerald-500">.Space</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8 items-center">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path} className="text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors flex items-center">
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="relative hidden lg:flex items-center bg-slate-100 dark:bg-slate-800 rounded-full px-3 py-1.5 w-64 border border-slate-200 dark:border-slate-700">
                <Search className="h-4 w-4 text-slate-400" />
                <input type="text" placeholder="Search fintech insights..." className="bg-transparent border-none focus:ring-0 text-sm w-full ml-2 outline-none text-slate-900 dark:text-white" />
              </div>
              <button className="lg:hidden text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button onClick={toggleDarkMode} className="text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button onClick={toggleDarkMode} className="text-slate-500 mr-4 p-2">
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white focus:outline-none p-2"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-4 space-y-1 shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 dark:text-slate-200 hover:text-emerald-600 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center"
              >
                {link.icon} {link.name}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 py-12 mt-12 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="font-extrabold text-2xl tracking-tight text-slate-900 dark:text-white">
                FinTec<span className="text-emerald-500">.Space</span>
              </span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-6">
              Your Space for FinTech Insights, Tools & Opportunities. Helping freelancers, small businesses, and enthusiasts navigate the future of finance.
            </p>
          </div>
          <div>
            <h3 className="text-slate-900 dark:text-white font-semibold mb-4 uppercase tracking-wider text-sm">Categories</h3>
            <ul className="space-y-2">
              <li><Link to="/category/news-trends" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">News & Trends</Link></li>
              <li><Link to="/category/reviews-comparisons" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Reviews</Link></li>
              <li><Link to="/category/guides-tutorials" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Guides</Link></li>
              <li><Link to="/tools" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Free Tools</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-slate-900 dark:text-white font-semibold mb-4 uppercase tracking-wider text-sm">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Contact</Link></li>
              <li><Link to="/privacy" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/disclaimer" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Disclaimer</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 text-sm flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} FinTec.Space. All rights reserved.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <span className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              <span className="text-emerald-600 dark:text-emerald-400 font-medium">Market Open</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
