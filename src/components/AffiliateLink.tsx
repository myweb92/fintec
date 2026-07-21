import React, { useState } from 'react';

export const AffiliateLink = ({ text, link, disclaimer }: { text: string, link: string, disclaimer?: string }) => {
  return (
    <div className="my-6 p-5 bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500 rounded-r-lg">
      <a href={link} className="text-lg font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-2">
        {text}
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
      </a>
      {disclaimer && <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">{disclaimer}</p>}
    </div>
  );
};
