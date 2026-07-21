import React, { useState } from 'react';

export const CompoundInterestCalculator = () => {
  const [principal, setPrincipal] = useState(10000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(7);

  const calculate = () => {
    let total = principal;
    let totalInvested = principal;
    const monthlyRate = (rate / 100) / 12;
    const months = years * 12;

    for (let i = 0; i < months; i++) {
      total = total * (1 + monthlyRate) + monthlyContribution;
      totalInvested += monthlyContribution;
    }

    return {
      total: total.toFixed(2),
      invested: totalInvested.toFixed(2),
      interest: (total - totalInvested).toFixed(2),
    };
  };

  const results = calculate();

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 md:p-8">
      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Compound Interest Calculator</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Initial Investment ($)</label>
            <input type="number" value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Monthly Contribution ($)</label>
            <input type="number" value={monthlyContribution} onChange={(e) => setMonthlyContribution(Number(e.target.value))} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Investment Time (Years)</label>
            <input type="number" value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Estimated Annual Rate (%)</label>
            <input type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-6 flex flex-col justify-center border border-slate-200 dark:border-slate-700">
          <div className="mb-4">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Future Balance</p>
            <p className="text-4xl font-bold text-emerald-600 dark:text-emerald-400">${Number(results.total).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          </div>
          <div className="space-y-2 pt-4 border-t border-slate-200 dark:border-slate-700">
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Total Principal:</span>
              <span className="font-semibold text-slate-900 dark:text-white">${Number(results.invested).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Total Interest Earned:</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">${Number(results.interest).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const LoanPayoffCalculator = () => {
  const [loanAmount, setLoanAmount] = useState(25000);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(5);

  const calculate = () => {
    const monthlyRate = (rate / 100) / 12;
    const totalPayments = years * 12;
    
    if (monthlyRate === 0) {
      return {
        payment: (loanAmount / totalPayments).toFixed(2),
        totalInterest: "0.00"
      };
    }

    const x = Math.pow(1 + monthlyRate, totalPayments);
    const monthlyPayment = (loanAmount * x * monthlyRate) / (x - 1);
    const totalInterest = (monthlyPayment * totalPayments) - loanAmount;

    return {
      payment: monthlyPayment.toFixed(2),
      totalInterest: totalInterest.toFixed(2)
    };
  };

  const results = calculate();

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 md:p-8">
      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Loan Payoff Calculator</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Loan Amount ($)</label>
            <input type="number" value={loanAmount} onChange={(e) => setLoanAmount(Number(e.target.value))} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Interest Rate (%)</label>
            <input type="number" step="0.1" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Loan Term (Years)</label>
            <input type="number" value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-6 flex flex-col justify-center border border-slate-200 dark:border-slate-700">
          <div className="mb-4">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Estimated Monthly Payment</p>
            <p className="text-4xl font-bold text-emerald-600 dark:text-emerald-400">${Number(results.payment).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          </div>
          <div className="space-y-2 pt-4 border-t border-slate-200 dark:border-slate-700">
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Total Interest Paid:</span>
              <span className="font-semibold text-rose-600 dark:text-rose-400">${Number(results.totalInterest).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Total Cost of Loan:</span>
              <span className="font-semibold text-slate-900 dark:text-white">${(loanAmount + Number(results.totalInterest)).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
