export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  tags: string[];
  summary: string;
  content: string;
}

export const blogPostsData: BlogPost[] = [
  {
    id: "sql-optimization-guide",
    title: "SQL Query Tuning for High-Volume Analytics Databases",
    date: "May 2026",
    readTime: "8 min read",
    tags: ["SQL", "PostgreSQL", "Database"],
    summary: "A practical guide detailing how to write efficient SQL queries, manage indexing strategies, and read execution plans for millions of database records.",
    content: `
# SQL Query Tuning for High-Volume Analytics Databases

In data analysis, write-optimized schemas are different from read-optimized ones. When dealing with database tables storing millions of entries, a single poorly structured query or misplaced JOIN can block system resources and delay critical reports. This article covers three optimization techniques to speed up PostgreSQL and BigQuery runs.

## 1. Demystifying EXPLAIN ANALYZE

Never tune a query blindly. The first step is to prefix your SQL statements with \`EXPLAIN ANALYZE\`. This returns the query execution planner's pathway and runtime metrics.

\`\`\`sql
EXPLAIN ANALYZE
SELECT department, AVG(salary) 
FROM employee_logs 
WHERE salary > 85000 
GROUP BY department;
\`\`\`

Look for "Sequential Scan" nodes in the execution output. A sequential scan means the database engine reads every single row on disk. If your filter condition affects less than 10% of rows, this should be replaced with an "Index Scan."

## 2. Smart Indexing and Covered Queries

Indexes act like an alphabetical book index, allowing the system to hop directly to rows.

- **B-Tree Indexes**: Default indexes, ideal for exact matches, range filtering, and ordering.
- **Composite Indexes**: Multi-column indexes (e.g., \`CREATE INDEX idx_dept_salary ON employee_logs(department, salary)\`). Order matters! Place columns used in \`WHERE\` filters first, followed by columns in \`GROUP BY\` and \`SELECT\`.

## 3. Window Functions vs. Costly Self-Joins

Data analysts often need to compare current rows with previous rows (e.g., comparing month-over-month sales figures). Inexperienced writers use self-joins:

\`\`\`sql
-- High cost self-join
SELECT t1.month, t1.sales, (t1.sales - t2.sales) as diff
FROM sales_monthly t1
JOIN sales_monthly t2 ON t1.month = t2.month + 1;
\`\`\`

Window functions avoid scanning the table twice by keeping variables in memory. This reduces query runtime drastically:

\`\`\`sql
-- Clean, optimized window function
SELECT month, sales,
       sales - LAG(sales, 1) OVER (ORDER BY month) as diff
FROM sales_monthly;
\`\`\`
`
  },
  {
    id: "blockchain-forensics-dune",
    title: "Blockchain Forensics: Tracing EVM Anomalies with Dune SQL",
    date: "April 2026",
    readTime: "12 min read",
    tags: ["Web3", "SQL", "Dune Analytics"],
    summary: "Learn how to write Dune SQL queries to audit liquidity movements, flag wash trading activities, and visualize token velocity across Layer-2 rollups.",
    content: `
# Blockchain Forensics: Tracing EVM Anomalies with Dune SQL

On-chain analytics bridges decentralized finance with data analysis. Unlike traditional analytics, blockchain ledgers are public and immutable. However, raw block logs are extremely noisy. Dune Analytics solves this by organizing Ethereum Virtual Machine (EVM) data into clean relational schemas.

## 1. Tracing Token Velocity

Token velocity measures how fast currency changes hands. High velocity can indicate active utility, while spikes in inactive blocks point to accumulation or wallet migration.

Here is a typical Dune SQL script tracking transaction volumes over time:

\`\`\`sql
SELECT 
    date_trunc('day', block_time) AS day,
    sum(amount_raw / 1e18) AS daily_token_volume,
    count(distinct "from") AS unique_senders
FROM erc20_ethereum.evt_Transfer
WHERE contract_address = 0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2 -- WETH
GROUP BY 1
ORDER BY 1 DESC
LIMIT 30;
\`\`\`

## 2. Detecting Wash Trading Rings

Wash trading is a manipulation technique where traders buy and sell the same asset to generate fake volume. To detect wash trading, we search for circular transactions (Wallet A -> Wallet B -> Wallet C -> Wallet A).

Using Common Table Expressions (CTEs), we can flag matching volumes transferred within close block spans:

\`\`\`sql
WITH transfers AS (
  SELECT "from", "to", value, block_time
  FROM erc20_ethereum.evt_Transfer
  WHERE block_time > now() - interval '7' day
)
SELECT a."from" AS origin, a."to" AS intermediary, b."to" AS final_destination, a.value
FROM transfers a
JOIN transfers b ON a."to" = b."from" AND a.value = b.value
WHERE a."from" = b."to" -- Loop completed
  AND b.block_time > a.block_time
  AND b.block_time - a.block_time < interval '1' hour;
\`\`\`
`
  },
  {
    id: "scrollytelling-visualization-data",
    title: "The Art of Scrollytelling: Designing Narratives in D3.js",
    date: "March 2026",
    readTime: "10 min read",
    tags: ["Data Viz", "D3.js", "Javascript"],
    summary: "Discover the engineering behind scrollytelling. We dissect canvas layering, GSAP scroll binds, and SVG viewport responsive formulas.",
    content: `
# The Art of Scrollytelling: Designing Narratives in D3.js

Scrollytelling is the practice of combining visual layouts with scroll interactions. Popularized by news agencies like The New York Times, it is a highly effective way to explain complicated datasets step-by-step.

## Architectural Layering: Static vs. Dynamic Canvas

The secret to smooth scrollytelling is decoupling scroll listener math from the rendering engine. The page consists of two overlapping layers:
1. **The Canvas Layer (Fixed)**: A fixed SVG or WebGL viewport filling the user's screen.
2. **The Text Layer (Relative)**: A scrolling column of textual markdown bubbles.

As text bubbles cross specific vertical scroll bounds, we fire state changes to trigger D3 transitions on the fixed canvas behind them.

## Binding Scroll to SVG Transitions

We use ScrollTrigger or a simple IntersectionObserver to track text checkpoints. When a checkpoint triggers, we animate our SVG nodes:

\`\`\`javascript
// Step transition in D3
function transitionToStep2(data) {
  d3.selectAll("circle.data-point")
    .transition()
    .duration(800)
    .ease(d3.easeCubicOut)
    .attr("cx", d => xScale(d.projectionX))
    .attr("cy", d => yScale(d.projectionY))
    .attr("r", 8)
    .style("fill", "#1FC16B"); // Switch to Mint Green
}
\`\`\`
`
  }
];
