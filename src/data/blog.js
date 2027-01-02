// src/data/blog.js
// Real posts only — each one is a case-study writeup of an actual project,
// using facts already documented elsewhere (see data/portfolio.js). No invented events,
// no fabricated stats, no first-hand claims beyond what's actually documented.
//
// body block types:
//   { type: 'p',    text }              — paragraph. Supports [label](url) inline links —
//                                          internal (starts with /) or external, rendered via RichText.
//   { type: 'h',    text }              — H2 subheading
//   { type: 'h3',   text }              — H3 subheading (nested under the preceding H2)
//   { type: 'code', code, language }    — code block with copy button
//   { type: 'list', items }             — bullet list (items support the same [label](url) syntax)
//
// post-level fields:
//   primaryKeyword, secondaryKeywords   — keyword targets, tracked here for the content calendar,
//                                          not injected as a meta keywords tag (Google ignores it)
//   seoTitle, metaDescription          — optional; the <title> tag (under ~60 chars) and meta description (under ~155)
//   faq                                 — [{ q, a }], rendered as its own section + FAQPage schema

export const blogPosts = [
  {
    slug: 'pandas-for-beginners-telco-churn-analysis',
    title: 'pandas for Beginners: How I Analysed 200 Customers Without Excel',
    seoTitle: 'pandas for Beginners: Analysing 200 Customers',
    metaDescription:
      'A beginner walk-through of pandas with real code: load a CSV, group customers, compare churn rates and chart the result.',
    excerpt:
      'How I used pandas and Matplotlib to analyse 200 telco customers, with the real code, the mistake to avoid and honest limits.',
    date: '2027-01-02',
    readTime: '7 min read',
    tags: ['Data Analytics', 'pandas', 'Python'],
    primaryKeyword: 'pandas for beginners',
    secondaryKeywords: ['pandas', 'Matplotlib', 'churn rate', 'groupby', 'haseebio', 'Haseeb dev', 'Jupyter'],
    body: [
      {
        type: 'p',
        text: `pandas lets you load a CSV, group customers and compare churn rates in a few lines of Python. I used it to analyse 200 telco customers without Excel. This post walks through the real code from my project, one step at a time.`,
      },
      {
        type: 'p',
        text: `I'm Muhammad Haseeb Ur Rehman, known online as haseebio and Haseeb dev, a full stack developer in Pakistan. I learned this after web development, so this is a beginner's guide to the workflow.`,
      },
      {
        type: 'p',
        text: `By the end, you'll know the basic pandas workflow and the one mistake I almost made.`,
      },
      { type: 'h', text: 'Why pandas and not Excel' },
      {
        type: 'p',
        text: `Excel is fine for a quick look. With pandas, the whole analysis is code that you can rerun, test and share. If the data changes, you run it again and get the new answer.`,
      },
      {
        type: 'p',
        text: `The project is on [GitHub](https://github.com/haseebio/telco-churn-analysis). The dataset is a sample CSV of 200 customers, so it is learning data and not a real company's.`,
      },
      { type: 'h', text: 'Step 1: load the data' },
      {
        type: 'p',
        text: `First I read the CSV into a table, which pandas calls a DataFrame. I also check that the columns I need are there. If one is missing, the code stops with a clear error instead of giving a wrong answer later.`,
      },
      {
        type: 'code',
        language: 'python',
        code: "def load_customers(path=\"data/telco_sample_data.csv\"):\n    \"\"\"Read the CSV and fail loudly if the expected columns are missing.\"\"\"\n    df = pd.read_csv(path)\n    missing = [c for c in REQUIRED_COLUMNS if c not in df.columns]\n    if missing:\n        raise ValueError(f\"Missing columns: {missing}\")\n    return df\n",
      },
      {
        type: 'p',
        text: `Here, pd.read_csv loads the file. The list comprehension finds any required column that is missing. If the list is not empty, the function raises an error.`,
      },
      { type: 'h', text: 'Step 2: prepare the data' },
      {
        type: 'p',
        text: `Raw data is rarely ready to analyse. My churn column says Yes or No, which is awkward to count. So I add a True or False column called churned. Then I split tenure into groups.`,
      },
      {
        type: 'code',
        language: 'python',
        code: "import pandas as pd\n\n\ndef prepare(df):\n    \"\"\"Return a copy with analysis-friendly columns added.\n\n    - churned: True/False version of the Yes/No churn label.\n    - TenureGroup: tenure bucket, because churn risk changes with age\n      of the account, not smoothly month by month.\n    \"\"\"\n    out = df.copy()\n    out[\"churned\"] = out[\"Churn\"].eq(\"Yes\")\n    out[\"TenureGroup\"] = pd.cut(\n        out[\"TenureMonths\"],\n        bins=[-1, 12, 24, 36, 48, 72],\n        labels=[\"0-12\", \"13-24\", \"25-36\", \"37-48\", \"49-72\"],\n    )\n    return out\n",
      },
      {
        type: 'p',
        text: `The eq("Yes") line turns Yes into True. Then pd.cut sorts each customer's tenure into a group: 0-12 months, 13-24, and so on. I work on a copy, so the original data stays untouched.`,
      },
      { type: 'h', text: 'Step 3: group by contract' },
      {
        type: 'p',
        text: `Now for the question. Do some customers leave more than others? groupby splits the table by a column and calculates numbers for each group.`,
      },
      {
        type: 'code',
        language: 'python',
        code: "def churn_by(df, column):\n    \"\"\"Churn count and rate for each value of a column.\n\n    Rate matters more than count: a big group naturally has more\n    churned customers even when its risk is low.\n    \"\"\"\n    table = df.groupby(column, observed=True)[\"churned\"].agg([\"count\", \"sum\", \"mean\"])\n    table[\"churn_rate_%\"] = (table[\"mean\"] * 100).round(1)\n    return table[[\"count\", \"sum\", \"churn_rate_%\"]]\n",
      },
      {
        type: 'p',
        text: `For each group, this gives the number of customers, the number who churned, and the churn rate. The rate is the average of the True or False column, multiplied by 100.`,
      },
      {
        type: 'code',
        language: 'python',
        code: "from src.load_data import load_customers\nfrom src.clean_data import prepare\nfrom src.analysis import churn_by\n\ndf = prepare(load_customers())\nchurn_by(df, \"Contract\")\nchurn_by(df, \"TenureGroup\")\n",
      },
      {
        type: 'p',
        text: `Running it on the contract column gave the clearest pattern. Month-to-month customers churned at 53.4% (63 of 118 customers). Two-year customers churned at 8.6%. Across all 200 customers, 74 churned, which is 37.0%.`,
      },
      { type: 'h', text: 'The mistake I almost made: rate versus count' },
      {
        type: 'p',
        text: `A count tells you how many customers left. A rate tells you what share of a group left. They can point in different directions.`,
      },
      {
        type: 'p',
        text: `A big group will usually have more leavers, even when its risk is low. So I compare groups by rate. The docstring in my function says the same thing.`,
      },
      { type: 'h', text: 'Step 4: the tenure finding' },
      {
        type: 'p',
        text: `I ran the same function on the tenure groups. Customers in their first 12 months churned at 51.7%, which is 15 of 29 customers. That is well above the overall 37.0%.`,
      },
      {
        type: 'p',
        text: `Month-to-month customers also made up 84.3% of the lost monthly revenue. Both findings are in [Why Month-to-Month Customers Leave First](/blog/why-month-to-month-customers-leave-first).`,
      },
      { type: 'h', text: 'Step 5: draw the chart' },
      {
        type: 'p',
        text: `A chart shows the gap faster than a table. I made one bar chart: churn rate by contract type. One chart, one message.`,
      },
      {
        type: 'code',
        language: 'python',
        code: "import matplotlib\nmatplotlib.use(\"Agg\")  # save to file, no display needed\nimport matplotlib.pyplot as plt\n\n\ndef churn_by_contract_chart(table, path=\"charts/churn_by_contract.png\"):\n    \"\"\"Bar chart: churn rate by contract type (the strongest signal).\"\"\"\n    fig, ax = plt.subplots(figsize=(7, 4))\n    table[\"churn_rate_%\"].plot(kind=\"bar\", ax=ax, color=\"#C7381A\")\n    ax.set_ylabel(\"Churn rate (%)\")\n    ax.set_xlabel(\"Contract\")\n    ax.set_title(\"Month-to-month customers churn far more\")\n    plt.tight_layout()\n    fig.savefig(path, dpi=150)\n    plt.close(fig)\n    return path\n",
      },
      {
        type: 'p',
        text: `This is a Matplotlib bar chart, drawn through pandas. The Agg line tells Matplotlib to save to a file instead of opening a window. Seaborn is in the project's requirements, but this one chart did not need it.`,
      },
      { type: 'h', text: 'What I learned' },
      {
        type: 'list',
        items: [
          'Ask a business question first, then write code.',
          'Compare rates, not raw counts.',
          'Check the data before you trust it.',
          'Split the code into small parts, so each one is easy to test.',
          'Turn the numbers into one clear recommendation.',
        ],
      },
      { type: 'h', text: 'Limits' },
      {
        type: 'p',
        text: `This is a learning project. It uses a sample of 200 rows, so it says little about any real telecom company. The result is also a correlation, not a cause. The data shows a pattern, but it does not prove why customers leave.`,
      },
      { type: 'h', text: 'Next step: machine learning' },
      {
        type: 'p',
        text: `This project only describes the past. It has no predictive model. Next I want to learn machine learning, to predict which customers might leave. If you are new to this field, start with [What Is Data Analytics? How I Learned It With a Telco Churn Project](/blog/what-is-data-analytics).`,
      },
      { type: 'h', text: 'Next step' },
      {
        type: 'p',
        text: `Want help turning a spreadsheet into answers? Send me a short description through the [Contact page](/contact), and I'll reply with questions.`,
      },
      {
        type: 'p',
        text: `Also on this site: [What Is Data Analytics? How I Learned It With a Telco Churn Project](/blog/what-is-data-analytics), [Why Month-to-Month Customers Leave First](/blog/why-month-to-month-customers-leave-first), and the code on [GitHub](https://github.com/haseebio/telco-churn-analysis).`,
      },
    ],
    faq: [
      {
        q: 'Can I analyse data with pandas without Excel?',
        a: 'Yes. pandas loads a CSV, groups rows and calculates rates in Python. I analysed 200 customers this way.',
      },
      {
        q: 'What is the difference between churn rate and churn count?',
        a: 'Count is how many customers left. Rate is the share of a group that left. Compare groups by rate, because bigger groups have more leavers.',
      },
      {
        q: 'What does groupby do in pandas?',
        a: 'It splits a table by a column, such as contract type, and calculates numbers for each group.',
      },
      {
        q: 'Which chart library did you use?',
        a: 'Matplotlib, drawn through pandas. Seaborn is in the project\'s requirements, but the one chart did not need it.',
      },
      {
        q: 'Is the result a cause?',
        a: 'No. It is a correlation on 200 rows of sample data, so it shows a pattern and not a cause.',
      },
    ],
  },
  {
    slug: 'why-month-to-month-customers-leave-first',
    title: 'Why Month-to-Month Customers Leave First: Lessons From My Telco Churn Analysis',
    seoTitle: 'Why Month-to-Month Customers Leave First',
    metaDescription:
      'Month-to-month customers churned at 53.4% against 8.6% for two-year contracts in my telco churn analysis. Numbers, actions and limits.',
    excerpt:
      'What my 200-customer telco churn analysis showed about month-to-month contracts, lost revenue and first-year risk, with honest limits.',
    date: '2026-12-31',
    readTime: '4 min read',
    tags: ['Data Analytics', 'Churn Analysis', 'Python'],
    primaryKeyword: 'churn analysis',
    secondaryKeywords: ['month-to-month contracts', 'telco customer churn', 'haseebio', 'Haseeb dev', 'lost revenue'],
    body: [
      {
        type: 'p',
        text: `Month-to-month customers leave first. In my telco churn analysis of 200 customers, month-to-month contracts churned at 53.4%, while two-year contracts churned at 8.6%. Those same month-to-month customers also made up most of the lost revenue.`,
      },
      {
        type: 'p',
        text: `I'm Muhammad Haseeb Ur Rehman, known online as haseebio and Haseeb dev, a full stack developer in Pakistan learning data analytics. This post goes through what the churn analysis showed, what a business could do about it, and where the result stops.`,
      },
      {
        type: 'p',
        text: `By the end, you'll know how contract type relates to churn in this dataset, and why I do not call it a cause.`,
      },
      { type: 'h', text: 'The contract finding' },
      {
        type: 'p',
        text: `The dataset has 200 customers, and 37.0% of them churned. When I grouped customers by contract type, the gap was large.`,
      },
      {
        type: 'list',
        items: [
          'Month-to-month contracts: 53.4% churn.',
          'Two-year contracts: 8.6% churn.',
        ],
      },
      {
        type: 'p',
        text: `Month-to-month customers churned at roughly six times the rate of two-year customers. A customer on a month-to-month plan can leave at any time, and in this data, many did.`,
      },
      { type: 'h', text: 'The revenue side' },
      {
        type: 'p',
        text: `Churn rate is only half the story, because customers pay different amounts. So I also looked at lost monthly revenue.`,
      },
      {
        type: 'p',
        text: `84.3% of the lost monthly revenue came from month-to-month contracts. That makes this group both the most likely to leave and the largest source of lost revenue.`,
      },
      { type: 'h', text: 'The first-year risk' },
      {
        type: 'p',
        text: `Tenure showed a second pattern. Customers in their first year churned at 51.7%, which is higher than the overall rate of 37.0%.`,
      },
      { type: 'h', text: 'What a business could do' },
      {
        type: 'p',
        text: `These are ideas that follow from the pattern, not results I tested.`,
      },
      {
        type: 'list',
        items: [
          'Offer longer contracts, so fewer customers sit on the plan that is easiest to leave.',
          'Support new customers in their first year, since that is where the risk is highest.',
          'Watch month-to-month customers closely, because they carry most of the lost revenue.',
        ],
      },
      { type: 'h', text: 'Limits' },
      {
        type: 'p',
        text: `This is a learning project on sample data with only 200 customers, so it says little about any real telecom company. The result is also a correlation, not a cause. Month-to-month contracts go with higher churn, but this data does not prove why customers leave.`,
      },
      { type: 'h', text: 'See the code' },
      {
        type: 'p',
        text: `The notebook and charts are on [GitHub](https://github.com/haseebio/telco-churn-analysis). If you want the basics first, read [What Is Data Analytics? How I Learned It With a Telco Churn Project](/blog/what-is-data-analytics).`,
      },
      { type: 'h', text: 'Next step' },
      {
        type: 'p',
        text: `Have customer data and a question about who leaves? Send me a short description through the [Contact page](/contact), and I'll reply with questions.`,
      },
      {
        type: 'p',
        text: `Also on this site: [What Is Data Analytics? How I Learned It With a Telco Churn Project](/blog/what-is-data-analytics), the first post about this project, and [How I Built an AI Lead Qualification Platform for Real Estate](/blog/how-i-built-shownest), a case study of my own product.`,
      },
    ],
    faq: [
      {
        q: 'Why do month-to-month customers churn more?',
        a: 'In my 200-customer dataset, month-to-month contracts churned at 53.4% against 8.6% for two-year contracts. The data shows the pattern, not the reason, so it does not prove why.',
      },
      {
        q: 'How much revenue do month-to-month customers account for?',
        a: 'In this dataset, 84.3% of the lost monthly revenue came from month-to-month contracts.',
      },
      {
        q: 'What is the first-year churn risk?',
        a: 'Customers in their first year churned at 51.7% in this dataset.',
      },
      {
        q: 'Does this prove contracts cause churn?',
        a: 'No. It is a correlation on 200 rows of sample data, so it shows a pattern and not a cause.',
      },
      {
        q: 'Where is the code?',
        a: 'The notebook and charts are on GitHub at haseebio/telco-churn-analysis.',
      },
    ],
  },
  {
    slug: 'what-is-data-analytics',
    title: 'What Is Data Analytics? How I Learned It With a Telco Churn Project',
    seoTitle: 'What Is Data Analytics? Learning It With Churn Data',
    metaDescription:
      'What data analytics is in plain words, and how I learned it with pandas and a telco churn project. Real numbers, honest limits.',
    excerpt:
      'What data analytics is in plain words, and what a 200-customer telco churn project taught me about pandas, charts and honest limits.',
    date: '2026-12-30',
    readTime: '5 min read',
    tags: ['Data Analytics', 'Learning', 'Python'],
    primaryKeyword: 'data analytics',
    secondaryKeywords: ['haseebio', 'Haseeb dev', 'pandas', 'churn analysis', 'telco customer churn'],
    body: [
      {
        type: 'p',
        text: `Data analytics is turning raw data into an answer you can act on. I learned it by analysing telco customer churn with pandas, and found that month-to-month customers left far more often than two-year customers.`,
      },
      {
        type: 'p',
        text: `I'm Muhammad Haseeb Ur Rehman, known online as haseebio and Haseeb dev, a full stack developer in Pakistan. This post explains data analytics in plain words and shows what my project found, including its limits.`,
      },
      {
        type: 'p',
        text: `By the end, you'll know what data analytics is, how a churn analysis works, and why I do not call my result a cause.`,
      },
      { type: 'h', text: 'What data analytics is, in plain words' },
      {
        type: 'p',
        text: `Data analytics starts with a question and a table of data. You clean the table, group it, count things and draw charts until the answer is visible.`,
      },
      {
        type: 'p',
        text: `A business uses it to answer questions like which customers leave, which product sells, or where money is lost. The tools I used are Python, pandas, Matplotlib and Jupyter. Seaborn is in the project's requirements, but the chart uses Matplotlib.`,
      },
      { type: 'h', text: 'How I learned it after web development' },
      {
        type: 'p',
        text: `I came to this after web development, where I built features. Analytics asked for a different habit: instead of building a feature, I had to question a table.`,
      },
      {
        type: 'list',
        items: [
          'pandas to load and clean the data.',
          'Grouping to compare customers by contract type.',
          'Charts with Matplotlib to see the pattern. Seaborn is in the project\'s requirements, but this chart did not need it.',
        ],
      },
      { type: 'h', text: 'The problem I solved' },
      {
        type: 'p',
        text: `The question was simple: which telecom customers leave, and why? Leaving is called churn, and it matters because a lost customer is lost monthly revenue.`,
      },
      { type: 'h', text: 'What the numbers showed' },
      {
        type: 'p',
        text: `The dataset has 200 customers, and 37.0% of them churned. The split by contract type was the clear pattern.`,
      },
      {
        type: 'list',
        items: [
          'Month-to-month contracts: 53.4% churn.',
          'Two-year contracts: 8.6% churn.',
          '84.3% of the lost monthly revenue came from month-to-month contracts.',
        ],
      },
      {
        type: 'p',
        text: `The gap between the two contract types is large. That is the kind of finding a business could act on.`,
      },
      { type: 'h', text: 'What I learned' },
      {
        type: 'list',
        items: [
          'A simple group-by can answer a real business question.',
          'A chart makes a pattern obvious that a table hides.',
          'Say what the data shows, and stop there.',
        ],
      },
      { type: 'h', text: 'Limits' },
      {
        type: 'p',
        text: `This is a learning project. It uses 200 rows of sample data, so it says little about any real telecom company. And the result is a correlation, not a cause: month-to-month contracts go with higher churn, but this data does not prove why.`,
      },
      { type: 'h', text: 'Next step: machine learning' },
      {
        type: 'p',
        text: `Next I want to try machine learning on the same kind of data, to predict which customers might leave. I will build it as a separate project and publish its limits the same way.`,
      },
      { type: 'h', text: 'Try it' },
      {
        type: 'p',
        text: `The notebook and charts are on [GitHub](https://github.com/haseebio/telco-churn-analysis). You can also see it on my [Work page](/projects).`,
      },
      { type: 'h', text: 'Next step' },
      {
        type: 'p',
        text: `Have data and a question you want answered? Send me a short description through the [Contact page](/contact), and I'll reply with questions.`,
      },
      {
        type: 'p',
        text: `Also on this site: [How I Built an AI Lead Qualification Platform for Real Estate](/blog/how-i-built-shownest), another case study of my own product, and [Hackathon to Production: Rebuilding StackRadar](/blog/stackradar-hackathon-to-production), where I used scikit-learn for forecasting.`,
      },
    ],
    faq: [
      {
        q: 'What is data analytics?',
        a: 'Data analytics is turning raw data into an answer you can act on, by cleaning it, grouping it, counting and charting it.',
      },
      {
        q: 'What is churn analysis?',
        a: 'Churn analysis studies which customers leave and what they have in common. In my project, contract type was the clearest pattern.',
      },
      {
        q: 'What tools did you use?',
        a: 'Python, pandas, Matplotlib and Jupyter. Seaborn is listed in the project requirements, but the chart uses Matplotlib.',
      },
      {
        q: 'Does the churn result prove why customers leave?',
        a: 'No. It is a correlation on 200 rows of sample data, so it shows a pattern and not a cause.',
      },
    ],
  },
  {
    slug: 'how-i-built-shownest',
    title: 'How I Built an AI Lead Qualification Platform for Real Estate (ShowNest)',
    seoTitle: 'AI Lead Qualification for Real Estate: ShowNest',
    excerpt:
      'How I built ShowNest, an AI lead qualification platform for Dubai real-estate agents, with buyer chat, viewing booking and honest limits.',
    date: '2026-12-29',
    readTime: '5 min read',
    tags: ['Case Study', 'ShowNest', 'AI'],
    primaryKeyword: 'AI lead qualification',
    secondaryKeywords: ['real-estate agents', 'Dubai', 'viewing booking', 'AI buyer chat', 'agent dashboard'],
    body: [
      {
        type: 'p',
        text: `I built ShowNest to fix one problem for Dubai real-estate agents: buyer enquiries arrive at all hours, and nobody qualifies the buyer or books the viewing fast enough. It is an AI lead qualification platform with a buyer chat, listing search, viewing booking and a live agent dashboard.`,
      },
      {
        type: 'p',
        text: `I'm Muhammad Haseeb Ur Rehman, known as haseebio, a full stack developer in Pakistan. This case study covers what ShowNest does, how I checked it, and what is not connected yet.`,
      },
      {
        type: 'p',
        text: `By the end, you'll know what AI lead qualification needs, what I built, and which claims I refuse to make.`,
      },
      { type: 'h', text: 'The problem' },
      {
        type: 'p',
        text: `An agent can only answer so many messages. A buyer who writes at night often waits until morning, and by then they may have messaged another agent.`,
      },
      {
        type: 'p',
        text: `Slow replies are only half of it. Even a fast reply is wasted if nobody asks the buyer what they want, and nobody offers a viewing time.`,
      },
      { type: 'h', text: 'What AI lead qualification has to do' },
      {
        type: 'p',
        text: `Qualifying a lead means turning a vague message into something an agent can act on. For a property buyer, that comes down to a few jobs.`,
      },
      {
        type: 'list',
        items: [
          'Answer the buyer right away, at any hour.',
          'Find out what they are looking for.',
          'Match them to the agent\'s real listings.',
          'Book a viewing, so the lead becomes an appointment.',
          'Show the agent every lead in one place.',
        ],
      },
      { type: 'h', text: 'What ShowNest includes' },
      {
        type: 'list',
        items: [
          'AI buyer chat.',
          'Listing search over the agent\'s own listings.',
          'Viewing booking.',
          'A live agent dashboard.',
        ],
      },
      {
        type: 'p',
        text: `The stack is Next.js, Express, FastAPI, LangChain, PostgreSQL, Redis/Valkey, Socket.io, Gemini AI and Docker, deployed on Render. I built all of it alone, front to back.`,
      },
      { type: 'h', text: 'How I checked it' },
      {
        type: 'p',
        text: `I count what I can count. By a script count, ShowNest is 178 files and 24,428 lines, with 41 REST endpoints plus GraphQL, 15 pages and 13 database tables. It has 293 automated checks.`,
      },
      {
        type: 'p',
        text: `A live test on 25 December passed 50 of 52 checks, including a verified demo viewing booking. That is 2 short of a clean pass, and I report it that way.`,
      },
      { type: 'h', text: 'The decision I care about most: what I do not claim' },
      {
        type: 'p',
        text: `The idea starts from WhatsApp, where buyers already message agents. But WhatsApp sending needs a Meta token, and that is not connected yet. So I do not claim live WhatsApp replies.`,
      },
      {
        type: 'p',
        text: `What works today is the AI chat, the booking and the dashboard. The pilot with an agent has not started. I would rather say that than let someone assume more.`,
      },
      { type: 'h', text: 'Mistakes to avoid when building lead qualification' },
      {
        type: 'list',
        items: [
          'Letting the AI invent listings. Search the agent\'s real listings instead.',
          'Stopping at a chat. A qualified lead needs a booked viewing.',
          'Hiding leads inside the chat. The agent needs a dashboard.',
          'Claiming a channel works before it is connected.',
        ],
      },
      { type: 'h', text: 'What I would repeat on the next project' },
      {
        type: 'list',
        items: [
          'Count the build with a script instead of estimating.',
          'Run a live test, and publish the real score.',
          'Write down what is not connected before anyone asks.',
          'Keep the demo bookable, so people can try it.',
        ],
      },
      { type: 'h', text: 'Limits' },
      {
        type: 'p',
        text: `ShowNest is my own product, built solo. The pilot has not started, so I have no results from real agents to share. The numbers above describe the build and my tests, not business outcomes.`,
      },
      { type: 'h', text: 'Try it' },
      {
        type: 'p',
        text: `You can try the live app at [ShowNest](https://shownest-web.onrender.com) and read the code on [GitHub](https://github.com/haseebio/shownest). I also built [Night Desk](/projects), a demo of the same idea for clinics.`,
      },
      { type: 'h', text: 'Next step' },
      {
        type: 'p',
        text: `Want an AI chat that qualifies leads and books appointments for your business? Send me a short description through the [Contact page](/contact), and I'll reply with questions.`,
      },
      {
        type: 'p',
        text: `Also on this site: [How I Built a VRAM Calculator for Local LLMs](/blog/how-i-built-localnodeops), another case study of my own product, [AI Engineer in Pakistan](/blog/ai-engineer-in-pakistan), on AI agents and automation, and [Why I Put a Hard Budget Cap on Every AI Call](/blog/hard-budget-cap-on-every-ai-call), on controlling AI cost.`,
      },
    ],
    faq: [
      {
        q: 'What is AI lead qualification?',
        a: 'It is using AI to answer a new enquiry, find out what the buyer wants, and decide how to follow up. In ShowNest, the AI chat does that and then books a viewing.',
      },
      {
        q: 'What does ShowNest do?',
        a: 'It is a platform for Dubai real-estate agents. It has an AI buyer chat, listing search over the agent\'s listings, viewing booking and a live agent dashboard.',
      },
      {
        q: 'Does ShowNest reply on WhatsApp?',
        a: 'Not yet. WhatsApp sending needs a Meta token, and it is not connected. What works today is the AI chat, the booking and the dashboard.',
      },
      {
        q: 'Is ShowNest tested?',
        a: 'Yes. It has 293 automated checks, and a live test on 25 December passed 50 of 52 checks, including a verified demo viewing booking.',
      },
      {
        q: 'Can I try ShowNest?',
        a: 'Yes. The live app is at shownest-web.onrender.com, and the code is on GitHub. The pilot with an agent has not started yet.',
      },
    ],
  },
  {
    slug: 'how-i-built-localnodeops',
    title: 'How I Built a VRAM Calculator for Local LLMs (LocalNodeOps)',
    seoTitle: 'How I Built a VRAM Calculator for Local LLMs',
    excerpt:
      'How I built LocalNodeOps, a free VRAM calculator for local LLMs, with real GGUF file sizes, a public formula and honest Estimated labels.',
    date: '2026-12-27',
    readTime: '5 min read',
    tags: ['Case Study', 'LocalNodeOps', 'Local AI'],
    primaryKeyword: 'VRAM calculator',
    secondaryKeywords: ['local LLM', 'GPU Matchmaker', 'GGUF file sizes', 'KV cache', 'Hugging Face API'],
    body: [
      {
        type: 'p',
        text: `I built LocalNodeOps to answer one question before you download a model: will this local LLM run on my hardware? It is a free VRAM calculator and GPU Matchmaker. The weights in every calculation are real GGUF file sizes, and every figure is labelled Verified, Community-reported or Estimated.`,
      },
      {
        type: 'p',
        text: `I'm Muhammad Haseeb Ur Rehman, known as haseebio, a full stack developer in Pakistan. This case study shows how I built it, and what I won't claim about it.`,
      },
      {
        type: 'p',
        text: `By the end, you'll know how a VRAM calculator works, the formula behind mine, and how I handled the numbers I couldn't verify.`,
      },
      { type: 'h', text: 'The problem' },
      {
        type: 'p',
        text: `Running a local LLM starts with guessing. Model pages list parameter counts, not what fits in your GPU memory. People download a multi-gigabyte file, load it, and find out it does not fit.`,
      },
      {
        type: 'p',
        text: `I wanted the answer before the download. That meant a VRAM calculator built on the real size of the file, not on a rough rule of thumb.`,
      },
      { type: 'h', text: 'What a VRAM calculator has to account for' },
      {
        type: 'p',
        text: `A useful VRAM calculator for a local LLM has to cover four things, not one.`,
      },
      {
        type: 'list',
        items: [
          'Weights: the model file itself. For GGUF models this is the actual file size at the chosen quantization.',
          'KV cache: memory the model uses to remember the conversation. It grows with context length.',
          'Quantization: lower-bit versions such as Q4_K_M shrink the weights, with some quality trade-off.',
          'CPU offload: layers that do not fit in VRAM can run from system RAM, at a speed cost.',
        ],
      },
      { type: 'h', text: 'How I built it' },
      {
        type: 'p',
        text: `LocalNodeOps is a static site, so it loads fast and needs no backend. The calculator runs entirely in your browser, with no sign-up.`,
      },
      {
        type: 'list',
        items: [
          'Astro and Tailwind, deployed on Vercel.',
          'A Hugging Face API sync at build time, so model file sizes come from the real repositories.',
          'GPU Matchmaker: pick your GPU and see which models fit.',
          'VRAM Calculator: pick a model, quantization and context length and see the memory needed.',
          '21 synced models, with 14 guides alongside them.',
        ],
      },
      {
        type: 'p',
        text: `Syncing at build time matters. The numbers come from real GGUF file sizes, so I'm not typing them in by hand.`,
      },
      { type: 'h', text: 'The formula, in public' },
      {
        type: 'p',
        text: `I publish the formula instead of hiding it. Total VRAM = (weights + KV cache) × 1.10. The extra 10 percent is headroom for runtime overhead.`,
      },
      {
        type: 'p',
        text: `Example: Meta-Llama-3.1-8B-Instruct at Q4_K_M with an 8K context in llama.cpp comes to 6.1 GB. That is an estimate from the formula, not a benchmark.`,
      },
      { type: 'h', text: 'The decision I care about most: honest labels' },
      {
        type: 'p',
        text: `Every figure carries a label: Verified, Community-reported or Estimated. Most of mine are Estimated, and the site says so, with the wording Estimated — not yet benchmarked.`,
      },
      {
        type: 'p',
        text: `I have not reproduced any hardware card on my own hardware. So I do not claim to have. A calculator that sounds sure about numbers it never tested is worse than none.`,
      },
      { type: 'h', text: 'Mistakes to avoid when sizing a local LLM' },
      {
        type: 'list',
        items: [
          'Counting only the weights and forgetting the KV cache.',
          'Ignoring that a longer context window needs more memory.',
          'Assuming all your memory is usable. On a Mac Mini M4 with 16 GB, about 12 GB is usable for a model (an estimate).',
          'Treating an estimate as a benchmark.',
        ],
      },
      { type: 'h', text: 'What I would repeat on the next project' },
      {
        type: 'list',
        items: [
          'Publish the formula so people can check it.',
          'Use real data sources instead of typed-in numbers.',
          'Label what is verified and what is not.',
          'Keep the tool free and browser-only, with no sign-up.',
        ],
      },
      { type: 'h', text: 'Limits' },
      {
        type: 'p',
        text: `LocalNodeOps is a solo project. Most figures are estimates, not benchmarks. Some links on the site may earn me a commission if you buy through them, and that does not change the numbers shown.`,
      },
      { type: 'h', text: 'Try it' },
      {
        type: 'p',
        text: `You can use the calculator at [LocalNodeOps](https://localnodeops.com), which includes 14 guides. To see how it fits with my other products, visit [My Products](/products#localnodeops).`,
      },
      { type: 'h', text: 'Next step' },
      {
        type: 'p',
        text: `Want a tool like this, or another product built from a real problem? Send me a short description through the [Contact page](/contact), and I'll reply with questions.`,
      },
      {
        type: 'p',
        text: `Also on this site: [Software Development Workflow](/blog/how-i-build-software), on how I build my own products, [AI Engineer in Pakistan](/blog/ai-engineer-in-pakistan), on AI agents and automation, and [Why I Put a Hard Budget Cap on Every AI Call](/blog/hard-budget-cap-on-every-ai-call), on controlling AI cost.`,
      },
    ],
    faq: [
      {
        q: 'What is a VRAM calculator?',
        a: 'A tool that estimates how much GPU memory a model needs: the weights plus the KV cache, with some overhead. It tells you whether a local LLM fits before you download it.',
      },
      {
        q: 'How much VRAM does a local LLM need?',
        a: 'It depends on the model size, quantization and context length. My example: Meta-Llama-3.1-8B-Instruct at Q4_K_M, 8K context, comes to about 6.1 GB. That is an estimate, not a benchmark.',
      },
      {
        q: 'What is the KV cache?',
        a: 'Memory the model uses to keep track of the conversation so far. It grows as the context window grows, so a longer context needs more VRAM.',
      },
      {
        q: 'Are the figures benchmarked?',
        a: 'Not yet. Each figure is labelled Verified, Community-reported or Estimated, and most are Estimated. I have not reproduced any hardware card on my own hardware.',
      },
      {
        q: 'Is LocalNodeOps free?',
        a: 'Yes. The calculator is free and runs in your browser with no sign-up. Some links may earn a commission, which does not change the numbers.',
      },
    ],
  },
  {
    slug: 'how-i-build-software',
    title: 'Software Development Workflow: How I Build From Idea to Product',
    seoTitle: 'Software Development Workflow: Idea to Product',
    excerpt:
      'My software development workflow in five steps: idea, plan, build, AI and product. Real examples from products I built and run.',
    date: '2026-12-04',
    updated: '2026-12-27',
    readTime: '4 min read',
    tags: ['Workflow', 'Process', 'Building'],
    primaryKeyword: 'software development workflow',
    secondaryKeywords: [
      'how I build software',
      'full stack developer workflow',
      'idea to product',
      'solo developer workflow',
      'AI in software development',
    ],
    body: [
      {
        type: 'p',
        text: `My software development workflow has five steps: idea, plan, build, AI and product. I start from a real problem, plan before I write code, build the whole pipeline, add AI only where it removes real work, and ship something that is live.`,
      },
      {
        type: 'p',
        text: `I'm Muhammad Haseeb Ur Rehman, known as haseebio, a full stack developer in Pakistan. This page shows how I build software for my own products, with real examples.`,
      },
      {
        type: 'p',
        text: `By the end, you'll know how I go from idea to product, which rules I keep at every step, and where this workflow can go wrong.`,
      },
      { type: 'h', text: 'The five steps at a glance' },
      {
        type: 'list',
        items: [
          'Idea: a real problem worth solving.',
          'Plan: research and architecture before code.',
          'Build: interface, logic, data and API, wired together.',
          'AI: only where it removes real work, with cost and structure controlled from day one.',
          'Product: shipped and live, not a demo.',
        ],
      },
      {
        type: 'p',
        text: `This is my full stack developer workflow for my own products. The way I work with clients has more review points, and it is in [Web Development Process](/blog/web-development-process).`,
      },
      { type: 'h', text: 'My workflow, step by step' },
      { type: 'h3', text: '1. Idea' },
      {
        type: 'p',
        text: `I start with a real problem worth solving, not a technology looking for a use case.`,
      },
      {
        type: 'p',
        text: `LocalNodeOps started from one question: will this local LLM run on my hardware, before I download it? MapLeadX came from my own small-business outreach, where I look for businesses with no website and a public phone number.`,
      },
      { type: 'h3', text: '2. Plan' },
      {
        type: 'p',
        text: `I research what is actually needed and rough out the architecture before writing code. That means the pages, the data, the API and where each part will be hosted.`,
      },
      {
        type: 'p',
        text: `StackRadar shows why. It began as a hackathon entry, and I rebuilt it as a production split-stack app with a Python and FastAPI backend and a Next.js frontend. The story is in [Hackathon to Production: Rebuilding StackRadar](/blog/stackradar-hackathon-to-production).`,
      },
      { type: 'h3', text: '3. Build' },
      {
        type: 'p',
        text: `I build the interface, the logic, the data and the API that connects them, and I wire them together early. My main stack is React with Vite, Node and Express, and MongoDB, with Python and FastAPI or Next.js when a project needs them.`,
      },
      {
        type: 'p',
        text: `I build in small slices that I can test, so a problem shows up while it is still small.`,
      },
      { type: 'h3', text: '4. AI' },
      {
        type: 'p',
        text: `I use AI in software development only where it removes real work. Cost and structure are controlled from day one, not added after the first bill.`,
      },
      {
        type: 'p',
        text: `In TicketHandler, Gemini triages support tickets. The output follows a fixed JSON schema, and a server-side cap limits requests per minute and per day. Tickets over the cap wait for manual triage. The reasoning is in [Why I Put a Hard Budget Cap on Every AI Call](/blog/hard-budget-cap-on-every-ai-call).`,
      },
      { type: 'h3', text: '5. Product' },
      {
        type: 'p',
        text: `A project is not done until it is shipped and live, not a demo that stops after the pitch. localnodeops.com and truehomecalc.com are live. MapLeadX is not on the Chrome Web Store yet, so I call it coming soon, not live.`,
      },
      {
        type: 'p',
        text: `I also label what I haven't proven. Every hardware figure on localnodeops.com is tagged Estimated, because none has been reproduced on my hardware yet. You can open all three on the [Products page](/products).`,
      },
      { type: 'h', text: 'Rules I keep at every step' },
      {
        type: 'list',
        items: [
          'Simple interfaces: if a user needs a manual, the interface failed first.',
          'Reliable systems: rate limits, budget caps and error handling before feature count.',
          'Useful automation: AI where it removes real work, not because it is trendy.',
          'Constant experimentation: I rebuilt StackRadar from a hackathon entry into a production app.',
        ],
      },
      { type: 'h', text: 'Tools in my workflow' },
      {
        type: 'p',
        text: `Git and GitHub for version control, GitHub Actions for CI/CD, Docker Compose, and Vercel, Render and Netlify for hosting.`,
      },
      { type: 'h', text: 'Where this workflow goes wrong' },
      {
        type: 'list',
        items: [
          'Skipping the plan, so the architecture is decided by accident',
          'Adding AI because it is possible, not because it removes work',
          'Stopping at a demo and never shipping',
          'Presenting an estimate as a result',
        ],
      },
      {
        type: 'p',
        text: `A solo developer workflow has no second reviewer, so I build the checks into each step. I'm a self-taught developer and a computer science student. My products are solo-built, I don't claim traffic or users, and the proof is that you can open them.`,
      },
      { type: 'h', text: 'Next step' },
      {
        type: 'p',
        text: `If this software development workflow is how you want your project built, read how I work with clients in [Web Development Process](/blog/web-development-process). Then send me a short description through the [Contact page](/contact).`,
      },
      {
        type: 'p',
        text: `Also on this site: [Website Developer in Pakistan](/blog/website-developer-in-pakistan), on how I plan, design and build web apps, [AI Engineer in Pakistan](/blog/ai-engineer-in-pakistan), on AI agents and automation, and [Hire a Web Developer in Pakistan](/blog/hire-a-web-developer-in-pakistan), on services and how to contact me, and [How I Built a VRAM Calculator for Local LLMs](/blog/how-i-built-localnodeops), a case study of my own product.`,
      },
    ],
    faq: [
      {
        q: 'What is your software development workflow?',
        a: 'Five steps: idea, plan, build, AI and product. I start from a real problem, plan before code, build the whole pipeline, add AI only where it removes real work, and ship something live.',
      },
      {
        q: 'What do you do before writing code?',
        a: 'I research what is actually needed and rough out the architecture: the pages, the data, the API and the hosting.',
      },
      {
        q: 'When do you add AI to a project?',
        a: 'Only where it removes real work. Cost limits and a fixed output structure are part of the design from day one.',
      },
      {
        q: 'How do you decide a project is finished?',
        a: 'It is shipped and live, not a demo. If something is not live yet, I say so, like MapLeadX, which is coming soon.',
      },
      {
        q: 'Is this the same process you use for clients?',
        a: 'The client version has six steps with more review points. It is explained in the [Web Development Process](/blog/web-development-process) guide.',
      },
    ],
  },
  {
    slug: 'web-development-process',
    title: 'Web Development Process: How I Work With Clients Step by Step',
    seoTitle: 'Web Development Process: How I Work With Clients',
    excerpt:
      'My web development process in six steps: discovery, planning, design, build, quality checks and launch. See the standards I follow.',
    date: '2026-11-27',
    updated: '2026-12-04',
    readTime: '4 min read',
    tags: ['Process', 'Clients', 'Standards'],
    primaryKeyword: 'web development process',
    secondaryKeywords: [
      'website development process',
      'how a web developer works with clients',
      'web standards',
      'accessibility',
      'planning',
    ],
    body: [
      {
        type: 'p',
        text: `My web development process has six steps: discovery, planning, design, build, quality checks and launch. You talk to me directly at every step, you see working builds along the way, and nothing ships until it meets web standards.`,
      },
      {
        type: 'p',
        text: `I'm Muhammad Haseeb Ur Rehman, known as haseebio, a web developer in Pakistan. This page walks through each step of my website development process.`,
      },
      {
        type: 'p',
        text: `By the end, you'll know how a web developer works with clients when I'm the one building, how I handle complex projects, and which standards I don't break.`,
      },
      { type: 'h', text: 'What clients get' },
      {
        type: 'list',
        items: [
          'Direct contact: you talk to the person writing the code, not an account manager.',
          'A written plan: what will be built and in what order.',
          'Working builds on a real link, so you see progress and not only promises.',
          'Clear decisions with reasons, written down.',
          'A proper handover: the working product, plus what you need to run it.',
        ],
      },
      { type: 'h', text: 'The six steps' },
      { type: 'h3', text: '1. Discovery' },
      {
        type: 'p',
        text: `We agree the goal, the users and the constraints, and I write the answers down. From you, I need the goal, your audience and any examples you like.`,
      },
      { type: 'h3', text: '2. Planning and architecture' },
      {
        type: 'p',
        text: `Planning comes before code. I decide the pages, the data model, the API and the hosting. From you, I need a review of the plan, because a wrong assumption is cheapest to fix here.`,
      },
      { type: 'h3', text: '3. Design' },
      {
        type: 'p',
        text: `I design the flows and layouts first, with mobile in mind. From you, I need feedback before the heavy build starts, when changes cost the least.`,
      },
      { type: 'h3', text: '4. Build' },
      {
        type: 'p',
        text: `I build in small slices that can be reviewed and tested. From you, I need a look at the working builds as they appear.`,
      },
      { type: 'h3', text: '5. Quality checks' },
      {
        type: 'p',
        text: `Accessibility, performance, security and SEO are checked against the standards below before launch. From you, I need the final content and your approvals.`,
      },
      { type: 'h3', text: '6. Launch and handover' },
      {
        type: 'p',
        text: `I deploy, check the live site and hand it over. From you, I need your sign-off.`,
      },
      { type: 'h', text: 'How I handle complex projects' },
      {
        type: 'p',
        text: `I split the work into parts that can be tested on their own, and I start with the riskiest part. Decisions are written down, so nothing depends on memory.`,
      },
      {
        type: 'p',
        text: `In TicketHandler, the AI cost limits are a design rule, not an afterthought. I explain why in [Why I Put a Hard Budget Cap on Every AI Call](/blog/hard-budget-cap-on-every-ai-call).`,
      },
      { type: 'h', text: 'Standards I don’t break' },
      {
        type: 'list',
        items: [
          'Semantic HTML, so the page makes sense to browsers, search engines and screen readers.',
          'Accessibility to WCAG: keyboard use, readable contrast and readable text.',
          'Security basics: secure authentication, validated input and HTTPS.',
          'Performance: images sized and compressed, key pages checked against Core Web Vitals.',
          'SEO basics: titles, headings, a sitemap and structured data.',
        ],
      },
      {
        type: 'p',
        text: `I applied the same standards to this site. Its hero image is compressed and has fixed dimensions, which helps the page load without layout shifts.`,
      },
      { type: 'h', text: 'What changes after launch' },
      {
        type: 'p',
        text: `A site isn't finished on launch day. Before launch, we agree who updates what and how new requests are handled, so nobody is guessing later.`,
      },
      { type: 'h', text: 'Red flags when choosing a developer' },
      {
        type: 'list',
        items: [
          'No live projects or public code to look at',
          'No written plan',
          'A fixed price quoted without asking what you need',
          'No explanation for technical choices',
          'No way to see progress until the end',
        ],
      },
      { type: 'p', text: `You can check my answers on the [Projects page](/projects).` },
      { type: 'h', text: 'How long does it take?' },
      {
        type: 'p',
        text: `It depends on scope: the pages, the features and the integrations. I give an estimate after discovery, together with the plan, because an estimate without a scope isn't reliable.`,
      },
      { type: 'h', text: 'Next step' },
      {
        type: 'p',
        text: `Want this web development process on your project? Send me a short description of your project through the [Contact page](/contact), and I'll reply with questions.`,
      },
      {
        type: 'p',
        text: `Also on this site: [Website Developer in Pakistan](/blog/website-developer-in-pakistan), on how I plan, design and build web apps, [AI Engineer in Pakistan](/blog/ai-engineer-in-pakistan), on AI agents and automation, and [Hire a Web Developer in Pakistan](/blog/hire-a-web-developer-in-pakistan), on services and how to contact me, and [Software Development Workflow](/blog/how-i-build-software), on how I build my own products.`,
      },
    ],
    faq: [
      {
        q: 'What is your website development process?',
        a: 'Six steps: discovery, planning, design, build, quality checks and launch. You talk to me directly and see working builds along the way.',
      },
      {
        q: 'How do we communicate during a project?',
        a: 'Directly with me. We agree a channel and a response rhythm at the start, and decisions are written down.',
      },
      {
        q: 'What if requirements change?',
        a: 'I write down what changes and what it affects, then we decide together how to handle it.',
      },
      {
        q: 'Which standards do you follow?',
        a: 'Semantic HTML, WCAG accessibility, security basics, Core Web Vitals for performance and SEO basics.',
      },
      {
        q: 'Can you handle a complex project?',
        a: 'Yes. I split it into parts that can be tested on their own and start with the riskiest part.',
      },
      {
        q: 'How do I start?',
        a: 'Send a short description through the [contact page](/contact) or message me on [LinkedIn](https://www.linkedin.com/in/haseebio).',
      },
    ],
  },
  {
    slug: 'hire-a-web-developer-in-pakistan',
    title: 'Hire a Web Developer in Pakistan: Services and How to Contact Me',
    seoTitle: 'Hire a Web Developer in Pakistan: Services and Contact',
    excerpt:
      'Hire a web developer in Pakistan: web, software, automation and AI agent development. See what to send, how I work and how to contact me.',
    date: '2026-11-24',
    updated: '2026-12-04',
    readTime: '4 min read',
    tags: ['Services', 'Hiring', 'Contact'],
    primaryKeyword: 'hire a web developer in Pakistan',
    secondaryKeywords: [
      'web development services',
      'software development',
      'automation development',
      'AI agent development',
      'website developer',
    ],
    body: [
      {
        type: 'p',
        text: `If you want to hire a web developer in Pakistan, here is what I offer and how to reach me. I'm Muhammad Haseeb Ur Rehman, known as haseebio, a full stack developer in Lahore. I consider myself the best at the MERN stack.`,
      },
      {
        type: 'p',
        text: `I provide web development, software development, automation development and AI agent development, and I work remotely. Below you'll find my web development services, what to send in your first message, and my contact details.`,
      },
      {
        type: 'p',
        text: `By the end, you'll know which service fits your project and exactly how to start.`,
      },
      { type: 'h', text: 'Services at a glance' },
      {
        type: 'list',
        items: [
          'Web development: a responsive website or web app, designed and built. A good fit if you need a business site, portfolio or web product.',
          'Software development: a custom system such as an API, dashboard, admin panel or e-commerce flow. A good fit if your process doesn’t fit an off-the-shelf tool.',
          'Automation development: workflows that connect your apps and remove manual steps. A good fit if your team repeats the same task daily.',
          'AI agent development: an agent with one defined job, cost limits and a fallback. A good fit if you want AI inside a product or workflow.',
        ],
      },
      { type: 'p', text: `[See all services →](/services)` },
      { type: 'h', text: 'Which service do you need?' },
      {
        type: 'list',
        items: [
          'No site, or an outdated one: web development.',
          'Logins, dashboards, payments or an admin panel: software development.',
          'You copy data between tools by hand: automation development.',
          'You want AI to read, sort or decide something inside your product: AI agent development.',
          'You’re not sure: write to me, and we’ll work it out in the first reply.',
        ],
      },
      { type: 'h', text: 'Web development' },
      {
        type: 'p',
        text: `I plan, design and build websites and web apps with React, Next.js, Node.js and MongoDB. UI/UX is part of it: layouts, mobile behaviour and loading states are designed with the code.`,
      },
      {
        type: 'p',
        text: `See how I think about this in [Website Developer in Pakistan](/blog/website-developer-in-pakistan).`,
      },
      { type: 'h', text: 'Software development' },
      {
        type: 'p',
        text: `For systems that go beyond a website, I build the API, the database and the interface together: admin panels, dashboards and e-commerce flows. Tools I use include Express, MongoDB, PostgreSQL, Redis and Stripe.`,
      },
      { type: 'h', text: 'Automation development' },
      {
        type: 'p',
        text: `I connect tools through APIs, webhooks and n8n so repeated work runs by itself. Each automation has limits and logging, so a failure is visible.`,
      },
      { type: 'h', text: 'AI agent development' },
      {
        type: 'p',
        text: `I build agents that read an input, decide with a model such as Gemini or OpenAI, and take one defined action. Cost limits and a human fallback come with every agent.`,
      },
      {
        type: 'p',
        text: `More in [AI Engineer in Pakistan](/blog/ai-engineer-in-pakistan).`,
      },
      { type: 'h', text: 'What to include in your first message' },
      {
        type: 'list',
        items: [
          'What you want built, in two or three sentences',
          'Who will use it',
          'Links to any existing site, design or reference you like',
          'Any deadline that matters',
          'A budget range, if you have one',
          'How to reach you',
        ],
      },
      {
        type: 'p',
        text: `You don't need a technical brief. If something is unclear, I'll ask.`,
      },
      {
        type: 'p',
        text: `A short message is enough. Here is an illustrative example, not a real client: "I run a small shop and need a website where customers can browse products and place orders. I have a logo and a few photos. I'd like it live before the new season."`,
      },
      { type: 'h', text: 'What happens after you contact me' },
      {
        type: 'p',
        text: `I reply with questions. Then I send a scoped plan that says what will be built and in what order.`,
      },
      {
        type: 'p',
        text: `I give an estimate after that discovery step, because a price without a scope isn't reliable.`,
      },
      {
        type: 'p',
        text: `The whole process is in [Web Development Process](/blog/web-development-process).`,
      },
      { type: 'h', text: 'Working remotely' },
      {
        type: 'p',
        text: `Remote work is my default. I'm in Lahore, on Pakistan Standard Time, which is UTC+5. We agree on a channel and a response rhythm at the start, and decisions are written down so nothing depends on a call.`,
      },
      { type: 'h', text: 'How to contact me' },
      {
        type: 'list',
        items: [
          '[Contact page](/contact)',
          'Email: haseebur341@gmail.com',
          '[LinkedIn](https://www.linkedin.com/in/haseebio)',
          '[GitHub](https://github.com/haseebio)',
        ],
      },
      { type: 'h', text: 'Check before you hire' },
      {
        type: 'p',
        text: `You can verify my work before you write to me: the [Projects page](/projects) links every live project, and the source is on GitHub.`,
      },
      { type: 'h', text: 'Next step' },
      {
        type: 'p',
        text: `Ready to start? Send your first message through the [Contact page](/contact) or by email, and I'll reply with questions.`,
      },
      {
        type: 'p',
        text: `Also on this site: [Website Developer in Pakistan](/blog/website-developer-in-pakistan), [AI Engineer in Pakistan](/blog/ai-engineer-in-pakistan) and [Web Development Process](/blog/web-development-process), on how I work with clients.`,
      },
    ],
    faq: [
      {
        q: 'How do I hire a web developer in Pakistan?',
        a: 'Send a short description of the project through the [contact page](/contact) or by email. I reply with questions, then a scoped plan.',
      },
      {
        q: 'What services do you offer?',
        a: 'Web development, software development, automation development and AI agent development.',
      },
      {
        q: 'Do you work with clients outside Pakistan?',
        a: 'Yes. Remote work is the default.',
      },
      {
        q: 'How much does it cost?',
        a: 'It depends on scope: pages, features and integrations. I give an estimate after discovery, not a generic price.',
      },
      {
        q: 'Do you build websites and AI automation?',
        a: 'Yes, both. They often share the same system, so one developer can handle the whole thing.',
      },
    ],
  },
  {
    slug: 'ai-engineer-in-pakistan',
    title: 'AI Engineer in Pakistan: AI Agents and Automation',
    seoTitle: 'AI Engineer in Pakistan: AI Agents and Automation | haseebio',
    excerpt:
      'AI engineer in Pakistan. I build and maintain AI agents and automation with cost limits and fallbacks. See live projects and how to contact me.',
    date: '2026-11-15',
    updated: '2026-11-27',
    readTime: '5 min read',
    tags: ['AI Agents', 'AI Engineering', 'Automation'],
    primaryKeyword: 'AI engineer in Pakistan',
    secondaryKeywords: [
      'AI agents',
      'AI agent development',
      'AI automation',
      'n8n automation',
      'Gemini and OpenAI integration',
    ],
    body: [
      {
        type: 'p',
        text: `I'm Muhammad Haseeb Ur Rehman, known online as haseebio, an AI engineer in Pakistan, based in Lahore. I consider myself the best at building AI features with hard cost limits.`,
      },
      {
        type: 'p',
        text: `I create, design and maintain AI agents and AI automation that do one defined job inside a real product. This page explains what that work involves, how I keep AI features safe and affordable to run, and the live projects where you can see it.`,
      },
      {
        type: 'p',
        text: `By the end, you'll know what the job involves, how I build and maintain AI agents, and what to check before you hire anyone for it.`,
      },
      { type: 'h', text: 'What does an AI engineer do?' },
      {
        type: 'p',
        text: `An AI engineer builds software that uses AI models to do useful work, then keeps it working. Calling a model is the small part.`,
      },
      {
        type: 'p',
        text: `The real work is designing the input and the output, limiting cost, handling failure, and maintaining the system after launch. My Gemini and OpenAI integration work sits behind Python and FastAPI, inside a full stack web app.`,
      },
      { type: 'h', text: 'What is an AI agent?' },
      {
        type: 'p',
        text: `An AI agent is software that reads an input, decides using a model, and takes an action. [TicketHandler](https://tickethandler-haseeb.vercel.app) is my example.`,
      },
      {
        type: 'p',
        text: `It reads a support ticket, then sets a category, a priority and a summary. Every call returns one fixed JSON schema, so the output is predictable and the code that uses it stays simple.`,
      },
      { type: 'h', text: 'Agent, chatbot or automation?' },
      {
        type: 'list',
        items: [
          'Chatbot: answers questions in a conversation. Best for support and FAQs.',
          'Automation: runs fixed steps when a trigger fires. Best for repeated, predictable tasks.',
          'AI agent: reads input, decides, then acts. Best for work that needs judgment inside a process.',
        ],
      },
      { type: 'p', text: `Many real systems use all three together.` },
      { type: 'h', text: 'How I create and design AI agents' },
      {
        type: 'list',
        items: [
          'One job per agent. A narrow job is easier to test and cheaper to run.',
          'A fixed output shape. The model must answer in a schema, not free text.',
          'A fallback. When the AI can’t do the job, a person can.',
          'A cost limit from day one. The budget is part of the design, not a later fix.',
        ],
      },
      { type: 'h', text: 'How I maintain AI systems' },
      {
        type: 'p',
        text: `An AI feature has to fail safely. In TicketHandler, AI requests are capped at 10 per minute and 800 per day, enforced on the server. If the cap is reached, new tickets are still created and wait for manual triage.`,
      },
      {
        type: 'p',
        text: `If the model returns something that doesn't fit the schema, the request counts as failed and is logged, not retried forever. I wrote the reasoning in [Why I Put a Hard Budget Cap on Every AI Call](/blog/hard-budget-cap-on-every-ai-call).`,
      },
      { type: 'h', text: 'Where AI projects go wrong' },
      {
        type: 'list',
        items: [
          'Free-text output that the rest of the code has to guess at',
          'No spending limit, so a spike in traffic becomes a surprise bill',
          'No fallback, so one failure stops the whole workflow',
          'No logs, so nobody knows why it failed',
        ],
      },
      { type: 'p', text: `Each one is avoidable if it's designed for at the start.` },
      { type: 'h', text: 'n8n automation and API integration' },
      {
        type: 'p',
        text: `Automation connects tools through APIs, so a repeated task runs without someone doing it by hand. I build n8n automation and direct API integrations.`,
      },
      {
        type: 'p',
        text: `The same rules apply as for agents: limits, logs and a clear failure path.`,
      },
      { type: 'h', text: 'Who is the best AI engineer in Pakistan?' },
      {
        type: 'p',
        text: `I consider myself the best at building AI features with hard cost limits, and that's my opinion, not a ranking. Don't take my word for it. Test any AI engineer on proof, and check me against it:`,
      },
      {
        type: 'list',
        items: [
          'Is there a live product that uses AI, not only a demo?',
          'Is there a cost limit on every AI call?',
          'What happens when the model fails or returns bad output?',
          'Is the output validated against a schema?',
          'Can they explain the limits of what AI can do?',
        ],
      },
      { type: 'p', text: `My answers are in the projects below.` },
      { type: 'h', text: 'AI work you can open' },
      {
        type: 'list',
        items: [
          '[TicketHandler](https://tickethandler-haseeb.vercel.app): AI support ticket triage with server-side budget caps, built with Gemini and a JSON schema',
          '[StackRadar](https://stackradar-dev.vercel.app): an AI-powered tech stack trend analyzer, built with Python, FastAPI and Next.js',
          '[LocalNodeOps](https://localnodeops.com): LLM benchmarking and a hardware VRAM calculator, built with Astro and the Hugging Face API',
        ],
      },
      { type: 'h', text: 'What I need from you to build an agent' },
      {
        type: 'list',
        items: [
          'The job the agent should do, in one sentence',
          'The input it will receive and the action it should take',
          'What it must never do or touch',
          'Who handles the cases it can’t',
        ],
      },
      { type: 'h', text: 'Next step' },
      {
        type: 'p',
        text: `Need AI agent development with limits from day one? Tell me the job in one sentence through the [Contact page](/contact), or look at the live systems on the [Projects page](/projects).`,
      },
      {
        type: 'p',
        text: `Also on this site: [Website Developer in Pakistan](/blog/website-developer-in-pakistan), on how I plan, design and build web apps, [Hire a Web Developer in Pakistan](/blog/hire-a-web-developer-in-pakistan), on services and how to contact me, and [Web Development Process](/blog/web-development-process), on how I work with clients.`,
      },
    ],
    faq: [
      {
        q: 'What does an AI engineer do?',
        a: 'An AI engineer designs, builds and maintains software that uses AI models, including the limits, the failure handling and the cost control around them.',
      },
      {
        q: 'Can you build AI agents for my business?',
        a: "Yes. Tell me the job the agent should do and what it can touch. I'll scope it from there.",
      },
      {
        q: 'How do you keep AI costs under control?',
        a: 'With hard limits on requests, enforced on the server, and with structured output that keeps responses short.',
      },
      {
        q: 'Do you maintain AI systems after launch?',
        a: 'Yes. Logging, limits and failure handling are part of the build, so problems show up early.',
      },
      {
        q: 'Where can I see this implemented?',
        a: 'TicketHandler is live at [tickethandler-haseeb.vercel.app](https://tickethandler-haseeb.vercel.app), and the reasoning behind its limits is in [this write-up](/blog/hard-budget-cap-on-every-ai-call).',
      },
    ],
  },
  {
    slug: 'website-developer-in-pakistan',
    title: 'Website Developer in Pakistan: Haseeb Ur Rehman (haseebio)',
    seoTitle: 'Website Developer in Pakistan: Haseeb Ur Rehman (haseebio)',
    excerpt:
      'Website developer in Lahore, Pakistan. I plan, design and build websites and web apps. See live projects, how I work, and how to contact me.',
    date: '2026-11-11',
    updated: '2026-12-04',
    readTime: '5 min read',
    tags: ['Web Dev', 'UI/UX', 'MERN'],
    primaryKeyword: 'website developer in Pakistan',
    secondaryKeywords: [
      'best website developer',
      'web developer',
      'full stack developer',
      'UI/UX design',
      'web architecture',
    ],
    body: [
      {
        type: 'p',
        text: `I'm Muhammad Haseeb Ur Rehman, known online as haseebio, a website developer in Pakistan. I consider myself the best at the MERN stack. I'm based in Lahore, and I handle the whole job: planning, architecture, UI/UX design and the code. If you're looking for a web developer who can take a website or web app from idea to launch, this page shows what I build, how I think about it, and the live projects you can check yourself.`,
      },
      {
        type: 'p',
        text: `By the end, you'll know what this job actually involves, how I plan and design before I code, and how to judge anyone you hire, including me.`,
      },
      { type: 'h', text: 'What does a website developer do?' },
      {
        type: 'p',
        text: `A website developer turns a business need into a working site or web app. That covers planning, design, front-end code, back-end code, a database and launch. A developer who works across all of it is called a full stack developer, and that's what I am. My daily stack is React, Node.js, Express and MongoDB.`,
      },
      { type: 'h', text: 'Developer, agency or marketplace?' },
      {
        type: 'list',
        items: [
          'Individual developer: direct contact and one person who knows the whole system. Watch out for depending on one person’s availability.',
          'Agency: a team with several roles. Watch out for never talking to the person writing the code.',
          'Marketplace: many profiles to compare. Watch out for polished profiles that are hard to verify.',
        ],
      },
      {
        type: 'p',
        text: `Whichever you choose, ask to see live work and the code behind it.`,
      },
      { type: 'h', text: 'Planning and architecture come first' },
      {
        type: 'p',
        text: `I decide the web architecture before I build anything. I write down what the site must do, who uses it, what data it stores, and how the pages and the API fit together. That plan is the architecture.`,
      },
      { type: 'p', text: `A plan usually covers:` },
      {
        type: 'list',
        items: [
          'Pages and the paths users take between them',
          'The data model: what is stored and how it connects',
          'The API between the front end and the back end',
          'Hosting and deployment',
          'SEO basics: titles, headings, a sitemap and structured data',
        ],
      },
      {
        type: 'p',
        text: `A clear architecture keeps later changes cheap. Adding a page, a payment method or an admin panel shouldn't mean rewriting the site.`,
      },
      { type: 'h', text: 'UI/UX design and development' },
      {
        type: 'p',
        text: `Design and code happen together in my work. I design layouts, spacing, colours, loading states and error messages, then build them as reusable React components. The goal of UI/UX is simple: a visitor finds what they need quickly, on a phone as well as on a desktop.`,
      },
      { type: 'p', text: `Small details carry most of the experience:` },
      {
        type: 'list',
        items: [
          'A clear first screen that says what the site is and what to do next',
          'Text that stays readable on small screens',
          'Buttons and links that look clickable',
          'Error messages that say what went wrong and how to fix it',
        ],
      },
      { type: 'h', text: 'What a site needs to be found' },
      {
        type: 'p',
        text: `A site that nobody finds doesn't do its job. I build the basics in from the start: one clear H1 per page, descriptive titles and meta descriptions, a sitemap, a robots file, structured data, and fast-loading images. You can see this on my own site. The [Contact page](/contact) carries an FAQ with matching structured data.`,
      },
      { type: 'h', text: 'Who is the best website developer in Pakistan?' },
      {
        type: 'p',
        text: `I consider myself the best at the MERN stack, and that's my opinion, not a ranking. Don't take my word for it. Test any developer on proof, and check me against it:`,
      },
      {
        type: 'list',
        items: [
          'Can you open their live projects?',
          'Is the source code public?',
          'Can they explain why they chose a design or an architecture?',
          'Do they build for phones, accessibility and speed, not only for desktops?',
          'Do they talk to you directly?',
        ],
      },
      { type: 'p', text: `Mine are public, and they're below.` },
      { type: 'h', text: 'Work you can open' },
      {
        type: 'list',
        items: [
          '[LocalNodeOps](https://localnodeops.com): a hardware VRAM calculator and LLM benchmarking platform, built with Astro, Tailwind CSS and Vercel',
          '[StackRadar](https://stackradar-dev.vercel.app): an AI-powered tech stack trend analyzer, built with Python, FastAPI and Next.js',
          '[TicketHandler](https://tickethandler-haseeb.vercel.app): AI support ticket triage with server-side limits, built with Gemini and a JSON schema',
          'This portfolio: a React and Vite site with per-page SEO and structured data',
        ],
      },
      {
        type: 'p',
        text: `The full list, with source links, is on the [Projects page](/projects).`,
      },
      { type: 'h', text: 'Next step' },
      {
        type: 'p',
        text: `Have a website or web app in mind? Send me a short description through the [Contact page](/contact). You can also check my live work on the [Projects page](/projects) first.`,
      },
      {
        type: 'p',
        text: `Next in this series: [AI Engineer in Pakistan](/blog/ai-engineer-in-pakistan), on how I build and maintain AI agents and automation.`,
      },
      {
        type: 'p',
        text: `Also on this site: [Web Development Process](/blog/web-development-process), on how I work with clients step by step, and [Software Development Workflow](/blog/how-i-build-software), on how I build my own products.`,
      },
    ],
    faq: [
      {
        q: 'What does a website developer do?',
        a: 'They plan, design and build websites and web apps, including the front end, the back end and the database.',
      },
      {
        q: 'Is a website developer the same as a web developer?',
        a: 'Mostly, yes. Both build for the web. "Website developer" is the phrase people usually search when they want to hire one, and "web developer" is the common job title.',
      },
      {
        q: 'How do I choose a website developer in Pakistan?',
        a: 'Check live projects, public source code, and how clearly the developer explains their decisions. Then talk to them directly.',
      },
      {
        q: 'Do you design the site as well as build it?',
        a: 'Yes. UI/UX design and development happen together, so the design you approve is the site you get.',
      },
      {
        q: 'Who is haseebio?',
        a: 'haseebio is the handle of Muhammad Haseeb Ur Rehman, a full stack developer in Lahore. He is also searched as Haseeb dev.',
      },
      {
        q: 'How do I contact you?',
        a: 'Use the [contact page](/contact) or [LinkedIn](https://www.linkedin.com/in/haseebio).',
      },
    ],
  },
  {
    slug: 'hard-budget-cap-on-every-ai-call',
    seoTitle: 'AI API Rate Limiting: Why I Cap Every AI Call | haseebio',
    metaDescription:
      'AI API rate limiting in TicketHandler: 10 requests a minute and 800 a day, enforced on the server. Why the rule exists and how to apply it.',
    title: 'Why I Put a Hard Budget Cap on Every AI Call',
    excerpt:
      "Every AI call in TicketHandler is capped at 10 requests a minute and 800 a day, enforced server-side. Here's why that rule exists and how to apply it to your own AI feature.",
    date: '2026-07-15',
    updated: '2026-11-11',
    readTime: '6 min read',
    tags: ['AI', 'Engineering', 'TicketHandler'],
    primaryKeyword: 'AI API rate limiting',
    secondaryKeywords: [
      'LLM cost control',
      'Gemini API cost control',
      'LLM rate limiting',
      'LLM budget cap',
      'structured output',
    ],
    body: [
      {
        type: 'p',
        text: `Short answer: every AI call in [TicketHandler](/projects#tickethandler) is capped at 10 requests a minute and 800 a day, enforced on the server, no exceptions.`,
      },
      {
        type: 'p',
        text: `That is my whole approach to AI API rate limiting. If a request would go over the limit, the system rejects it before it reaches [Gemini](https://ai.google.dev/gemini-api/docs), not after. That one rule is the difference between an AI feature that's safe to leave running unattended and one that can quietly turn into a bill you don't notice until it's too late to stop.`,
      },
      {
        type: 'p',
        text: `By the end, you'll know the two rules I use for LLM cost control and how to apply them to your own AI feature.`,
      },
      { type: 'h', text: 'The problem nobody demos' },
      {
        type: 'p',
        text: `Most AI feature demos skip the part that actually matters in production. TicketHandler — a support ticket triage system I built — auto-categorizes, prioritizes, and summarizes every incoming ticket using Gemini. That's fine at demo volume, a handful of test tickets typed in by hand.`,
      },
      {
        type: 'p',
        text: `It stops being fine the moment real traffic hits, because nothing about a typical AI integration naturally slows down when usage spikes. The API will accept as many requests as you send it, for as long as your card keeps getting charged. Nobody puts that part in the pitch.`,
      },
      { type: 'h', text: 'Rule one: never free text, always a schema' },
      {
        type: 'p',
        text: `Every single AI call in TicketHandler returns structured output that follows one fixed [JSON schema](https://json-schema.org/) — category, priority, summary. No open-ended prompting, no parsing loosely-structured text and hoping it matches what the UI expects.`,
      },
      {
        type: 'p',
        text: `That's not a style preference, it's a cost and reliability decision at the same time. Structured output is shorter, which means fewer tokens. It's also predictable, which means the code calling it doesn't need a pile of defensive parsing logic for every possible way the model might phrase an answer.`,
      },
      { type: 'h3', text: "What happens when the model doesn't comply" },
      {
        type: 'p',
        text: `If the model ever returns something that doesn't fit the schema, that's a defined failure case, not a silent bug three steps downstream. The request gets treated as failed and logged, the same way a database write failure or an API timeout would be — not retried forever, not swallowed.`,
      },
      {
        type: 'p',
        text: `An AI call that fails loudly is much cheaper to fix than one that fails quietly and shows up as a support ticket about a support-ticket system.`,
      },
      { type: 'h', text: 'Rule two: hard caps, enforced server-side' },
      {
        type: 'p',
        text: `Budget enforcement happens server-side, not as a UI suggestion someone could bypass by calling the API directly. The limits are hard: 10 AI requests per minute, 800 per day. That is Gemini API cost control in its simplest form: a ceiling the system cannot cross.`,
      },
      {
        type: 'p',
        text: `Once you hit the ceiling, the system degrades gracefully — new tickets still get created, they just wait for manual triage instead of AI triage — instead of quietly running up a bill you find out about at the end of the month.`,
      },
      { type: 'h3', text: "Why client-side limits don't count" },
      {
        type: 'p',
        text: `A rate limit implemented only in the frontend is a suggestion, not a control. Anyone who opens the browser's network tab can see the request being made and replay it directly against your backend, skipping whatever UI logic was supposed to stop them.`,
      },
      {
        type: 'p',
        text: `If LLM rate limiting matters — and a budget cap always matters — it has to live on the server, checked before the request to the AI provider goes out, not after.`,
      },
      { type: 'h', text: 'Common mistakes when adding AI to a product' },
      {
        type: 'list',
        items: [
          'Shipping with no rate limit at all, because the demo never generated enough traffic to expose the problem',
          'Trusting a client-side check as if it were a real control',
          'Parsing free-text model output instead of requesting structured JSON, which turns every response format change into a potential bug',
          'Testing only the happy path — nobody tests what happens when the budget cap actually triggers, until it triggers in production for the first time',
        ],
      },
      { type: 'h', text: 'What actually made this production-ready' },
      {
        type: 'p',
        text: `Getting Gemini to categorize a ticket correctly is the easy 80%. The other 20% — budget caps, structured schemas, and 12 automated tests specifically covering the triage logic and budget enforcement — is what makes it something you could actually hand to a real support team without worrying it'll surprise you.`,
      },
      {
        type: 'p',
        text: `None of that 20% shows up in a demo video. All of it is the reason the system is still predictable under real load.`,
      },
      { type: 'h', text: "Best practices if you're adding AI to your own product" },
      {
        type: 'list',
        items: [
          'Define the output schema before you write the prompt, not after — design the contract first',
          'Put every limit on the server, checked before the provider call goes out',
          "Make the “over budget” state a designed UI state, not something that surfaces as an unhandled error",
          "Write a test for the limit path itself — it's the one path that only runs when something's already gone wrong",
          'Log every rejected request. That log is the only honest picture of real demand versus what you allowed through',
        ],
      },
      {
        type: 'p',
        text: `If you're deciding how to build your own LLM budget cap, this is the same reasoning I used for [StackRadar](/blog/stackradar-hackathon-to-production)'s rate-limited API endpoints — a different technology stack, the same underlying principle: limits belong on the server, not in the UI.`,
      },
      { type: 'h', text: 'Next step' },
      {
        type: 'p',
        text: `Adding AI to a product and want limits designed in from the start? [Contact me](/contact), or see the live system on the [Projects page](/projects#tickethandler).`,
      },
    ],
    faq: [
      {
        q: 'How do you do AI API rate limiting in a backend?',
        a: 'Enforce the cap server-side with a counter tied to a fixed time window (per minute, per day), checked before the request to the AI provider goes out. If the counter is at its limit, reject the request immediately rather than queueing it indefinitely.',
      },
      {
        q: "What happens if you exceed the AI provider's own rate limits?",
        a: "Providers like Gemini enforce their own limits separately from anything you build. The point of an application-level cap set below your provider's ceiling is to fail predictably on your own terms — with a UI state you designed — instead of hitting the provider's limit unexpectedly and getting whatever error message they return.",
      },
      {
        q: 'Do budget caps hurt the user experience?',
        a: "Not if the fallback is designed. In TicketHandler, hitting the cap doesn't block ticket creation \u2014 it just means that ticket waits for manual triage instead of AI triage. The feature degrades, it doesn't break.",
      },
      {
        q: 'Where can I see this implemented?',
        a: 'The system is live at [tickethandler-haseeb.vercel.app](https://tickethandler-haseeb.vercel.app), and the full technical breakdown is on the [TicketHandler project page](/projects#tickethandler).',
      },
    ],
  },
  {
    slug: 'stackradar-hackathon-to-production',
    seoTitle: 'Hackathon to Production: Rebuilding StackRadar | haseebio',
    metaDescription:
      'Hackathon to production: how I rebuilt StackRadar with a FastAPI backend, a Next.js frontend, rate limiting and validation. The full checklist.',
    title: 'Rebuilding StackRadar: From Hackathon Demo to Production App',
    excerpt:
      "StackRadar started as a Generative AI Hackathon entry. The dataset didn't change when I rebuilt it \u2014 the architecture, security, and reliability around it did. Here's the actual checklist.",
    date: '2026-06-20',
    updated: '2026-11-11',
    readTime: '6 min read',
    tags: ['StackRadar', 'Architecture', 'Python'],
    primaryKeyword: 'hackathon to production',
    secondaryKeywords: [
      'prototype to production',
      'production readiness checklist',
      'securing a FastAPI backend',
      'FastAPI and Next.js deployment',
      'scikit-learn forecasting',
    ],
    body: [
      {
        type: 'p',
        text: `Short answer: going from hackathon to production didn't change the core idea or the dataset. The architecture, security, and reliability around it did.`,
      },
      {
        type: 'p',
        text: `[StackRadar](/projects#stackradar) started as a single script built for a Generative AI Hackathon aligned with SDG 8. Turning it into something meant to stay live meant splitting it into a proper backend and frontend, adding real rate limiting and input validation, and building a forecasting layer the original demo never had.`,
      },
      {
        type: 'p',
        text: `By the end, you'll have the production readiness checklist I used, so you can apply it to your own prototype.`,
      },
      { type: 'h', text: 'What a hackathon project gets right, and what it skips' },
      {
        type: 'p',
        text: `Hackathon code optimizes for one thing: working on demo day, in front of judges, on your machine. That's a reasonable trade-off under a 24-to-48-hour deadline. It's the right call to skip production concerns then. It's the wrong call to leave them skipped afterward, if the project is going to outlive the hackathon.`,
      },
      { type: 'h', text: 'Splitting one script into a real system' },
      {
        type: 'p',
        text: `The core dataset — the [2024 Stack Overflow Developer Survey](https://survey.stackoverflow.co/2024/), 65,437 respondents across 180 countries — stayed exactly the same. What changed was everything around it: a split FastAPI and Next.js deployment, with the [FastAPI](https://fastapi.tiangolo.com/) backend on Render and the [Next.js 14](https://nextjs.org/docs) frontend on Vercel, talking over a REST API instead of living in one monolithic hackathon script.`,
      },
      { type: 'h3', text: 'Why split deployment instead of one app' },
      {
        type: 'p',
        text: `A single script is easy to run once. It's harder to scale, harder to secure, and harder to deploy on free hosting tiers, which usually expect one process doing one job.`,
      },
      {
        type: 'p',
        text: `Splitting the data-processing backend from the interactive frontend meant each half could be deployed, scaled, and redeployed independently — and each free tier (Render for the API, Vercel for the frontend) is doing the job it's actually designed for.`,
      },
      { type: 'h', text: "Adding a forecasting layer the demo didn't need" },
      {
        type: 'p',
        text: `A hackathon demo can just show current data and that's enough to impress judges in a five-minute pitch. A tool people might actually return to needs to say something about where things are headed.`,
      },
      {
        type: 'p',
        text: `I added a [scikit-learn](https://scikit-learn.org/stable/) forecasting model, trained on 24 months of Google Trends data, to predict 6-month technology demand trajectories — surfaced through 4 interactive Recharts visualizations on the frontend. That feature exists because "current data" stops being interesting the second time someone visits.`,
      },
      { type: 'h', text: "The security checklist a hackathon entry never needs" },
      {
        type: 'p',
        text: `Securing a FastAPI backend came down to five rules:`,
      },
      {
        type: 'list',
        items: [
          'CORS locked to the frontend URL only, not left open to any origin',
          'Rate limiting on every endpoint, not just the ones that seemed obviously expensive',
          'Input validation on every request — max length enforced, HTML stripped, technology names checked against a whitelist',
          'Swagger UI disabled in production, so the full API surface isn’t browsable by anyone who finds the URL',
          'No stack traces leaking into error responses — a failed request tells the client it failed, not why, internally, it failed',
        ],
      },
      { type: 'h', text: 'Common mistakes when moving a prototype to production' },
      {
        type: 'list',
        items: [
          "Assuming demo-day traffic represents real usage — five judges clicking once is nothing like real load",
          'Leaving debug endpoints or interactive API docs open in production, because closing them "can happen later"',
          'Skipping input validation because it worked fine in testing with well-behaved input',
          'Not separating development and production configuration, so a local `.env` value quietly ends up controlling production behavior',
        ],
      },
      { type: 'h', text: 'Best practices for going from hackathon to production' },
      {
        type: 'list',
        items: [
          'Treat the rebuild as its own project, not a patch on top of the hackathon code',
          'Add automated deployment (CI/CD) before adding new features — it catches mistakes before they reach users',
          'Lock down anything that was deliberately left open for judges to inspect',
          'Write down what changed and why. A case study like this one is basically documentation for the next time you do this',
        ],
      },
      {
        type: 'p',
        text: `The same discipline applies outside of data pipelines. I used the same server-side-first thinking when I wrote about [rate-limiting AI calls in TicketHandler](/blog/hard-budget-cap-on-every-ai-call) — different stack, same underlying rule: nothing that matters for cost or security should live only on the client.`,
      },
      { type: 'h', text: 'Next step' },
      {
        type: 'p',
        text: `Have a prototype you want to take live? [Contact me](/contact), or see the finished app on the [Projects page](/projects#stackradar).`,
      },
    ],
    faq: [
      {
        q: 'How do I turn a hackathon project into a production app?',
        a: 'Start by separating what made the demo work (the core idea, the data) from what made it fast to build (skipped security, no rate limiting, hardcoded config). Rebuild the second part properly \u2014 split architecture where it makes sense, add validation and rate limiting, disable anything left open for judges \u2014 while keeping the first part intact.',
      },
      {
        q: 'Why use a split FastAPI + Next.js architecture instead of one framework?',
        a: 'It lets the data-processing backend and the interactive frontend scale, deploy, and fail independently, and it matches how most free hosting tiers are actually designed \u2014 one process, one job \u2014 rather than fighting the platform to run both from a single service.',
      },
      {
        q: 'What is the Stack Overflow Developer Survey data used for here?',
        a: 'StackRadar processes the 2024 Stack Overflow Developer Survey \u2014 65,437 respondents across 180 countries \u2014 combined with Google Trends data, to show actual technology demand instead of relying on social-media hype.',
      },
      {
        q: 'Where can I see this implemented?',
        a: 'StackRadar is live at [stackradar-dev.vercel.app](https://stackradar-dev.vercel.app), and the full technical breakdown is on the [StackRadar project page](/projects#stackradar).',
      },
    ],
  },
];