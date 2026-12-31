// src/data/draftPandasBeginners.js
// DRAFT (Blog 3) — not imported anywhere, so it is not published and not in the sitemap.
// To publish after approval: move the object into blogPosts in blog.js (top of the array),
// then add the sitemap and llms.txt entries.

export const draftPandasBeginners = {
    slug: 'pandas-for-beginners-analysing-200-customers',
    title: 'pandas for Beginners: How I Analysed 200 Customers Without Excel',
    seoTitle: 'pandas for Beginners: Analysing 200 Customers',
    metaDescription:
      'A beginner walk-through of pandas: load a CSV, group customers, compare churn rates and chart the result. Real numbers, honest limits.',
    excerpt:
      'How I used pandas, Matplotlib and Seaborn to analyse 200 telco customers, with the steps, the mistakes to avoid and honest limits.',
    date: '2026-12-31',
    readTime: '5 min read',
    tags: ['Data Analytics', 'pandas', 'Python'],
    primaryKeyword: 'pandas for beginners',
    secondaryKeywords: ['pandas', 'Matplotlib', 'Seaborn', 'haseebio', 'Haseeb dev', 'churn rate'],
    body: [
      {
        type: 'p',
        text: `pandas lets you load a CSV, group customers and count churn in a few lines of Python. I used it to analyse 200 telco customers without Excel, and this post shows the steps and the mistakes to avoid.`,
      },
      {
        type: 'p',
        text: `I'm Muhammad Haseeb Ur Rehman, known online as haseebio and Haseeb dev, a full stack developer in Pakistan learning data analytics. This is a beginner's walk through my telco churn project.`,
      },
      {
        type: 'p',
        text: `By the end, you'll know the basic pandas workflow and what to watch for when you read your own results.`,
      },
      { type: 'h', text: 'Step 1: load the CSV' },
      {
        type: 'p',
        text: `Everything starts with loading the file into a table, which pandas calls a DataFrame. Before anything else, I look at the first rows, the column names and the row count. Here the count was 200 customers.`,
      },
      { type: 'h', text: 'Step 2: group the data' },
      {
        type: 'p',
        text: `Grouping splits the table by a column and calculates something for each group. I grouped customers by contract type and measured churn in each group.`,
      },
      {
        type: 'list',
        items: [
          'Month-to-month contracts: 53.4% churn.',
          'Two-year contracts: 8.6% churn.',
        ],
      },
      { type: 'h', text: 'Churn rate versus churn count' },
      {
        type: 'p',
        text: `A count tells you how many customers left. A rate tells you what share of a group left. The overall rate was 37.0%.`,
      },
      {
        type: 'p',
        text: `Compare groups by rate, not by count. A group with more customers will almost always have more leavers, even if its rate is lower.`,
      },
      { type: 'h', text: 'Step 3: draw the chart' },
      {
        type: 'p',
        text: `A chart makes the gap visible faster than a table. I drew mine with Matplotlib and Seaborn, in a Jupyter notebook. A bar chart of churn rate per contract type was enough.`,
      },
      { type: 'h', text: 'Mistakes to avoid' },
      {
        type: 'list',
        items: [
          'Comparing counts when you should compare rates.',
          'Skipping a look at the raw rows before grouping.',
          'Treating a pattern as a cause.',
          'Drawing big conclusions from a small dataset.',
        ],
      },
      { type: 'h', text: 'What I learned' },
      {
        type: 'list',
        items: [
          'A simple group-by can answer a real business question.',
          'Rates are fairer than counts.',
          'A chart beats a table for showing a gap.',
        ],
      },
      { type: 'h', text: 'Limits' },
      {
        type: 'p',
        text: `This is a learning project on sample data with 200 customers. The result is a correlation, not a cause, and it says little about any real company.`,
      },
      { type: 'h', text: 'Next step: machine learning' },
      {
        type: 'p',
        text: `Next I want to try machine learning on the same kind of data. The code for this project is on [GitHub](https://github.com/haseebio/telco-churn-analysis), and the first post is [What Is Data Analytics? How I Learned It With a Telco Churn Project](/blog/what-is-data-analytics).`,
      },
      { type: 'h', text: 'Next step' },
      {
        type: 'p',
        text: `Want help turning a spreadsheet into answers? Send me a short description through the [Contact page](/contact), and I'll reply with questions.`,
      },
    ],
    faq: [
      {
        q: 'Can I analyse data with pandas without Excel?',
        a: 'Yes. pandas loads a CSV, groups rows and counts results in Python. I analysed 200 customers this way.',
      },
      {
        q: 'What is the difference between churn rate and churn count?',
        a: 'Count is how many customers left. Rate is the share of a group that left. Compare groups by rate.',
      },
      {
        q: 'Which charts did you use?',
        a: 'Matplotlib and Seaborn, in a Jupyter notebook.',
      },
      {
        q: 'Is the result a cause?',
        a: 'No. It is a correlation on 200 rows of sample data.',
      },
    ],
};