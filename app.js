"use strict";

/* Data and progressive-enhancement controls for the Hybrid SEO & GEO Field Index (Dec 2026).
   All 17 resources, telemetry tables, and initial charts are present in static HTML;
   this script enhances them with interactive SVG chart switching, directory filtering,
   a native <dialog> dossier viewer, stack builder updates, and clipboard copy. */

const RESOURCES = [
  {
    id: "yt-gsc",
    category: "YouTube",
    title: "Google Search Central",
    publisher: "Google Search Relations (John Mueller, Gary Illyes, Martin Splitt, Daniel Waisberg)",
    url: "https://www.youtube.com/@GoogleSearchCentral",
    focus: "Hybrid",
    arch: null,
    archFilter: null,
    runtimes: null,
    freshness: "Published 'Google Search news with platform properties, multimodal Search & AI Features (Q4 '26)' on Oct 26, 2026; 'Search data for creators in Search Console (New!)' on Nov 5, 2026; Search Off the Record episodes on PDFs and Sitemaps in Nov 2026; Q2 '26 Gen AI Reports on June 18, 2026.",
    evidence: "Primary guidance directly from Google (814K subscribers) on how crawling, rendering, indexation, and generative AI eligibility work together. In October 2026, Daniel Waisberg launched a developer-focused Technical SEO Fundamentals playlist covering robots.txt, crawl budget, browser HTML parsing, URL Inspection at scale, and Search Console API and BigQuery exports, which provides a direct check against unverified GEO claims.",
    startLabel: "Watch Q2 '26 Gen AI Reports and Search Profiles:",
    startCommand: "https://www.youtube.com/watch?v=sq55KB5icQ4",
    startUrl: "https://www.youtube.com/watch?v=sq55KB5icQ4",
    caveat: "Covers Google only, with no coverage of ChatGPT Search, Perplexity, or Bing Copilot. Corporate policy limits how much hosts can say, so they avoid confirming ranking weights, NavBoost click mechanics, or query fan-out sub-query counts."
  },
  {
    id: "yt-crawling-mondays",
    category: "YouTube",
    title: "Crawling Mondays by Aleyda",
    publisher: "Aleyda Solis (Orainti, SEOFOMO, LearningAIsearch.com)",
    url: "https://www.youtube.com/@CrawlingMondaysbyAleyda",
    focus: "Hybrid",
    arch: null,
    archFilter: null,
    runtimes: null,
    freshness: "Published 'How to Scale AI Search Optimization with AI Workflows Without Losing Quality' (Oct 25, 2026), 'How to Coordinate AI Search Optimization Across Marketing Teams' (Oct 10, 2026), and 'Technical Optimization for AI Search (GEO, AEO)' (Aug 23, 2026) as part of an 11-episode 2026 AI Search Roadmap.",
    evidence: "Her second-half 2026 schedule follows an 11-episode curriculum on AI search instead of reacting to algorithm updates as they land. Episodes pair Aleyda Solis with senior technical SEOs (Gerry White, Dawn Anderson, Eli Schwartz) to examine GEO spam myths, crawler accessibility, cross-team governance, and scaling AI workflows without lowering editorial quality.",
    startLabel: "Watch 'Technical Optimization for AI Search (GEO, AEO)' (Aug 23, 2026):",
    startCommand: "https://www.youtube.com/watch?v=Gi7tWAib8ZI",
    startUrl: "https://www.youtube.com/watch?v=Gi7tWAib8ZI",
    caveat: "Similarweb sponsors the 2026 AI Search Roadmap series. The format favors 17 to 42 minute panel discussions over live code walkthroughs or server-log experiments."
  },
  {
    id: "yt-candour",
    category: "YouTube",
    title: "Search With Candour (Candour Agency)",
    publisher: "Jack Chambers-Ward and Mark Williams-Cook (Candour Agency)",
    url: "https://www.youtube.com/@candouragency",
    focus: "Hybrid",
    arch: null,
    archFilter: null,
    runtimes: null,
    freshness: "Season 5 ('The AI Series', launched Oct 2026) weekly episodes including 'Can you automate an SEO agency with AI? How to build Claude skills and agent workflows for SEO' (Oct 26, 2026), 'Debunking AI Search Myths' (Nov 2026), and 'Wiretapping the SERPs' (Nov 2026).",
    evidence: "Includes Mark Williams-Cook, whose endpoint research across 90+ million Google queries (~2 TB) earned a $13,337 bug bounty and surfaced subdomain site_quality scores (0 to 1 scale with an apparent ~0.4 rich-result floor) alongside query semantic classes. Together with Jack Chambers-Ward, the show examines AI conversion claims, dark and direct AI traffic attribution errors, and live Claude Skills agent workflows.",
    startLabel: "Watch 'Wiretapping the SERPs and betting on the future of search' (Nov 2026):",
    startCommand: "https://www.youtube.com/watch?v=xOuP70njoP8",
    startUrl: "https://www.youtube.com/watch?v=xOuP70njoP8",
    caveat: "Unedited long-form podcast episodes run 45 to 75+ minutes, with lower information density per minute than scripted briefings. Mark Williams-Cook joins periodically, not every week."
  },
  {
    id: "web-gsc-docs",
    category: "Web",
    title: "Generative AI Technical Docs and Search Console Insights",
    publisher: "Google Search Central",
    url: "https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality",
    focus: "Hybrid",
    arch: null,
    archFilter: null,
    runtimes: null,
    freshness: "Attribution and factuality documentation updated Nov 24, 2026; Search Console Generative AI Query Groups, Impression Share, and Clicks/CTR update published Dec 1, 2026; AI Optimization Guide published May 15, 2026.",
    evidence: "Defines eligibility prerequisites, query fan-out, grounding, and publisher controls (Search generative AI control, Google-Extended, max-snippet, and the early-2027 user-agent: __usage_ai-training). Explicitly debunks llms.txt and special AI schema claims. The Dec 1, 2026 Search Console update adds Total clicks, Avg CTR, semantic Generative AI Query Groups with 5-band Impression Share (0 to 20% through 80 to 100%), and Platform Properties.",
    startLabel: "Read 'Attribution and factuality in Search generative AI features':",
    startCommand: "https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality",
    startUrl: "https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality",
    caveat: "Covers Google's ecosystem exclusively and omits quantitative ranking weights, exact fan-out sub-query counts, and third-party click-loss measurements."
  },
  {
    id: "web-resoneo",
    category: "Web",
    title: "RESONEO Research Lab (Crawler and RankLab Studies)",
    publisher: "Olivier de Segonzac, RESONEO",
    url: "https://think.resoneo.com/",
    focus: "Hybrid",
    arch: null,
    archFilter: null,
    runtimes: null,
    freshness: "Google Search Ranking Signals (RankLab architecture with Nov 11, 2026 SERP captures) published Nov 2026; Search and Fan-Out Capture v6.0.1 released Oct 2026; AI Search Crawler Test Results published Jan 2026.",
    evidence: "Tested 8 AI surfaces against a 15-method DOM and JavaScript sentinel page, showing that client-side JS leaves content invisible to ChatGPT, Claude, and Gemini live fetchers while Bing Copilot times out in roughly 53 ms. The Nov 2026 RankLab analysis mapped 305 signal sets (167 per result, 138 per query), with magi Gen AI accounting for 45 sets (34 per result, compared with 17 for images and 14 for video combined). Also ships a free v6.0.1 fan-out Chrome extension.",
    startLabel: "Read 'AI Search crawler test results: LLM user-agent rendering capabilities':",
    startCommand: "https://think.resoneo.com/sentinel/geo-llm-crawler-report.html",
    startUrl: "https://think.resoneo.com/sentinel/geo-llm-crawler-report.html",
    caveat: "The Jan 2026 crawler test isolates on-demand user-mode fetchers (excluding GPTBot and ClaudeBot training crawlers). RankLab signal counts show system structure, not live feature weights."
  },
  {
    id: "web-seer",
    category: "Web",
    title: "AIO Impact on Google CTR (2026 Update) and First-Citation Study",
    publisher: "Tracy McDonald, Hannah Cooley, and Marketa Williams, Seer Interactive R&D",
    url: "https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update",
    focus: "Hybrid",
    arch: null,
    archFilter: null,
    runtimes: null,
    freshness: "Published April 24, 2026 (covering Jan 2025 to Feb 2026 actuals across 53 brands and 5.47M queries); companion first-citation AIO factor study published May 28, 2026.",
    evidence: "Publishes raw denominators across 53 brands, 5.47M queries, and 2.43B organic impressions. AIO organic CTR fell from 3.2% in Jan 2025 to 1.3% in Dec 2025, then rose 85% to 2.4% in Feb 2026, while No-AIO CTR rose to 3.8% (4.91% on informational queries). The May 28, 2026 study found that 'Perfect SEO' publishers (76% author-bio rate) held 1.94% of first-citation share while Reddit held 20.4%.",
    startLabel: "Read 'AIO Impact on Google CTR: 2026 Update':",
    startCommand: "https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update",
    startUrl: "https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update",
    caveat: "AIO presence was assigned retrospectively from latest snapshots instead of being logged monthly. Removing one outlier account shifts uncited informational AIO CTR from 0.94% to 1.61%."
  },
  {
    id: "web-ahrefs",
    category: "Web",
    title: "Causal Schema DiD and 260M-Prompt AI Visibility Studies",
    publisher: "Louise Linehan, Xibeijia Guan, and Ryan Law, Ahrefs Data Science",
    url: "https://ahrefs.com/blog/mention-types-ai-visibility/",
    focus: "Hybrid",
    arch: null,
    archFilter: null,
    runtimes: null,
    freshness: "Mention Types and AI Visibility (10,000 brands, 260M prompts) published Nov 3, 2026; Branded AIOs published Oct 2, 2026; Matched DiD Schema Study published May 11, 2026.",
    evidence: "Ran a Matched Difference-in-Differences test (1,885 pages adding JSON-LD vs. 4,000 matched controls over 30 days) and found no statistically significant citation lift (+2.4% AI Mode, +2.2% ChatGPT, -4.6% AIO). Across 10,000 brands and 260M prompts, ranking Reddit thread mentions led AI visibility (0.75 Spearman), ahead of domain mentions (0.70), news and press (0.67), YouTube (0.64), and TikTok (0.60).",
    startLabel: "Read 'Which Brand Mention Types Actually Drive AI Visibility?':",
    startCommand: "https://ahrefs.com/blog/mention-types-ai-visibility/",
    startUrl: "https://ahrefs.com/blog/mention-types-ai-visibility/",
    caveat: "Commercial framing promotes Brand Radar. Off-site mention tracking relies on exact-phrase matching without full entity resolution, and the DiD schema study tracked already-cited URLs over 30 days."
  },
  {
    id: "web-dejan",
    category: "Web",
    title: "DEJAN AI Research Blog (Gemini Grounding and Memory Experiments)",
    publisher: "Dan Petrovic, DEJAN AI",
    url: "https://dejan.ai/blog/",
    focus: "Hybrid",
    arch: null,
    archFilter: null,
    runtimes: null,
    freshness: "Gemini Thought Summary Brand Omissions published Nov 29, 2026; TreeWalker: Gemini 4 Probability Distribution published Nov 23, 2026; Gemini 4 Hydrogen Knows Little on Its Own published Nov 18, 2026.",
    evidence: "Tested gemini-4-hydrogen (backing Google AI Mode) across 65,816 calls (35,088 memory-only vs. 30,728 Search-grounded) and 93,570 issued searches, cross-validated with Gemma 4 26B. Of the grounded searches, 28.7% appended '2026' and 26.4% included 'best', while only 0.01% queried 'reddit' directly. Live organic rankings on recent listicles drove AI brand recommendations.",
    startLabel: "Read 'Gemini Thought Summary Brand Omissions' (Nov 29, 2026):",
    startCommand: "https://dejan.ai/blog/gemini-thought-summary-brand-omissions/",
    startUrl: "https://dejan.ai/blog/gemini-thought-summary-brand-omissions/",
    caveat: "Measures Google's Gemini API stack, not ChatGPT Search or Perplexity. Experimental bracketed extraction prompts may differ slightly from consumer AI Mode wrappers."
  },
  {
    id: "web-arxiv",
    category: "Web",
    title: "A Critical Survey of Generative Engine Optimization (2023 to 2026)",
    publisher: "Olivier Martinez, Sciences Po (arXiv cs.IR)",
    url: "https://arxiv.org/abs/2607.14035",
    focus: "GEO",
    arch: null,
    archFilter: null,
    runtimes: null,
    freshness: "Submitted July 15, 2026 (arXiv:2607.14035v1, reviewing 45 peer-reviewed studies and preprints published through July 14, 2026).",
    evidence: "Models generative search as a 9-stage stochastic pipeline. Shows that 2023 and 2024 GEO citation gains hold only inside a fixed retrieval context, no technique demonstrates stable cross-platform causal lift on discoverability, citation-style rewrites can hurt upstream retrieval, and valid experiments must measure variance across run, paraphrase, date, and engine.",
    startLabel: "Read open-access arXiv paper (arXiv:2607.14035):",
    startCommand: "https://arxiv.org/abs/2607.14035",
    startUrl: "https://arxiv.org/abs/2607.14035",
    caveat: "Written as an academic information-retrieval survey, with no hands-on CMS playbooks. Its July 14, 2026 cutoff predates Gemini 4 Hydrogen and the Dec 2026 Search Console Query Groups release."
  },
  {
    id: "web-ipullrank",
    category: "Web",
    title: "The AI Search Manual (Relevance Engineering Playbook)",
    publisher: "Michael King, Fajr Muhammad, Garrett Sussman, and Annie Cushing, iPullRank",
    url: "https://ipullrank.com/ai-search-manual",
    focus: "Hybrid",
    arch: null,
    archFilter: null,
    runtimes: null,
    freshness: "Chapter 09 (The GEO Core) updated Nov 24, 2026; Chapter 08 (Query Fan-Out and Source Aggregation) updated Nov 18, 2026 (covering GPT-5.6 site:-scoped sub-queries).",
    evidence: "An un-gated 24-chapter, 7-appendix manual connecting information-retrieval mechanics (embeddings, RAG, 5 to 20 sub-retrieval Planner/Router/Critic loops, GPT-5.6's July 2026 shift to site:-scoped sub-queries) with operational appendices, retrieval-simulation prompts, passage-level extractability, claim scoping, and internal knowledge graph architecture.",
    startLabel: "Read Chapter 09: How to Appear in AI Search Results (The GEO Core):",
    startCommand: "https://ipullrank.com/ai-search-manual/geo",
    startUrl: "https://ipullrank.com/ai-search-manual/geo",
    caveat: "Published by an enterprise consultancy promoting its Relevance Engineering positioning. Early narrative chapters mix older third-party forecasts with 2026 IR breakdowns."
  },
  {
    id: "skill-marketingskills",
    category: "Skill",
    title: "coreyhaines31/marketingskills",
    publisher: "Corey Haines (MIT License, 63.8k GitHub stars)",
    url: "https://github.com/coreyhaines31/marketingskills",
    focus: "Hybrid",
    arch: "Pure Markdown SKILL.md",
    archFilter: "Pure Markdown SKILL.md",
    runtimes: "Runtime-agnostic Agent Skills spec (SKILL.md + references/); Claude Code, OpenAI Codex, Cursor, Windsurf, GitHub Copilot, Claude Web, Perplexity Computer.",
    freshness: "Release v2.14.30 on December 1, 2026 (following v2.14.29 on Nov 26, 2026; ai-seo updated Nov 19, 2026).",
    evidence: "Ranked #3 overall in the Nov 11, 2026 community benchmark (15/16 defects detected, 0 false claims, 1 minute). Its 6 search skills (seo-audit, ai-seo, site-architecture, programmatic-seo, schema, link-building) reflect the May 7, 2026 FAQ rich-result retirement and enforce 'not measured' labels for unchecked items.",
    startLabel: "Install seo-audit and ai-seo via Agent Skills CLI:",
    startCommand: "npx skills add coreyhaines31/marketingskills --skill seo-audit --skill ai-seo",
    startUrl: "https://github.com/coreyhaines31/marketingskills",
    caveat: "Includes no bundled crawlers or live APIs (missed an HTTP X-Robots-Tag: noindex header in the Nov 2026 benchmark). Only 6 to 7 of its 33 skills target SEO or GEO."
  },
  {
    id: "skill-aaron",
    category: "Skill",
    title: "aaron-he-zhu/aaron-marketing-skills (seo-geo)",
    publisher: "Aaron He Zhu (Apache-2.0, 3.2k GitHub stars)",
    url: "https://github.com/aaron-he-zhu/aaron-marketing-skills",
    focus: "Hybrid",
    arch: "Pure Markdown SKILL.md",
    archFilter: "Pure Markdown SKILL.md",
    runtimes: "Runtime-agnostic Agent Skills spec (npx skills add) supporting Claude Code, Codex, Cursor, OpenCode, Gemini CLI, Copilot CLI, OpenClaw, Hermes, Antigravity, Grok, and 70+ hosts.",
    freshness: "Release v20.2.0 dated October 27, 2026 (published on GitHub Oct 29, 2026; preceded by v20.1.0 on Sept 1, 2026).",
    evidence: "Ranked #1 overall in the Nov 11, 2026 community benchmark and was the only repository to catch all 16/16 planted defects with 0 false claims (5 minutes). Its 16 seo-geo skills run a survey, implement, tune, and evaluate loop with 80-item CORE-EEAT and 40-item CITE auditors, hard veto caps, and strict NEEDS_INPUT rules that block metric fabrication.",
    startLabel: "Install seo-geo discipline via Agent Skills CLI:",
    startCommand: "npx skills add aaron-he-zhu/aaron-marketing-skills",
    startUrl: "https://github.com/aaron-he-zhu/aaron-marketing-skills",
    caveat: "Large 120-skill, 7-discipline monorepo with bilingual EN/ZH frontmatter. Tier 1 static auditors return NOT_SCORED until you supply first-party data."
  },
  {
    id: "skill-squirrelscan",
    category: "Skill",
    title: "squirrelscan/squirrelscan + squirrelscan/skills",
    publisher: "SquirrelScan (MIT License, 341 + 110 GitHub stars)",
    url: "https://github.com/squirrelscan/squirrelscan",
    focus: "Hybrid",
    arch: "Free-API / MCP",
    archFilter: "Free-API / MCP",
    runtimes: "Claude Code, Cursor, OpenAI Codex, GitHub Copilot, Gemini CLI, OpenCode, Amp, and any Agent Skills / Plugins 1.0.0 or MCP client.",
    freshness: "Core CLI release v0.0.191 on November 26, 2026 (v0.0.187 on Nov 19, 2026); squirrelscan/skills updated November 27, 2026.",
    evidence: "Ranked #4 overall and #1 among CLI and MCP crawlers in the Nov 11, 2026 benchmark (15/16 defects, 0 false claims, 2 minutes). Runs 350 to 370+ deterministic rules across 22 categories, including 64-bit simhash near-duplicate clustering (added Nov 19, 2026), JSON-LD Entity Maps, leaked-secret checks, and an agent-experience-audit.",
    startLabel: "Install CLI and portable Agent Skills:",
    startCommand: "npm install -g squirrelscan && npx skills add squirrelscan/skills",
    startUrl: "https://github.com/squirrelscan/squirrelscan",
    caveat: "The local CLI, crawler, and rules engine are MIT open source, while cloud browser rendering (for heavy JS SPAs) and team dashboards are hosted commercial services. Missed a 404 hreflang in the benchmark."
  },
  {
    id: "skill-claudeseo",
    category: "Skill",
    title: "AgriciDaniel/claude-seo",
    publisher: "Daniel Agrici (MIT License, 33.9k GitHub stars)",
    url: "https://github.com/AgriciDaniel/claude-seo",
    focus: "Hybrid",
    arch: "Free-API / MCP",
    archFilter: "Free-API / MCP",
    runtimes: "Claude Code 1.0.33+ (Python 3.11 to 3.14, Node.js 22+, Chromium for full multi-agent execution; individual SKILL.md files are readable Markdown).",
    freshness: "Release v2.7.1 on December 1, 2026 (commit f317970), right after v2.7.0 on Nov 30, 2026 and v2.6.x security releases in Nov 2026.",
    evidence: "Coordinates 29 sub-skills and 20 Sonnet subagents covering technical SEO, JS-gap rendering, schema, E-E-A-T, SQLite drift monitoring, seo-geo, and seo-agentic (WebMCP and accessibility trees). Releases v2.6.1 through v2.7.1 patched 10 security advisories, locked uv.lock dependencies, added the validate_audit_data.py Honesty Gate, and updated for the Nov 24, 2026 Core Update.",
    startLabel: "Install inside Claude Code:",
    startCommand: "/plugin marketplace add AgriciDaniel/claude-seo && /plugin install claude-seo@agricidaniel-claude-seo",
    startUrl: "https://github.com/AgriciDaniel/claude-seo",
    caveat: "Tightly tied to Claude Code with a heavy local setup (Python 3.11+, Node 22+, Chromium). In the pre-v2.7 benchmark it caught 12/16 issues with 3 false claims on robots.txt-blocked routes."
  },
  {
    id: "skill-iannuttall",
    category: "Skill",
    title: "iannuttall/seo",
    publisher: "Ian Nuttall (Apache-2.0, 659 GitHub stars)",
    url: "https://github.com/iannuttall/seo",
    focus: "Hybrid",
    arch: "Free-API / MCP",
    archFilter: "Free-API / MCP",
    runtimes: "Claude Code, OpenAI Codex, ChatGPT, Cursor, Claude Desktop, VS Code, any local or remote MCP client, and programmatic TypeScript import.",
    freshness: "Verified repository commits through November 18, 2026 (PRIVACY.md and fix(research) on Nov 18, 2026; GitHub push Nov 14, 2026).",
    evidence: "Caught 12/16 planted defects with 0 false claims in 1 minute in the Nov 11, 2026 benchmark. Encodes practitioner rules directly inside skills/seo/SKILL.md: stateful 'seo next' issue tracking, 7-day URL Inspection quota caching, AI-agent readability checks, copy linting, and explicit instructions not to blame Google updates without evidence.",
    startLabel: "Install global CLI and local MCP server:",
    startCommand: "npm i -g seo && seo start",
    startUrl: "https://github.com/iannuttall/seo",
    caveat: "Local crawls run only on the local CLI or MCP (not the hosted remote endpoint). Competitive research ('seo research') requires paid DataForSEO or Ahrefs keys or hosted usage."
  },
  {
    id: "skill-mcpgsc",
    category: "Skill",
    title: "AminForou/mcp-gsc",
    publisher: "Amin Foroutan (MIT License, 2.3k GitHub stars)",
    url: "https://github.com/AminForou/mcp-gsc",
    focus: "Classic SEO",
    arch: "Free-API / MCP",
    archFilter: "Free-API / MCP",
    runtimes: "Claude Desktop, Claude Code, Cursor, OpenAI Codex CLI, Gemini CLI, ChatGPT, Grok, Antigravity, and any stdio MCP client (Python 3.11+ via uvx).",
    freshness: "Release v0.4.2 in November 2026 (last GitHub push November 6, 2026; preceded by 2026 releases v0.3.1, v0.3.0, and v0.2.2).",
    evidence: "Google still has no official GSC MCP server as of late Nov 2026, making mcp-gsc the most widely used open-source connector (2.3k stars). Exposes 20 tools including 25,000-row Search Analytics, period comparisons, sitemap diagnostics, and 10-URL batch inspection, with read-only OAuth scopes by default and worker-thread execution.",
    startLabel: "Run via uvx in your MCP client config:",
    startCommand: "uvx mcp-search-console",
    startUrl: "https://github.com/AminForou/mcp-gsc",
    caveat: "Requires manual Google Cloud Console OAuth or Service Account setup and Python 3.11+. Inherits GSC API limits (2,000 inspections/day, 2 to 3 day lag); README cross-promotes a paid hosted service."
  },
  {
    id: "skill-dataforseo",
    category: "Skill",
    title: "dataforseo/mcp-server-typescript",
    publisher: "DataForSEO (Apache-2.0, 262 stars, 23.8K weekly npm downloads)",
    url: "https://github.com/dataforseo/mcp-server-typescript",
    focus: "Hybrid",
    arch: "Open-source MCP (requires paid DataForSEO API)",
    archFilter: "Paid API Flagged",
    runtimes: "Claude Desktop, Claude Code, Cursor, ChatGPT, OpenAI Codex CLI, Gemini CLI, Docker, Cloudflare Workers, plus standalone CLI + SKILL.md mode.",
    freshness: "npm release v3.1.3 on October 2, 2026 (GitHub pushed November 2, 2026; ground-up v3 architecture launched August 17 to 18, 2026).",
    evidence: "Highest npm adoption among SEO data MCPs (23,858 weekly downloads; graded A [94/100] on v3.1.3 in Nov 18, 2026 MCP Server Reviews). Its v3 design cuts MCP context bloat by replacing 89 static tools with 4 dynamic tools (docs_index, docs_list_sections, docs_search, api_request) plus a zero-MCP CLI SKILL.md mode.",
    startLabel: "Run local stdio MCP or index docs in CLI mode:",
    startCommand: "npx dataforseo-mcp-server@latest",
    startUrl: "https://github.com/dataforseo/mcp-server-typescript",
    caveat: "Requires a paid DataForSEO prepaid balance ($50 minimum top-up after $1 trial) with runaway-loop spend risk. Sept to Oct 2026 'poisoned SERPs' intermittently skewed 8% to 27% of third-party SERP API queries."
  }
];

const EMPIRICAL_STUDIES = {
  ctr: {
    source: "Seer Interactive, Apr 2026 (5.47M queries)",
    title: "Organic CTR on AIO and non-AIO queries (Jan 2025 to Feb 2026)",
    kind: "line",
    xLabels: ["Jan 2025", "Dec 2025", "Feb 2026"],
    yMax: 4.5,
    yTicks: [0, 1, 2, 3, 4],
    unit: "%",
    series: [
      { name: "Non-AIO queries organic CTR", color: "#1447E6", values: [2.8, 3.3, 3.8] },
      { name: "AIO queries organic CTR", color: "#B93815", values: [3.2, 1.3, 2.4] }
    ],
    note: "Across 53 brands, 5.47M queries, and 2.43B organic impressions, organic CTR on AIO queries dropped from 3.2% in Jan 2025 to 1.3% in Dec 2025, then rose 85% to 2.4% in Feb 2026. Over the same span, organic CTR on non-AIO queries climbed from 2.8% to 3.8%, reaching 4.91% on informational queries without an AI Overview.",
    tableHeaders: ["Period", "AIO organic CTR", "Non-AIO organic CTR"],
    tableRows: [
      ["Jan 2025 (start)", "3.2%", "2.8%"],
      ["Dec 2025 (floor)", "1.3%", "3.3%"],
      ["Feb 2026 (rebound)", "2.4%", "3.8%"]
    ]
  },
  mentions: {
    source: "Ahrefs Data Science, Nov 2026 (10,000 brands, 260M prompts)",
    title: "Off-site brand mentions and AI visibility (Spearman r)",
    kind: "hbar",
    xMax: 0.85,
    items: [
      { label: "Reddit thread mentions", value: 0.75, display: "0.75", color: "#1447E6" },
      { label: "Domain web mentions", value: 0.70, display: "0.70", color: "#2B5CE6" },
      { label: "Webpage mentions", value: 0.70, display: "0.70", color: "#2B5CE6" },
      { label: "Traffic-weighted mentions", value: 0.70, display: "0.70", color: "#2B5CE6" },
      { label: "News and press coverage", value: 0.67, display: "0.67", color: "#475569" },
      { label: "YouTube mentions", value: 0.64, display: "0.64", color: "#64748B" },
      { label: "TikTok mentions", value: 0.60, display: "0.60", color: "#7C8BA1" }
    ],
    note: "Controlling for brand search volume across 50 bands, ranking Reddit thread mentions correlated most closely with AI visibility at 0.75 Spearman (10x Reddit mentions aligned with 5.5x AI mentions), ahead of domain and webpage mentions (0.70) and news coverage (0.67).",
    tableHeaders: ["Mention channel", "Spearman r"],
    tableRows: [
      ["Reddit thread mentions", "0.75"],
      ["Domain web mentions", "0.70"],
      ["Webpage mentions", "0.70"],
      ["Traffic-weighted mentions", "0.70"],
      ["News and press coverage", "0.67"],
      ["YouTube mentions", "0.64"],
      ["TikTok mentions", "0.60"]
    ]
  },
  signals: {
    source: "RESONEO Research Lab, Nov 2026 (RankLab)",
    title: "Google RankLab signal sets by subsystem",
    kind: "hbar",
    xMax: 185,
    items: [
      { label: "Total per-result signal sets", value: 167, display: "167", color: "#1E293B" },
      { label: "Total per-query signal sets", value: 138, display: "138", color: "#475569" },
      { label: "Gen-AI (magi) signal sets", value: 45, display: "45", color: "#1447E6" },
      { label: "Image signal sets", value: 17, display: "17", color: "#64748B" },
      { label: "Video signal sets", value: 14, display: "14", color: "#94A3B8" }
    ],
    note: "RESONEO's November 2026 inspection of Google's RankLab stack mapped 305 signal sets in total (167 per result and 138 per query). Generative AI (magi) accounted for 45 sets (34 per result and 11 per query), exceeding Image (17) and Video (14) sets combined.",
    tableHeaders: ["RankLab subsystem", "Signal sets"],
    tableRows: [
      ["Total per-result signal sets", "167"],
      ["Total per-query signal sets", "138"],
      ["Gen-AI (magi) signal sets", "45"],
      ["Image signal sets", "17"],
      ["Video signal sets", "14"]
    ]
  },
  causal: {
    source: "Ahrefs DiD and Seer First-Citation, May 2026",
    title: "Controlled schema test lift and first-citation share (%)",
    kind: "diverging",
    minVal: -6,
    maxVal: 24,
    items: [
      { label: "Schema DiD: AI Mode lift", value: 2.4, display: "+2.4%", color: "#64748B" },
      { label: "Schema DiD: ChatGPT lift", value: 2.2, display: "+2.2%", color: "#64748B" },
      { label: "Schema DiD: AIO lift", value: -4.6, display: "-4.6%", color: "#B93815" },
      { label: "First-citation share: Reddit (0% bios)", value: 20.4, display: "20.4%", color: "#1447E6" },
      { label: "First-citation share: 'Perfect SEO' (76% bios)", value: 1.94, display: "1.94%", color: "#8A4B08" }
    ],
    note: "In Ahrefs' matched Difference-in-Differences test (1,885 pages adding JSON-LD against 4,000 matched controls over 30 days), adding schema produced no statistically significant citation lift (+2.4% AI Mode, +2.2% ChatGPT, -4.6% AIO). Seer's May 28, 2026 study found that publishers with author bios on 76% of pages held 1.94% of first-citation share while Reddit held 20.4%.",
    tableHeaders: ["Measurement", "Result"],
    tableRows: [
      ["Schema DiD: AI Mode lift", "+2.4%"],
      ["Schema DiD: ChatGPT lift", "+2.2%"],
      ["Schema DiD: AIO lift", "-4.6%"],
      ["First-citation share: Reddit (0% bios)", "20.4%"],
      ["First-citation share: 'Perfect SEO' (76% bios)", "1.94%"]
    ]
  }
};

const BENCHMARK_VIEWS = {
  accuracy: {
    title: "Defects caught and false claims across six SEO skills",
    series: [
      { name: "Defects caught (of 16)", color: "#1447E6" },
      { name: "False claims (hallucinations)", color: "#B93815" }
    ],
    rows: [
      { label: "aaron-marketing-skills", a: 16, b: 0, aTxt: "16/16", bTxt: "0" },
      { label: "marketingskills", a: 15, b: 0, aTxt: "15/16", bTxt: "0" },
      { label: "squirrelscan", a: 15, b: 0, aTxt: "15/16", bTxt: "0" },
      { label: "iannuttall/seo", a: 12, b: 0, aTxt: "12/16", bTxt: "0" },
      { label: "claude-seo (pre-v2.7)", a: 12, b: 3, aTxt: "12/16", bTxt: "3" },
      { label: "seo-audit-skill", a: 9, b: 6, aTxt: "9/16", bTxt: "6" }
    ],
    maxVal: 18,
    note: "Evaluated in zhuyansen/awesome-claude-seo-skills (Nov 11, 2026) using Claude Code (Opus 5.5) on a 9-page test site with 16 planted defects. Pure Markdown skills (aaron-marketing-skills at 16/16, marketingskills at 15/16), local CLI squirrelscan (15/16), and iannuttall/seo (12/16) reported 0 false claims. Pre-v2.7 claude-seo and seo-audit-skill introduced 3 and 6 false claims."
  },
  speed: {
    title: "Audit runtime (minutes) and defects caught for 0-false-claim tools",
    series: [
      { name: "Defects caught (of 16)", color: "#1447E6" },
      { name: "Audit runtime (minutes)", color: "#8A4B08" }
    ],
    rows: [
      { label: "marketingskills (63.8k stars)", a: 15, b: 1, aTxt: "15/16", bTxt: "1 min" },
      { label: "iannuttall/seo (659 stars)", a: 12, b: 1, aTxt: "12/16", bTxt: "1 min" },
      { label: "squirrelscan (451 stars)", a: 15, b: 2, aTxt: "15/16", bTxt: "2 min" },
      { label: "aaron-marketing-skills (3.2k stars)", a: 16, b: 5, aTxt: "16/16", bTxt: "5 min" }
    ],
    maxVal: 18,
    note: "marketingskills (63.8k GitHub stars) and iannuttall/seo finished full audits in 1 minute with 0 false claims. squirrelscan ran 350 to 370+ deterministic rules locally in 2 minutes, and aaron-marketing-skills caught all 16 defects in 5 minutes."
  }
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderLegend(containerId, items, isLine) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!items || items.length === 0) {
    el.innerHTML = "";
    return;
  }
  el.innerHTML = items
    .map(
      (s) =>
        `<span class="legend-item"><span class="legend-swatch ${
          isLine ? "legend-swatch--line" : ""
        }" style="background:${s.color}"></span>${escapeHtml(s.name)}</span>`
    )
    .join("");
}

function renderLineSvg(study) {
  const W = 720;
  const H = 260;
  const pad = { top: 24, right: 56, bottom: 38, left: 48 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const xPos = (i) => pad.left + (i / (study.xLabels.length - 1)) * plotW;
  const yPos = (v) => pad.top + plotH - (v / study.yMax) * plotH;

  let parts = [];

  for (const tick of study.yTicks) {
    const y = yPos(tick).toFixed(1);
    parts.push(
      `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="#E2E8F0" stroke-width="1" />`
    );
    parts.push(
      `<text x="${pad.left - 10}" y="${Number(y) + 4}" text-anchor="end" font-size="11.5" fill="#64748B" font-family="IBM Plex Sans, sans-serif">${tick}${study.unit}</text>`
    );
  }

  study.xLabels.forEach((lbl, i) => {
    const x = xPos(i).toFixed(1);
    parts.push(
      `<text x="${x}" y="${H - 12}" text-anchor="middle" font-size="12" font-weight="500" fill="#475569" font-family="IBM Plex Sans, sans-serif">${escapeHtml(lbl)}</text>`
    );
  });

  study.series.forEach((s, sIdx) => {
    const pts = s.values.map((v, i) => `${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`).join(" ");
    parts.push(
      `<polyline fill="none" stroke="${s.color}" stroke-width="2.75" stroke-linejoin="round" stroke-linecap="round" points="${pts}" />`
    );
    s.values.forEach((v, i) => {
      const cx = xPos(i).toFixed(1);
      const cy = yPos(v).toFixed(1);
      // Avoid label overlap at Jan 2025 (3.2 vs 2.8)
      const labelDy = sIdx === 0 && i === 0 ? 18 : sIdx === 1 && i === 0 ? -11 : -11;
      parts.push(`<circle cx="${cx}" cy="${cy}" r="4.5" fill="${s.color}" stroke="#FFFFFF" stroke-width="1.5" />`);
      parts.push(
        `<text x="${cx}" y="${(Number(cy) + labelDy).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="${s.color}" font-family="IBM Plex Sans, sans-serif">${v}${study.unit}</text>`
      );
    });
  });

  return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(study.title)}">${parts.join("")}</svg>`;
}

function renderHBarSvg(study) {
  const W = 720;
  const rowH = 36;
  const pad = { top: 10, right: 64, bottom: 16, left: 215 };
  const H = pad.top + pad.bottom + study.items.length * rowH;
  const plotW = W - pad.left - pad.right;

  let parts = [];
  parts.push(
    `<line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${H - pad.bottom}" stroke="#CBD5E1" stroke-width="1" />`
  );

  study.items.forEach((item, i) => {
    const y = pad.top + i * rowH;
    const barY = y + 8;
    const barH = 20;
    const barW = Math.max(2, (item.value / study.xMax) * plotW);

    parts.push(
      `<text x="${pad.left - 12}" y="${barY + 14}" text-anchor="end" font-size="12.5" fill="#1E293B" font-family="IBM Plex Sans, sans-serif">${escapeHtml(item.label)}</text>`
    );
    parts.push(
      `<rect x="${pad.left}" y="${barY}" width="${barW.toFixed(1)}" height="${barH}" rx="2" fill="${item.color}" />`
    );
    parts.push(
      `<text x="${(pad.left + barW + 8).toFixed(1)}" y="${barY + 14}" text-anchor="start" font-size="12.5" font-weight="600" fill="#111827" font-family="IBM Plex Sans, sans-serif">${escapeHtml(item.display)}</text>`
    );
  });

  return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(study.title)}">${parts.join("")}</svg>`;
}

function renderDivergingSvg(study) {
  const W = 720;
  const rowH = 40;
  const pad = { top: 14, right: 68, bottom: 20, left: 268 };
  const H = pad.top + pad.bottom + study.items.length * rowH;
  const plotW = W - pad.left - pad.right;
  const span = study.maxVal - study.minVal;
  const xFor = (v) => pad.left + ((v - study.minVal) / span) * plotW;
  const zeroX = xFor(0);

  let parts = [];
  parts.push(
    `<line x1="${zeroX.toFixed(1)}" y1="${pad.top - 4}" x2="${zeroX.toFixed(1)}" y2="${H - pad.bottom + 4}" stroke="#94A3B8" stroke-width="1.25" />`
  );
  parts.push(
    `<text x="${zeroX.toFixed(1)}" y="${H - 4}" text-anchor="middle" font-size="11" fill="#64748B" font-family="IBM Plex Sans, sans-serif">0%</text>`
  );

  study.items.forEach((item, i) => {
    const y = pad.top + i * rowH;
    const barY = y + 9;
    const barH = 20;
    const valX = xFor(item.value);
    const rx = Math.min(zeroX, valX);
    const rw = Math.max(2, Math.abs(valX - zeroX));
    const isNeg = item.value < 0;

    parts.push(
      `<text x="${pad.left - 12}" y="${barY + 14}" text-anchor="end" font-size="12" fill="#1E293B" font-family="IBM Plex Sans, sans-serif">${escapeHtml(item.label)}</text>`
    );
    parts.push(
      `<rect x="${rx.toFixed(1)}" y="${barY}" width="${rw.toFixed(1)}" height="${barH}" rx="2" fill="${item.color}" />`
    );
    const labelX = isNeg ? rx - 7 : rx + rw + 7;
    const anchor = isNeg ? "end" : "start";
    parts.push(
      `<text x="${labelX.toFixed(1)}" y="${barY + 14}" text-anchor="${anchor}" font-size="12" font-weight="600" fill="${isNeg ? "#B93815" : "#111827"}" font-family="IBM Plex Sans, sans-serif">${escapeHtml(item.display)}</text>`
    );
  });

  return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(study.title)}">${parts.join("")}</svg>`;
}

function renderGroupedBarSvg(view) {
  const W = 720;
  const rowH = 44;
  const pad = { top: 8, right: 66, bottom: 16, left: 222 };
  const H = pad.top + pad.bottom + view.rows.length * rowH;
  const plotW = W - pad.left - pad.right;

  let parts = [];
  parts.push(
    `<line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${H - pad.bottom}" stroke="#CBD5E1" stroke-width="1" />`
  );

  view.rows.forEach((row, i) => {
    const y = pad.top + i * rowH;
    const bar1W = Math.max(2, (row.a / view.maxVal) * plotW);
    const bar2W = row.b > 0 ? Math.max(6, (row.b / view.maxVal) * plotW) : 0;

    parts.push(
      `<text x="${pad.left - 12}" y="${y + 23}" text-anchor="end" font-size="12.5" fill="#1E293B" font-family="IBM Plex Sans, sans-serif">${escapeHtml(row.label)}</text>`
    );
    parts.push(
      `<rect x="${pad.left}" y="${y + 6}" width="${bar1W.toFixed(1)}" height="13" rx="2" fill="${view.series[0].color}" />`
    );
    parts.push(
      `<text x="${(pad.left + bar1W + 7).toFixed(1)}" y="${y + 17}" font-size="11.5" font-weight="600" fill="#111827" font-family="IBM Plex Sans, sans-serif">${escapeHtml(row.aTxt)}</text>`
    );

    if (bar2W > 0) {
      parts.push(
        `<rect x="${pad.left}" y="${y + 22}" width="${bar2W.toFixed(1)}" height="12" rx="2" fill="${view.series[1].color}" />`
      );
      parts.push(
        `<text x="${(pad.left + bar2W + 7).toFixed(1)}" y="${y + 32}" font-size="11.5" font-weight="600" fill="${view.series[1].color}" font-family="IBM Plex Sans, sans-serif">${escapeHtml(row.bTxt)}</text>`
      );
    } else {
      parts.push(
        `<text x="${pad.left + 6}" y="${y + 32}" font-size="11" fill="#0F6B4B" font-weight="500" font-family="IBM Plex Sans, sans-serif">0 false claims</text>`
      );
    }
  });

  return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(view.title)}">${parts.join("")}</svg>`;
}

function selectEmpiricalStudy(key) {
  const study = EMPIRICAL_STUDIES[key];
  if (!study) return;

  document.querySelectorAll("[data-study-tab]").forEach((btn) => {
    const active = btn.dataset.studyTab === key;
    btn.setAttribute("aria-selected", active ? "true" : "false");
    btn.classList.toggle("is-active", active);
  });

  document.getElementById("study-title").textContent = study.title;
  document.getElementById("study-source").textContent = study.source;
  document.getElementById("study-note").textContent = study.note;

  const stage = document.getElementById("empirical-chart-stage");
  if (study.kind === "line") {
    renderLegend("empirical-legend", study.series, true);
    stage.innerHTML = renderLineSvg(study);
  } else if (study.kind === "hbar") {
    renderLegend("empirical-legend", [], false);
    stage.innerHTML = renderHBarSvg(study);
  } else {
    renderLegend("empirical-legend", [], false);
    stage.innerHTML = renderDivergingSvg(study);
  }

  const tbody = document.getElementById("study-table-body");
  const thead = document.getElementById("study-table-head");
  if (thead && tbody) {
    thead.innerHTML = `<tr>${study.tableHeaders.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>`;
    tbody.innerHTML = study.tableRows
      .map((r) => `<tr>${r.map((c, idx) => `<td${idx > 0 ? ' class="num"' : ""}>${escapeHtml(c)}</td>`).join("")}</tr>`)
      .join("");
  }
}

function selectBenchmarkView(mode) {
  const view = BENCHMARK_VIEWS[mode];
  if (!view) return;

  document.querySelectorAll("[data-bench-tab]").forEach((btn) => {
    const active = btn.dataset.benchTab === mode;
    btn.setAttribute("aria-selected", active ? "true" : "false");
    btn.classList.toggle("is-active", active);
  });

  document.getElementById("benchmark-title").textContent = view.title;
  document.getElementById("benchmark-note").textContent = view.note;
  renderLegend("benchmark-legend", view.series, false);
  document.getElementById("benchmark-chart-stage").innerHTML = renderGroupedBarSvg(view);
}

function switchTelemetryTab(tab) {
  document.querySelectorAll("[data-telemetry-tab]").forEach((btn) => {
    const active = btn.dataset.telemetryTab === tab;
    btn.setAttribute("aria-selected", active ? "true" : "false");
    btn.classList.toggle("is-active", active);
  });

  const crawlerPanel = document.getElementById("panel-crawler");
  const groundingPanel = document.getElementById("panel-grounding");
  if (crawlerPanel && groundingPanel) {
    crawlerPanel.hidden = tab !== "crawler";
    groundingPanel.hidden = tab !== "grounding";
  }
}

/* Directory filtering over statically rendered rows */
const filterState = {
  category: "All",
  focus: "All",
  arch: "All",
  search: ""
};

function applyDirectoryFilters() {
  const rows = document.querySelectorAll("#resource-list .resource-row");
  const q = filterState.search.trim().toLowerCase();
  let visibleCount = 0;

  rows.forEach((row) => {
    const cat = row.dataset.category;
    const focus = row.dataset.focus;
    const arch = row.dataset.arch || "";
    const hay = row.dataset.search || "";

    let show = true;
    if (filterState.category !== "All" && cat !== filterState.category) show = false;
    if (filterState.focus !== "All" && focus !== filterState.focus) show = false;
    if (filterState.arch !== "All" && (cat !== "Skill" || arch !== filterState.arch)) show = false;
    if (q && !hay.includes(q)) show = false;

    row.hidden = !show;
    if (show) visibleCount += 1;
  });

  const counter = document.getElementById("results-counter");
  if (counter) {
    counter.textContent = `Showing ${visibleCount} of ${rows.length} sources`;
  }

  const listEl = document.getElementById("resource-list");
  const emptyEl = document.getElementById("directory-empty");
  if (listEl && emptyEl) {
    listEl.hidden = visibleCount === 0;
    emptyEl.hidden = visibleCount > 0;
  }
}

function syncFilterButtons() {
  document.querySelectorAll("[data-cat-filter]").forEach((btn) => {
    const active = btn.dataset.catFilter === filterState.category;
    btn.setAttribute("aria-pressed", active ? "true" : "false");
    btn.classList.toggle("is-active", active);
  });
  document.querySelectorAll("[data-arch-filter]").forEach((btn) => {
    const active = btn.dataset.archFilter === filterState.arch;
    btn.setAttribute("aria-pressed", active ? "true" : "false");
    btn.classList.toggle("is-active", active);
  });
}

function jumpToCategory(category) {
  filterState.category = category;
  filterState.arch = "All";
  syncFilterButtons();
  applyDirectoryFilters();
  const dir = document.getElementById("directory");
  if (dir) dir.scrollIntoView({ behavior: "smooth" });
}

function resetDirectoryFilters() {
  filterState.category = "All";
  filterState.focus = "All";
  filterState.arch = "All";
  filterState.search = "";
  const searchEl = document.getElementById("search-input");
  const focusEl = document.getElementById("focus-select");
  if (searchEl) searchEl.value = "";
  if (focusEl) focusEl.value = "All";
  syncFilterButtons();
  applyDirectoryFilters();
}

/* Native <dialog> dossier */
function openDossier(id) {
  const item = RESOURCES.find((r) => r.id === id);
  const dialog = document.getElementById("dossier-dialog");
  if (!item || !dialog) return;

  const badgeParts = [
    `<span class="tag tag--${item.category.toLowerCase()}">${escapeHtml(item.category === "Skill" ? "LLM skill / MCP" : item.category)}</span>`,
    `<span class="tag">${escapeHtml(item.focus)}</span>`
  ];
  if (item.arch) {
    const cls = item.archFilter === "Paid API Flagged" ? "tag tag--paid" : "tag";
    badgeParts.push(`<span class="${cls}">${escapeHtml(item.arch)}</span>`);
  }

  document.getElementById("dossier-tags").innerHTML = badgeParts.join("");
  document.getElementById("dossier-title").textContent = item.title;
  document.getElementById("dossier-publisher").textContent = item.publisher;
  document.getElementById("dossier-freshness").textContent = item.freshness;

  const rtBlock = document.getElementById("dossier-runtimes-block");
  if (item.runtimes) {
    rtBlock.hidden = false;
    document.getElementById("dossier-runtimes").textContent = item.runtimes;
  } else {
    rtBlock.hidden = true;
  }

  document.getElementById("dossier-evidence").textContent = item.evidence;
  document.getElementById("dossier-start-label").textContent = item.startLabel;
  document.getElementById("dossier-start-cmd").textContent = item.startCommand;
  document.getElementById("dossier-caveat").textContent = item.caveat;
  document.getElementById("dossier-link").href = item.startUrl || item.url;

  const copyBtn = document.getElementById("dossier-copy-btn");
  copyBtn.dataset.copy = item.startCommand;

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

/* Stack configurator */
function updateStackConfigurator() {
  const runtime = document.getElementById("cfg-runtime").value;
  const budget = document.getElementById("cfg-budget").value;

  let primary = "";
  let secondary = "";
  let commands = "";
  let rationale = "";
  let guardrail = "";

  if (budget === "zero-dep") {
    primary = "aaron-he-zhu/aaron-marketing-skills (#1 accuracy: 16/16 defects, 0 false claims)";
    secondary = "coreyhaines31/marketingskills (#3 accuracy: 15/16 defects, 1-minute runtime, May 2026 FAQ schema rules)";
    commands = "npx skills add aaron-he-zhu/aaron-marketing-skills\nnpx skills add coreyhaines31/marketingskills --skill seo-audit --skill ai-seo";
    rationale = "No external dependencies or API keys. Combines Aaron's 80-item CORE-EEAT and 40-item CITE auditors with Corey Haines' technical and schema checklists.";
    guardrail = "Pure Markdown skills ship with no live crawler. Provide exported HTML, server logs, or Search Console CSVs so the static auditors do not return NOT_SCORED.";
  } else if (budget === "free-api") {
    if (runtime === "claude-code") {
      primary = "AgriciDaniel/claude-seo (v2.7.1: 29 sub-skills, 20 Sonnet subagents, Honesty Gate)";
      secondary = "squirrelscan/squirrelscan + squirrelscan/skills (350+ local deterministic rules, 64-bit simhash)";
      commands = "/plugin marketplace add AgriciDaniel/claude-seo\n/plugin install claude-seo@agricidaniel-claude-seo\nnpm install -g squirrelscan && npx skills add squirrelscan/skills";
      rationale = "Pairs Claude Code's multi-agent SEO and GEO orchestrator (GSC, PSI, CrUX, GA4, WebMCP) with SquirrelScan's local CLI crawler for deterministic near-duplicate and AI-bot checks.";
      guardrail = "Verify routes blocked by robots.txt manually (pre-v2.7 claude-seo made false claims on blocked paths) and keep Google OAuth scopes read-only.";
    } else if (runtime === "mcp-desktop") {
      primary = "AminForou/mcp-gsc (v0.4.2: 20 Google Search Console MCP tools, read-only OAuth default)";
      secondary = "iannuttall/seo (local CLI and MCP with 7-day URL Inspection quota caching and Bing/IndexNow)";
      commands = "uvx mcp-search-console\nnpm i -g seo && seo start";
      rationale = "Connects first-party Google Search Console (up to 25,000 rows per request) and Bing Webmaster Tools directly to desktop MCP clients with no third-party subscription fees.";
      guardrail = "Requires Python 3.11+ and a Google Cloud Desktop OAuth or Service Account JSON file. Leave GSC_ALLOW_DESTRUCTIVE unset to protect sitemaps and indexing state.";
    } else {
      primary = "squirrelscan/squirrelscan + squirrelscan/skills (#1 CLI crawler: 15/16 defects, 0 false claims)";
      secondary = "iannuttall/seo (stateful 'seo next' loop, local MCP, and GSC/Bing integration)";
      commands = "npm install -g squirrelscan && npx skills add squirrelscan/skills\nnpm i -g seo && seo start";
      rationale = "Runs deterministic local site crawls (350+ rules, JSON-LD Entity Map, agent-experience-audit) alongside cross-session issue tracking in Cursor, Codex, and Gemini CLI.";
      guardrail = "Heavy client-side SPAs may need pre-rendered HTML or hosted browser rendering. Do not run 'seo research' until you have set an API budget.";
    }
  } else {
    primary = "dataforseo/mcp-server-typescript (v3.1.3: 4-tool dynamic schema design, A [94/100] grade)";
    secondary = "AminForou/mcp-gsc + squirrelscan/skills (first-party GSC and local crawl cross-check)";
    commands = "npx dataforseo-mcp-server@latest\nuvx mcp-search-console\nnpx skills add squirrelscan/skills";
    rationale = "Adds live SERP, keyword intent, backlink, and AI mention data through DataForSEO's 4-tool v3 MCP while keeping audits grounded in first-party GSC telemetry.";
    guardrail = "Set hard daily spend caps on your DataForSEO account to stop runaway agent loops, and cross-check SERP positions against GSC because Sept to Oct 2026 poisoned SERPs skewed 8% to 27% of third-party API queries.";
  }

  document.getElementById("cfg-primary").textContent = primary;
  document.getElementById("cfg-secondary").textContent = secondary;
  document.getElementById("cfg-rationale").textContent = rationale;
  document.getElementById("cfg-guardrail").textContent = guardrail;
  document.getElementById("cfg-commands").textContent = commands;
  document.getElementById("cfg-copy-btn").dataset.copy = commands.replace(/\n/g, " && ");
}

/* Clipboard helper with accessible toast */
let toastTimer = null;

function copyToClipboard(text) {
  if (!text) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {}
    document.body.removeChild(ta);
  }

  const toast = document.getElementById("copy-toast");
  if (!toast) return;
  const preview = text.length > 48 ? text.slice(0, 48) + "..." : text;
  toast.textContent = `Copied: ${preview}`;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

/* Scrollspy for left rail navigation */
function initScrollSpy() {
  const links = Array.from(document.querySelectorAll(".rail-links a"));
  if (!links.length || !("IntersectionObserver" in window)) return;

  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const id = "#" + visible.target.id;
      links.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === id));
    },
    { rootMargin: "-15% 0px -65% 0px", threshold: [0.1, 0.4] }
  );

  sections.forEach((s) => observer.observe(s));
}

document.addEventListener("DOMContentLoaded", () => {
  selectEmpiricalStudy("ctr");
  selectBenchmarkView("accuracy");
  updateStackConfigurator();
  initScrollSpy();

  document.querySelectorAll("[data-study-tab]").forEach((btn) => {
    btn.addEventListener("click", () => selectEmpiricalStudy(btn.dataset.studyTab));
  });

  document.querySelectorAll("[data-bench-tab]").forEach((btn) => {
    btn.addEventListener("click", () => selectBenchmarkView(btn.dataset.benchTab));
  });

  document.querySelectorAll("[data-telemetry-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTelemetryTab(btn.dataset.telemetryTab));
  });

  document.querySelectorAll("[data-jump-cat]").forEach((btn) => {
    btn.addEventListener("click", () => jumpToCategory(btn.dataset.jumpCat));
  });

  document.querySelectorAll("[data-cat-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filterState.category = btn.dataset.catFilter;
      if (filterState.category !== "Skill" && filterState.category !== "All") {
        filterState.arch = "All";
      }
      syncFilterButtons();
      applyDirectoryFilters();
    });
  });

  document.querySelectorAll("[data-arch-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filterState.arch = btn.dataset.archFilter;
      if (filterState.arch !== "All") {
        filterState.category = "Skill";
      }
      syncFilterButtons();
      applyDirectoryFilters();
    });
  });

  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      filterState.search = e.target.value;
      applyDirectoryFilters();
    });
  }

  const focusSelect = document.getElementById("focus-select");
  if (focusSelect) {
    focusSelect.addEventListener("change", (e) => {
      filterState.focus = e.target.value;
      applyDirectoryFilters();
    });
  }

  document.querySelectorAll("[data-reset-filters]").forEach((btn) => {
    btn.addEventListener("click", resetDirectoryFilters);
  });

  document.getElementById("cfg-runtime")?.addEventListener("change", updateStackConfigurator);
  document.getElementById("cfg-budget")?.addEventListener("change", updateStackConfigurator);

  // Delegated click for Inspect and Copy buttons
  document.addEventListener("click", (e) => {
    const inspectBtn = e.target.closest("[data-inspect-id]");
    if (inspectBtn) {
      openDossier(inspectBtn.dataset.inspectId);
      return;
    }
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      copyToClipboard(copyBtn.dataset.copy);
    }
  });

  const dialog = document.getElementById("dossier-dialog");
  if (dialog) {
    dialog.querySelectorAll("[data-close-dossier]").forEach((btn) => {
      btn.addEventListener("click", () => dialog.close());
    });
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }
});
