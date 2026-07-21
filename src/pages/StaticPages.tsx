import React from 'react';
import { Link } from 'react-router-dom';

export const About = () => (
  <div className="max-w-4xl mx-auto px-4 py-16 text-slate-700 dark:text-slate-300">
    <h1 className="text-4xl font-extrabold mb-6 text-slate-900 dark:text-white">About FinTec.Space</h1>
    <p className="mb-6 text-lg leading-relaxed">Welcome to FinTec.Space, your premier destination for the latest in financial technology. Founded in 2026, our mission is to demystify complex financial tools and provide actionable insights for freelancers, small business owners, and everyday investors.</p>
    <p className="mb-8 text-lg leading-relaxed">We believe that financial literacy is the key to independence. Our team of expert writers and industry veterans spend hours testing software, interviewing founders, and analyzing market trends so you don't have to.</p>
    <h2 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Our Core Values</h2>
    <ul className="list-disc pl-6 space-y-3 mb-8 text-lg">
      <li><strong className="text-slate-900 dark:text-white">Unbiased Reviews:</strong> While we may earn affiliate commissions, our reviews are always honest and data-driven.</li>
      <li><strong className="text-slate-900 dark:text-white">Accessibility:</strong> Finance shouldn't be gated by jargon. We write in plain English.</li>
      <li><strong className="text-slate-900 dark:text-white">Innovation First:</strong> We focus on the tools shaping the next decade, from AI advisors to decentralized finance.</li>
    </ul>
    <Link to="/contact" className="inline-block mt-4 bg-emerald-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-emerald-700 transition-colors">Get in Touch</Link>
  </div>
);

export const Contact = () => (
  <div className="max-w-4xl mx-auto px-4 py-16">
    <h1 className="text-4xl font-extrabold mb-6 text-slate-900 dark:text-white">Contact Us</h1>
    <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">Have a question, partnership proposal, or found a bug? We'd love to hear from you.</p>
    
    <form className="space-y-6 max-w-2xl" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Name</label>
          <input type="text" className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none dark:text-white" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label>
          <input type="email" className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none dark:text-white" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</label>
        <textarea rows={6} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none dark:text-white"></textarea>
      </div>
      <button className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-emerald-700 transition-colors">Send Message</button>
    </form>
  </div>
);

export const Privacy = () => (
  <div className="max-w-4xl mx-auto px-4 py-16 text-slate-700 dark:text-slate-300">
    <h1 className="text-4xl font-extrabold mb-6 text-slate-900 dark:text-white">Privacy Policy</h1>
    <p className="mb-6 font-medium text-slate-500">Last updated: January 1, 2026</p>
    <p className="mb-8 text-lg leading-relaxed">At FinTec.Space, we take your privacy seriously. This Privacy Policy outlines how we collect, use, and protect your data.</p>
    <h2 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">1. Information We Collect</h2>
    <p className="mb-8 text-lg leading-relaxed">We may collect personal information such as your email address when you subscribe to our newsletter. We also collect non-personal analytics data (such as browser type and pages visited) to improve our website.</p>
    <h2 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">2. Cookies & Advertising</h2>
    <p className="mb-8 text-lg leading-relaxed">We use third-party advertising partners, such as Google AdSense, which may use cookies to serve personalized ads based on your visit to our site and other sites on the internet.</p>
  </div>
);

export const Disclaimer = () => (
  <div className="max-w-4xl mx-auto px-4 py-16 text-slate-700 dark:text-slate-300">
    <h1 className="text-4xl font-extrabold mb-6 text-slate-900 dark:text-white">Disclaimer</h1>
    <p className="mb-6 text-lg leading-relaxed"><strong className="text-slate-900 dark:text-white">Educational Purposes Only:</strong> The content provided on FinTec.Space is for informational and educational purposes only. It should not be construed as professional financial advice.</p>
    <p className="mb-6 text-lg leading-relaxed"><strong className="text-slate-900 dark:text-white">Affiliate Disclosure:</strong> Some of the links on this website are affiliate links. This means if you click on the link and purchase an item or subscribe to a service, FinTec.Space may receive an affiliate commission at no extra cost to you.</p>
    <p className="mb-6 text-lg leading-relaxed"><strong className="text-slate-900 dark:text-white">Calculators:</strong> Our calculators are designed to be estimations and are provided "as is" without warranty. Do not make major financial decisions solely based on these calculations.</p>
  </div>
);

