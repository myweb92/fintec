import frontMatter from 'front-matter';
import { Article, Category } from './types';

// Load markdown files using Vite's glob import
const markdownFiles = import.meta.glob('./articles/*.md', { query: '?raw', import: 'default', eager: true });

const dynamicArticles: Article[] = Object.keys(markdownFiles).map((path) => {
  const fileContent = markdownFiles[path] as string;
  const { attributes, body } = frontMatter<any>(fileContent);
  
  return {
    id: attributes.id || Math.random().toString(36).substr(2, 9),
    slug: attributes.slug,
    title: attributes.title,
    excerpt: attributes.excerpt,
    category: attributes.category as Category,
    author: attributes.author,
    date: attributes.date,
    imageUrl: attributes.imageUrl,
    imageAlt: attributes.imageAlt || '',
    featured: attributes.featured || false,
    content: [], // empty for markdown articles
    markdown: body,
  };
});

export const articles: Article[] = [
  ...dynamicArticles,
  {
    id: '1',
    slug: 'best-budgeting-apps-freelancers-2026',
    title: 'Best Budgeting Apps for Freelancers in 2026',
    excerpt: 'Freelancing requires careful cash flow management. Discover the top budgeting apps designed specifically for independent workers this year.',
    category: 'Reviews & Comparisons',
    author: 'Sarah Jenkins',
    date: 'July 15, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=1200',
    imageAlt: 'Person analyzing finances on a laptop with charts',
    featured: true,
    content: [
      { type: 'paragraph', text: 'Managing irregular income is one of the most significant challenges for freelancers. Unlike salaried employees, independent workers must account for variable cash flow, self-employment taxes, and business expenses. Choosing the right budgeting app can make or break your financial stability in 2026.' },
      { type: 'h2', text: 'Why Freelancers Need Specialized Budgeting Tools' },
      { type: 'paragraph', text: 'Standard budgeting apps like Mint or traditional spreadsheet templates often assume a steady bi-weekly paycheck. Freelancers need tools that allow for zero-based budgeting on a variable timeline, tax withholding estimation, and seamless invoice tracking.' },
      { type: 'ad' },
      { type: 'h3', text: '1. YNAB (You Need A Budget)' },
      { type: 'paragraph', text: 'YNAB remains the gold standard for variable income. Its core philosophy of "giving every dollar a job" is perfectly suited for freelancers who receive lump sums and need to stretch them over uncertain periods.' },
      { type: 'affiliate', text: 'Try YNAB Free for 34 Days', link: '#', disclaimer: 'FinTec.Space may earn a commission if you subscribe.' },
      { type: 'h3', text: '2. Copilot Money' },
      { type: 'paragraph', text: 'With its recent 2026 update, Copilot has introduced AI-driven categorization that perfectly separates business and personal expenses. Its sleek interface and highly accurate predictive algorithms make it a favorite among creative professionals.' },
      { type: 'h3', text: '3. QuickBooks Self-Employed' },
      { type: 'paragraph', text: 'If you want budgeting directly tied to your Schedule C tax prep, QuickBooks is unmatched. It automatically tracks mileage, categorizes business expenses, and calculates your quarterly estimated taxes.' },
      { type: 'h2', text: 'Key Features to Look For' },
      { type: 'ul', items: [
        'Automated tax deductions and quarterly tax estimation',
        'Separation of personal and business transactions',
        'Cash flow forecasting for dry months',
        'Integration with freelance platforms like Upwork or Fiverr'
      ]},
      { type: 'ad' },
      { type: 'paragraph', text: 'Conclusion: While YNAB requires a learning curve, it offers the most robust framework for freelancers. However, if tax preparation is your primary anxiety, QuickBooks Self-Employed is the smarter investment.' }
    ]
  },
  {
    id: '2',
    slug: 'stripe-vs-square-vs-paypal',
    title: 'Stripe vs Square vs PayPal: Ultimate 2026 Comparison',
    excerpt: 'Which payment processor should you choose for your online business? We break down the fees, features, and integrations of the top three platforms.',
    category: 'Reviews & Comparisons',
    author: 'Michael Chang',
    date: 'July 10, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1200',
    imageAlt: 'Credit card terminal and contactless payment',
    featured: true,
    content: [
      { type: 'paragraph', text: 'Selecting a payment processor is one of the most critical decisions for a new business. In 2026, the landscape is dominated by three giants: Stripe, Square, and PayPal. But their ideal use cases are surprisingly distinct.' },
      { type: 'h2', text: 'The Contenders' },
      { type: 'paragraph', text: 'Stripe is the developer-first platform. Square is the king of in-person retail transitioning online. PayPal is the consumer-trusted giant with massive global reach.' },
      { type: 'ad' },
      { type: 'h3', text: 'Fee Structures' },
      { type: 'paragraph', text: 'As of 2026, standard online transaction fees are largely identical across the board, hovering around 2.9% + 30¢. However, the hidden costs differ:' },
      { type: 'ul', items: [
        'Stripe: Additional fees for advanced billing (subscriptions) and international cards.',
        'Square: Flat rates for in-person, but premium software modules (like Square for Restaurants) cost extra monthly.',
        'PayPal: Complex fee structure with higher cross-border rates.'
      ]},
      { type: 'h2', text: 'Best For Developers: Stripe' },
      { type: 'paragraph', text: 'If you are building a custom web app or SaaS platform, Stripe\'s API is unparalleled. Their documentation is pristine, and features like Stripe Radar (AI fraud prevention) and Stripe Billing are industry standards.' },
      { type: 'h2', text: 'Best For Omnichannel: Square' },
      { type: 'paragraph', text: 'If you have a physical brick-and-mortar store but also sell online, Square\'s seamless inventory syncing between their sleek POS hardware and online store is unbeatable.' },
      { type: 'affiliate', text: 'Get Your First Square Reader Free', link: '#', disclaimer: 'FinTec.Space is an affiliate partner of Square.' },
      { type: 'ad' },
      { type: 'paragraph', text: 'Ultimately, choose Stripe for tech startups, Square for retail/omnichannel, and PayPal if consumer trust and fast checkout are your absolute highest priorities.' }
    ]
  },
  {
    id: '3',
    slug: 'ai-changing-personal-finance',
    title: 'How AI is Revolutionizing Personal Finance in 2026',
    excerpt: 'From autonomous investing agents to hyper-personalized budget generation, AI is no longer just a buzzword in consumer finance.',
    category: 'News & Trends',
    author: 'Elena Rostova',
    date: 'July 18, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1200',
    imageAlt: 'Abstract digital brain representing artificial intelligence',
    featured: false,
    content: [
      { type: 'paragraph', text: 'Artificial Intelligence has permeated every sector, but its impact on personal finance in 2026 is truly transformative. We are moving beyond simple chatbots to autonomous financial agents that actively manage wealth.' },
      { type: 'h2', text: 'Predictive Cash Flow Analysis' },
      { type: 'paragraph', text: 'Modern banking apps now use AI to predict your cash flow up to a year in advance with startling accuracy. By analyzing your spending habits, recurring bills, and even local inflation rates, these tools can warn you of a cash shortfall months before it happens.' },
      { type: 'ad' },
      { type: 'h2', text: 'Autonomous Robo-Advisors 2.0' },
      { type: 'paragraph', text: 'The first generation of robo-advisors simply rebalanced your portfolio based on an initial questionnaire. The 2026 generation continuously monitors global news sentiment, geopolitical events, and your personal changing life circumstances to micro-adjust your asset allocation daily.' },
      { type: 'h3', text: 'The Rise of the Personal CFO' },
      { type: 'paragraph', text: 'Imagine an AI that sees you spending too much on Uber, automatically negotiates a lower internet bill on your behalf, and sweeps the savings into a high-yield account. This "Personal CFO" model is currently rolling out across major fintech platforms.' },
      { type: 'ul', items: [
        'Automated subscription cancellation',
        'Real-time tax loss harvesting optimization',
        'Dynamic credit limit requests based on spending'
      ]}
    ]
  },
  {
    id: '4',
    slug: 'top-10-fintech-trends-2026',
    title: 'Top 10 FinTech Trends Shaping 2026',
    excerpt: 'Explore the key technological and regulatory shifts that are defining the financial technology landscape this year.',
    category: 'News & Trends',
    author: 'David Chen',
    date: 'July 05, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200',
    imageAlt: 'Data charts and graphs on a modern display',
    featured: true,
    content: [
      { type: 'paragraph', text: 'The FinTech landscape is evolving at a breakneck pace. As we navigate through 2026, several key trends have emerged from the hype cycle into practical, mainstream application.' },
      { type: 'h2', text: '1. Embedded Finance Everywhere' },
      { type: 'paragraph', text: 'Non-financial companies are increasingly offering financial products. Whether it\'s a ride-sharing app offering bank accounts to drivers or a fitness app offering insurance, embedded finance is expected to reach a $7 trillion market cap by 2030.' },
      { type: 'ad' },
      { type: 'h2', text: '2. Central Bank Digital Currencies (CBDCs)' },
      { type: 'paragraph', text: 'With several major economies launching digital versions of their fiat currencies, the cross-border payment landscape is being radically disrupted, threatening traditional SWIFT transfers with instant, low-cost settlements.' },
      { type: 'h2', text: '3. Identity Portability' },
      { type: 'paragraph', text: 'Instead of passing KYC (Know Your Customer) checks at every new bank or exchange, users are adopting blockchain-based digital identities that they can carry seamlessly across the Web3 and traditional finance ecosystems.' }
    ]
  },
  {
    id: '5',
    slug: 'beginners-guide-open-banking',
    title: 'A Beginner’s Guide to Open Banking',
    excerpt: 'What is open banking, and how does securely sharing your financial data benefit you? Learn the basics of the open finance revolution.',
    category: 'Guides & Tutorials',
    author: 'Sarah Jenkins',
    date: 'June 28, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&q=80&w=1200',
    imageAlt: 'Smartphone with banking app and security locks',
    featured: false,
    content: [
      { type: 'paragraph', text: 'You may have noticed apps asking you to "link your bank account" via services like Plaid. This is Open Banking in action—a system that provides third-party financial service providers open access to consumer banking, transaction, and other financial data through APIs.' },
      { type: 'h2', text: 'Why Should You Care?' },
      { type: 'paragraph', text: 'Historically, your financial data was locked inside your specific bank. Open banking forces banks to let YOU own your data. If you want to use a third-party budgeting app, a new lending service, or an investment aggregator, you can securely grant them read-only access to your bank data.' },
      { type: 'ad' },
      { type: 'h3', text: 'Security First' },
      { type: 'paragraph', text: 'It sounds scary to share bank data, but it is actually safer than the old methods. Instead of screen-scraping (giving an app your username and password), Open Banking uses tokenized APIs. The app never sees your login credentials, and you can revoke access instantly from your bank\'s dashboard.' }
    ]
  },
  {
    id: '6',
    slug: 'how-to-automate-investments',
    title: 'How to Automate Your Investments for Passive Growth',
    excerpt: 'Stop trying to time the market. Set up an automated investment pipeline that builds wealth while you sleep.',
    category: 'Guides & Tutorials',
    author: 'Michael Chang',
    date: 'June 20, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=1200',
    imageAlt: 'Coins stacked in ascending order representing growth',
    featured: false,
    content: [
      { type: 'paragraph', text: 'The most successful retail investors are often the most bored. By automating your investments, you remove the emotional anxiety of market dips and the friction of manually transferring funds.' },
      { type: 'h2', text: 'Step 1: The Foundation' },
      { type: 'paragraph', text: 'Before investing, automate a transfer into a high-yield savings account for your emergency fund. Set your payroll to deposit 10% directly into this account before it even hits your checking.' },
      { type: 'ad' },
      { type: 'h2', text: 'Step 2: Dollar-Cost Averaging (DCA)' },
      { type: 'paragraph', text: 'Set up a recurring weekly or monthly purchase in your brokerage account. Buying a fixed dollar amount of broad-market index funds (like the S&P 500) ensures you buy more shares when prices are low and fewer when they are high.' },
      { type: 'affiliate', text: 'Open an Automated Portfolio with Betterment', link: '#', disclaimer: 'FinTec.Space is a Betterment affiliate partner.' }
    ]
  },
  {
    id: '7',
    slug: 'future-of-crypto-regulation',
    title: 'The Future of Crypto Regulation in Global Markets',
    excerpt: 'With new frameworks rolling out in the US, EU, and Asia, what does the regulatory landscape mean for crypto investors in 2026?',
    category: 'News & Trends',
    author: 'David Chen',
    date: 'June 15, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1621504450181-5d156f828f16?auto=format&fit=crop&q=80&w=1200',
    imageAlt: 'Bitcoin and gavel representing crypto law',
    featured: false,
    content: [
      { type: 'paragraph', text: 'The Wild West days of cryptocurrency are officially over. In 2026, comprehensive regulatory frameworks like MiCA in the EU and updated SEC guidelines in the US have fundamentally changed how digital assets are traded.' },
      { type: 'h2', text: 'The Death of Anonymous Exchanges' },
      { type: 'paragraph', text: 'Global implementation of the FATF Travel Rule means that non-custodial wallets and decentralized exchanges are facing intense scrutiny, while centralized exchanges operate more like traditional banks than ever before.' },
      { type: 'ad' }
    ]
  },
  {
    id: '8',
    slug: 'choosing-high-yield-savings-account',
    title: 'Choosing the Right High-Yield Savings Account (HYSA)',
    excerpt: 'Not all HYSAs are created equal. Discover how to evaluate APY, hidden fees, and withdrawal limits.',
    category: 'Reviews & Comparisons',
    author: 'Elena Rostova',
    date: 'June 10, 2026',
    imageUrl: 'https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?auto=format&fit=crop&q=80&w=1200',
    imageAlt: 'Piggy bank on top of dollar bills',
    featured: false,
    content: [
      { type: 'paragraph', text: 'As central banks adjusted rates through 2025 and 2026, High-Yield Savings Accounts remain one of the best risk-free places to park your cash. But with so many neobanks offering promotional rates, how do you choose?' },
      { type: 'h2', text: 'Look Beyond the APY' },
      { type: 'paragraph', text: 'A bank offering a 5.5% APY might seem attractive, but read the fine print. Often, this rate only applies up to a certain balance limit (e.g., $10,000), after which it drops significantly. Furthermore, some banks require a certain number of debit card transactions per month to unlock the high rate.' },
      { type: 'ul', items: [
        'Check FDIC or NCUA insurance limits (standard is $250k).',
        'Verify if the rate is promotional (drops after 3 months).',
        'Look for hidden monthly maintenance fees.'
      ]},
      { type: 'ad' }
    ]
  }
];
