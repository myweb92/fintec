import React from 'react';

export const AdPlaceholder = () => {
  return (
    <div className="my-8 w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-6 flex flex-col items-center justify-center text-center">
      <span className="text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 font-semibold">Advertisement</span>
      <div className="w-full max-w-[728px] h-[90px] bg-slate-200 dark:bg-slate-700 rounded flex items-center justify-center">
        <span className="text-slate-500 dark:text-slate-400 font-medium">Google AdSense Space (728x90)</span>
      </div>
    </div>
  );
};
