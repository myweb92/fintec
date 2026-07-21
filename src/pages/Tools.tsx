import React, { useState } from 'react';
import { CompoundInterestCalculator, LoanPayoffCalculator } from '../components/Calculators';
import { AdPlaceholder } from '../components/AdPlaceholder';

export const Tools = () => {
  const [activeTab, setActiveTab] = useState<'compound' | 'loan'>('compound');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-6">Free Financial Calculators</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
          Make informed financial decisions with our easy-to-use, powerful calculators. Whether you're planning your retirement or paying off debt, we've got you covered.
        </p>

        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setActiveTab('compound')}
              className={`px-6 py-2.5 rounded-md font-semibold text-sm transition-colors ${
                activeTab === 'compound'
                  ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Compound Interest
            </button>
            <button
              onClick={() => setActiveTab('loan')}
              className={`px-6 py-2.5 rounded-md font-semibold text-sm transition-colors ${
                activeTab === 'loan'
                  ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Loan Payoff
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mb-16">
        {activeTab === 'compound' && (
          <div className="animate-in fade-in duration-300">
            <CompoundInterestCalculator />
            <div className="mt-8 text-slate-600 dark:text-slate-400 text-sm">
              <h4 className="font-bold text-slate-900 dark:text-white mb-2">How it works:</h4>
              <p>Compound interest is the addition of interest to the principal sum of a loan or deposit. It is the result of reinvesting interest, rather than paying it out, so that interest in the next period is then earned on the principal sum plus previously accumulated interest.</p>
            </div>
          </div>
        )}

        {activeTab === 'loan' && (
          <div className="animate-in fade-in duration-300">
            <LoanPayoffCalculator />
            <div className="mt-8 text-slate-600 dark:text-slate-400 text-sm">
              <h4 className="font-bold text-slate-900 dark:text-white mb-2">How it works:</h4>
              <p>This calculator determines the monthly payments on a loan. Simply enter the loan amount, term and interest rate to calculate your monthly auto loan payments. This calculator can be used for mortgages, auto loans, or any other fixed-rate loans.</p>
            </div>
          </div>
        )}
      </div>

      <div className="max-w-5xl mx-auto">
        <AdPlaceholder />
      </div>
    </div>
  );
};
