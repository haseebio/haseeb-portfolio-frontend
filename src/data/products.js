// src/data/products.js
// The three products I build and run. Every name, tagline, number and feature below was read
// from the live sites on Nov 27, 2026 (TrueHomeCalc hero and guide counts verified Nov 26, 2026).
// Do not add a fact here that is not on the live site: no traffic, users, revenue or rankings.

export const PROMO_INSTAGRAM_URL = 'https://www.instagram.com/legit.softwares/';

export const products = [
  {
    id: 'localnodeops',
    name: 'localnodeops.com',
    url: 'https://localnodeops.com',
    tagline: 'Know what your hardware can actually run.',
    tags: ['Astro', 'Tailwind CSS', 'Vercel', 'Hugging Face API'],
    preview: { stack: ['Astro', 'Tailwind CSS', 'Vercel', 'Hugging Face API'], status: 'Live', role: 'Personal project' },
    cardLine: 'A free VRAM calculator and GPU Matchmaker for local AI. No sign-up.',
    status: 'Live',
    live: true,
    cta: 'Visit localnodeops.com →',
    schema: { type: 'WebApplication', category: 'DeveloperApplication' },
    what: [
      'A free VRAM calculator and GPU Matchmaker for local AI. Both tools run in the browser, with no sign-up, no account and no email wall.',
      'The weights in every calculation are real file sizes: exact .gguf sizes come straight from Hugging Face for the 21 synced models.',
    ],
    steps: [
      'Open the GPU Matchmaker and ask "Which models fit my GPU?" The live example uses a 24 GB GPU, 32 GB RAM and 8K context.',
      'Or open the VRAM Calculator and ask "How much VRAM does a model need?" The live example uses Meta-Llama-3.1-8B-Instruct, Q4_K_M, 8K context and llama.cpp.',
      'Read the result. The formula is public: Total VRAM = (weights + KV cache) x 1.10. Weights are exact where the file is synced. The KV cache is always an estimate.',
    ],
    benefits: [
      'Free, with no sign-up, no account and no email wall',
      'Both tools run in the browser',
      'Weights come from real .gguf file sizes on Hugging Face',
      'Public formula, so the math can be checked',
      'Every figure is tagged Verified, Community-reported or Estimated',
      '14 guides on quantization, VRAM budgeting and diagnosing local-inference errors',
    ],
    market: [
      'It answers "will this local LLM run on my hardware?" before the download, for people with consumer or prosumer hardware.',
      'The positioning is honesty first: labelled figures, a public formula and no sign-up.',
    ],
    numbersIntro:
      'Every figure on the site is tagged Verified, Community-reported or Estimated. Right now every hardware card is estimated, and none has been reproduced on LocalNodeOps hardware yet.',
    numbers: [
      { text: 'GPU Matchmaker example: 18 of 19 models run fully on a 24 GB GPU, 1 more needs CPU offload and 0 do not fit, at 32 GB RAM and 8K context.', est: true },
      { text: 'VRAM Calculator example: Meta-Llama-3.1-8B-Instruct, Q4_K_M, 8K context, llama.cpp needs 6.1 GB of total VRAM. It fits 8, 12, 16, 24 and 32 GB cards.', est: true },
      { text: 'RTX 4090 24GB: 40 tokens/sec (Qwen3 32B, Q4_K). 32B Q4 at 8K: 22.5 GB, fits. 70B Q4 at 8K: 46.3 GB, over 24 GB.', est: true },
      { text: 'RTX 4060 Ti 16GB: 34 tokens/sec ceiling (Llama 3.1 8B, Q8_0).', est: true },
      { text: 'Mac Mini M4 16GB: 24 tokens/sec ceiling (Llama 3.1 8B, Q4_K_M). Only about 12 GB of the 16 GB is usable by the GPU.', est: true },
      { text: 'RTX 5090 32GB: 61 tokens/sec (Qwen3 32B, Q4_K_M). 32B Q4 at 8K: 22.5 GB, fits. 70B Q4 at 8K: 46.3 GB, over 32 GB.', est: true },
      { text: '21 synced models with exact .gguf file sizes, and 14 guides.' },
    ],
    notes: [
      'Affiliate disclosure, in the site\'s own words: "we may earn a commission if you buy or sign up through these links, at no extra cost to you. It never affects the VRAM math."',
    ],
  },
  {
    id: 'truehomecalc',
    name: 'truehomecalc.com',
    url: 'https://truehomecalc.com',
    tagline: 'Know your true home payment before you buy.',
    tags: ['Calculators', 'Cloudflare Pages', 'Free'],
    preview: { price: '$0', sign_up: 'none', hosting: 'Cloudflare Pages', status: 'Live' },
    cardLine: 'Free US homebuyer calculators. Every result shows its formula.',
    status: 'Live',
    live: true,
    cta: 'Visit truehomecalc.com →',
    schema: { type: 'WebApplication', category: 'FinanceApplication' },
    what: [
      'Free US homebuyer calculators. "Compare your options with your own numbers and see the formula behind every result."',
      'There is no sign-up. The homepage example shows a true monthly payment: $1,690 principal & interest + $400 property tax + $150 insurance = $2,240 a month.',
    ],
    steps: [
      'Pick one of the six calculators.',
      'Enter your own numbers. Each calculator starts from a default example.',
      'Compare your options and read the formula behind every result.',
    ],
    benefits: [
      'Free, with no sign-up',
      'Every result shows its formula',
      'Plain-HTML tables and formulas under every calculator',
      'Six calculators for buyers, sellers and investors',
      '12 guides on the /guides page',
    ],
    market: [
      'It is for US homebuyers: first-time buyers, move-up buyers, sellers and investors who want their true monthly payment, not just principal & interest, before they buy.',
      'It is built to be cited by AI answers, with plain-HTML tables and formulas under every calculator, JSON-LD and an AI Summary Box. It is hosted on Cloudflare Pages.',
    ],
    numbersIntro:
      'These are the default examples on the live site. They assume a $400,000 home, 20% down and a 7% rate for the buyer tools; a $400,000 sale for the seller net sheet; a $200,000 purchase with a $280,000 ARV for BRRRR; and $8,000 monthly income for the affordability calculator.',
    numbers: [
      { text: 'How Much House Can I Afford: "Find the home price you can afford from your income, debts, down payment and rate, using the 28/36 rule of thumb." Default example: $334,020 home price on $8,000 a month income, $80,000 down.' },
      { text: 'Rent vs Buy Break-Even: "Find the month buying becomes cheaper than renting, and compare total cost over 5 and 10 years." Default example: $2,128.97 a month mortgage vs $2,000.00 rent.' },
      { text: '2-1 Buydown vs Price Cut vs Recast: "Spend one seller credit three ways and compare a 2-1 buydown, a price cut, and a recast." Default example: $1,717.83 a month in Year 1 with a 2-1 buydown, against $2,128.97 at the full rate.' },
      { text: 'Property Tax Reset: "See how your property tax and escrow payment can jump in Year 2 after you buy, for Texas, Florida, California, Michigan and Illinois." Default example: $33.33 added to your monthly tax by each 1 mill (Texas example).' },
      { text: 'Seller Net Sheet: "See how much you keep when you sell your house, after your mortgage payoff, commission, closing costs and more." Default example: $51,000 kept from a $400,000 sale with a $320,000 payoff and 6% commission.' },
      { text: 'BRRRR Cash Flow: "Buy, Rehab, Rent, Refinance, Repeat: see the cash left in the deal and the monthly cash flow after the refinance." Default example: $227.86 a month in cash flow after the refinance on a $200,000 rental with $2,500 rent.' },
    ],
    notes: [],
  },
  {
    id: 'mapleadx',
    name: 'MapLeadX',
    url: 'https://maps-lead-extractor.pages.dev',
    tagline: 'Google Maps lead extractor with filters',
    tags: ['Chrome extension', 'Free'],
    preview: { type: 'Chrome extension', price: '$0', browser: 'Chrome, Chromium-based', status: 'Coming soon to the Chrome Web Store' },
    cardLine: 'A free Chrome extension that filters Google Maps results and exports a clean CSV.',
    status: 'Coming soon to the Chrome Web Store',
    live: false,
    cta: 'Visit the MapLeadX site →',
    schema: { type: 'SoftwareApplication', category: 'BusinessApplication', os: 'Chrome, Chromium-based browsers' },
    what: [
      'A free Chrome extension. "Search on Google Maps, filter by reviews, rating and website, and export a clean CSV of business names, phones and addresses. No spreadsheets full of junk."',
      '"Works in Chrome. Results stay in your browser."',
    ],
    steps: [
      'Search on Maps: enter a business type and a place, for example dentists in Lahore.',
      'Set filters and fields: choose what to keep and which columns you want in the file.',
      'Scan and export: matches are outlined on the map list. Export a CSV or copy it into Sheets.',
    ],
    benefits: [
      'Filter before you export: set a minimum and maximum for rating and reviews, and keep only businesses with or without a website.',
      'Pick your own columns: business name, category, rating, reviews, address, phone, website, Maps link and search query.',
      'Checkpoints: simple yes/no columns such as has website, has phone, social page only, under 10 reviews and rating under 4.5.',
      'Clean, consistent data: sponsored listings and duplicates are skipped, icons are removed, phone numbers share one format and gaps are marked null.',
      'Refresh and Undo: change a filter and press Refresh to re-apply it to loaded results. Undo brings the previous filter back. Nothing is scanned twice.',
      'CSV or straight to Sheets: download a CSV, or copy and paste into Google Sheets or Excel with a bold header row.',
    ],
    market: [
      'It is for freelancers, agencies and salespeople who build lead lists of local businesses from Google Maps.',
      'It is the same workflow I use for my own small-business outreach: finding businesses with no website and a public phone number.',
    ],
    numbersIntro: 'The only numbers on the live site are the price and the checkpoint examples above.',
    numbers: [
      { text: 'Price: $0.' },
      { text: 'Checkpoint examples: under 10 reviews, and rating under 4.5.' },
    ],
    notes: [
      'Free terms, from the site FAQ: "Yes. You can use it for free today. If paid plans are added later, the free version will stay clearly labeled and we will say so here first."',
      'Data it collects: what each listing shows, which is business name, category, rating, number of reviews, address, phone number and website. It also collects the Google Maps link and search query if selected.',
      'Privacy: "It does not find email addresses." The extension reads the Google Maps page you have open, and your results stay in your browser until you export or copy them.',
      'How many results: "Google Maps decides how many results one search can show. For bigger lists, search narrower combinations such as a category plus a neighborhood, then export each one."',
      'Works in Google Chrome, and in other Chromium-based browsers that can install Chrome extensions.',
      'Legal, from the site FAQ: "Business listings are public, but laws on outreach and the terms of the services you use vary by country. You are responsible for how you use the data. This is not legal advice."',
    ],
  },
];