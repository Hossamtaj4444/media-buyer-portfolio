export type CalcCategory = "meta" | "google" | "ecommerce" | "finance";
export type InsightLevel = "excellent" | "good" | "average" | "poor";

export interface CalcField {
  key: string;
  label: string;
  unit?: string;
  placeholder: string;
  min: number;
  step?: number;
  tooltip: string;
}

export interface CalcResult {
  value: number;
  unit: string;
  label: string;
}

export interface CalcInsight {
  level: InsightLevel;
  label: string;
  color: string;
  bg: string;
  message: string;
}

export interface CalcLearning {
  definition: string;
  whyMatters: string;
  benchmark: string;
  goodRange: string;
  badRange: string;
  tips: string[];
  mistakes: string[];
  exampleMeta: string;
  exampleEcom: string;
  faq: { q: string; a: string }[];
}

export interface CalcDefinition {
  id: string;
  category: CalcCategory;
  title: string;
  description: string;
  formula: string;
  formulaExplanation: string;
  fields: CalcField[];
  calc: (v: Record<string, number>) => CalcResult;
  insight: (value: number) => CalcInsight;
  learning: CalcLearning;
  related: string[];
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
const safe = (n: number, d = 0) => (isNaN(n) || !isFinite(n) ? d : n);
const exc = (msg: string): CalcInsight => ({ level: "excellent", label: "Excellent", color: "text-green-400", bg: "bg-green-400/10 border-green-400/30", message: msg });
const goo = (msg: string): CalcInsight => ({ level: "good",      label: "Good",      color: "text-blue-400",  bg: "bg-blue-400/10 border-blue-400/30",  message: msg });
const avg = (msg: string): CalcInsight => ({ level: "average",   label: "Average",   color: "text-yellow-400",bg: "bg-yellow-400/10 border-yellow-400/30",message: msg });
const por = (msg: string): CalcInsight => ({ level: "poor",      label: "Needs Work", color: "text-red-400",  bg: "bg-red-400/10 border-red-400/30",    message: msg });

// ─── All Calculators ──────────────────────────────────────────────────────────
export const CALCULATORS: CalcDefinition[] = [

  // ── META & PERFORMANCE ───────────────────────────────────────────────────────

  {
    id: "cpc", category: "meta", title: "CPC Calculator", description: "Calculate your Cost Per Click from total ad spend and clicks.",
    formula: "CPC = Total Spend ÷ Total Clicks",
    formulaExplanation: "Divide your total ad spend by the number of clicks received. Lower CPC means better efficiency.",
    fields: [
      { key: "spend",  label: "Total Ad Spend",  unit: "$", placeholder: "1000", min: 0, tooltip: "Total amount spent on the campaign" },
      { key: "clicks", label: "Total Clicks",              placeholder: "5000", min: 1, tooltip: "Total number of clicks the ad received" },
    ],
    calc: (v) => ({ value: safe(v.spend / v.clicks), unit: "$", label: "Cost Per Click" }),
    insight: (val) => val < 0.5 ? exc("Excellent CPC! Highly competitive cost.") : val < 1.5 ? goo("Good CPC. Well within industry average.") : val < 3 ? avg("Average CPC. Optimize targeting to reduce cost.") : por("High CPC. Review creatives and audience targeting."),
    learning: {
      definition: "Cost Per Click (CPC) is the price you pay each time a user clicks on your ad. It's one of the most fundamental paid media metrics.",
      whyMatters: "CPC directly impacts your budget efficiency. A lower CPC means you can drive more traffic with the same budget, giving you more conversion opportunities.",
      benchmark: "Industry average CPC on Meta is $0.50–$2.00. Google Search averages $1–$5 depending on niche. E-commerce typically targets under $1.",
      goodRange: "Below $1.50 is generally good for most niches.",
      badRange: "Above $4.00 signals poor targeting, low Quality Score, or high competition.",
      tips: ["Test multiple ad creatives to find the most engaging one", "Use lookalike audiences for lower CPCs", "Narrow targeting by age, interests, or behavior", "Improve your Ad Relevance Score on Meta", "Schedule ads during peak engagement hours"],
      mistakes: ["Targeting too broad an audience", "Using a single ad creative without A/B testing", "Ignoring placement performance — some placements cost more", "Not setting bid caps", "Comparing CPCs across different industries"],
      exampleMeta: "A fashion brand spending $2,000 with 3,000 clicks → CPC = $0.67. Excellent for e-commerce on Meta.",
      exampleEcom: "An online store running Google Shopping gets 500 clicks for $400 → CPC = $0.80, well within profitable range.",
      faq: [
        { q: "What is a good CPC?", a: "Depends on industry. For e-commerce on Meta, under $1.50 is good. On Google Search, under $3 is typical." },
        { q: "How do I lower my CPC?", a: "Improve ad relevance, test new creatives, refine targeting, and improve landing page quality score." },
      ],
    },
    related: ["cpm", "ctr", "cpa", "roas"],
  },

  {
    id: "cpm", category: "meta", title: "CPM Calculator", description: "Calculate the Cost Per 1,000 Impressions for your campaign.",
    formula: "CPM = (Total Spend ÷ Total Impressions) × 1,000",
    formulaExplanation: "CPM tells you how much you pay to show your ad to 1,000 people. Critical for awareness campaigns.",
    fields: [
      { key: "spend",       label: "Total Ad Spend",   unit: "$", placeholder: "500",   min: 0, tooltip: "Total campaign spend" },
      { key: "impressions", label: "Total Impressions",            placeholder: "200000", min: 1, tooltip: "Total times your ad was displayed" },
    ],
    calc: (v) => ({ value: safe((v.spend / v.impressions) * 1000), unit: "$", label: "Cost Per 1,000 Impressions" }),
    insight: (val) => val < 5 ? exc("Excellent CPM! Very low cost to reach audiences.") : val < 15 ? goo("Good CPM. Competitive for most markets.") : val < 30 ? avg("Average CPM. Consider optimizing placements.") : por("High CPM. Auction competition is heavy in this audience."),
    learning: {
      definition: "CPM (Cost Per Mille) measures how much you pay per 1,000 ad impressions. It's the primary metric for reach and brand awareness campaigns.",
      whyMatters: "CPM helps you understand the cost of building awareness. A lower CPM means your ads are reaching more people per dollar spent.",
      benchmark: "Average Meta CPM: $7–$12. Instagram Stories: $5–$9. TikTok: $3–$8. Google Display: $2–$5.",
      goodRange: "Below $10 CPM is generally efficient for awareness.",
      badRange: "Above $25 CPM indicates overcrowded auction or very narrow targeting.",
      tips: ["Broaden targeting slightly to reduce CPM", "Use Advantage+ audiences for algorithm optimization", "Run campaigns during off-peak hours", "Test Reels placements — typically lower CPM than Feed", "Use broad creative formats to capture more inventory"],
      mistakes: ["Running the same creative too long (ad fatigue = higher CPM)", "Over-restricting the audience", "Not testing multiple placements", "Comparing CPM without considering CTR", "Ignoring frequency — too many impressions per user raises CPM"],
      exampleMeta: "$800 spent to reach 120,000 people → CPM = $6.67. Good for a broad awareness campaign.",
      exampleEcom: "A brand using TikTok for awareness: $300 spend, 90,000 impressions → CPM = $3.33. Excellent.",
      faq: [
        { q: "CPM vs CPC — which is better?", a: "CPM is best for awareness. CPC is best for driving traffic with intent." },
        { q: "Why is my CPM increasing?", a: "Ad fatigue, audience saturation, or increased competition in the auction are common causes." },
      ],
    },
    related: ["cpc", "ctr", "reach", "impressions", "frequency"],
  },

  {
    id: "cpa", category: "meta", title: "CPA Calculator", description: "Calculate your Cost Per Acquisition (Cost Per Conversion).",
    formula: "CPA = Total Spend ÷ Total Conversions",
    formulaExplanation: "Divide total spend by the number of conversions. Conversions can be purchases, leads, signups, or any goal action.",
    fields: [
      { key: "spend",       label: "Total Ad Spend",   unit: "$", placeholder: "2000", min: 0, tooltip: "Total campaign spend" },
      { key: "conversions", label: "Total Conversions",            placeholder: "40",   min: 1, tooltip: "Number of goal completions (purchases, leads, etc.)" },
    ],
    calc: (v) => ({ value: safe(v.spend / v.conversions), unit: "$", label: "Cost Per Acquisition" }),
    insight: (val) => val < 10 ? exc("Excellent CPA! Highly efficient acquisition.") : val < 30 ? goo("Good CPA. Well within profitable range.") : val < 60 ? avg("Average CPA. Room to optimize targeting and creatives.") : por("High CPA. Campaign may be unprofitable. Review funnel."),
    learning: {
      definition: "CPA (Cost Per Acquisition) measures how much you spend to acquire one customer or conversion. It's the most important metric for performance campaigns.",
      whyMatters: "CPA tells you directly whether a campaign is profitable. If your CPA exceeds your profit per order, you're losing money.",
      benchmark: "E-commerce: $15–$40 average. Lead gen: $10–$60. SaaS: $50–$300. Compare to your product's profit margin.",
      goodRange: "CPA below 30% of your Average Order Value is generally healthy.",
      badRange: "CPA exceeding your product's profit margin means the campaign is unprofitable.",
      tips: ["Optimize landing pages for higher conversion rate", "Use retargeting for warm audiences — much lower CPA", "Test different offers and creatives", "Implement proper UTM tracking to isolate best-performing ads", "Use Advantage+ shopping campaigns for e-commerce CPA reduction"],
      mistakes: ["Not comparing CPA to product margin", "Judging campaigns too early before optimization", "Ignoring post-click experience", "Not separating cold vs warm audience CPAs", "Running low-budget campaigns and expecting low CPA"],
      exampleMeta: "E-commerce brand: $3,000 spend, 75 purchases → CPA = $40. Product AOV is $120, 50% margin → profitable.",
      exampleEcom: "Lead gen campaign: $1,500 spend, 60 leads → CPA = $25. If lead-to-sale rate is 20%, actual customer cost is $125.",
      faq: [
        { q: "Is $50 CPA good?", a: "Depends on your product. If you sell a $200 item with 50% margin ($100 profit), $50 CPA gives $50 profit — that's good." },
        { q: "How do I lower CPA?", a: "Improve CVR on landing page, refine audience targeting, test better creatives, and retarget past visitors." },
      ],
    },
    related: ["roas", "roi", "conversion-rate", "cpl", "break-even-cpa"],
  },

  {
    id: "ctr", category: "meta", title: "CTR Calculator", description: "Calculate your Click-Through Rate — how often people click your ads.",
    formula: "CTR = (Total Clicks ÷ Total Impressions) × 100",
    formulaExplanation: "CTR percentage shows how compelling your ad is. Higher CTR means stronger creative and targeting alignment.",
    fields: [
      { key: "clicks",      label: "Total Clicks",               placeholder: "2000",   min: 0, tooltip: "Total number of ad clicks" },
      { key: "impressions", label: "Total Impressions",           placeholder: "200000", min: 1, tooltip: "Total times ad was shown" },
    ],
    calc: (v) => ({ value: safe((v.clicks / v.impressions) * 100), unit: "%", label: "Click-Through Rate" }),
    insight: (val) => val >= 3 ? exc("Excellent CTR! Your creative is highly engaging.") : val >= 1.5 ? goo("Good CTR. Above average for most placements.") : val >= 0.5 ? avg("Average CTR. Test new creatives to improve engagement.") : por("Low CTR. Ad creative or targeting needs improvement urgently."),
    learning: {
      definition: "CTR (Click-Through Rate) measures the percentage of people who see your ad and click on it. It reflects how relevant and engaging your creative is to the target audience.",
      whyMatters: "CTR impacts both your campaign cost and quality score. Higher CTR often leads to lower CPC and better ad delivery.",
      benchmark: "Meta Feed: 0.9–2.5%. Instagram Stories: 0.5–1.5%. Google Search: 3–10%. Display: 0.1–0.35%.",
      goodRange: "Above 2% on Meta Feed is excellent. Above 5% on Google Search is strong.",
      badRange: "Below 0.5% on Meta indicates poor creative–audience fit.",
      tips: ["Use strong hooks in the first 3 seconds of video ads", "Test UGC (user-generated content) which typically outperforms polished ads", "Match creative messaging to your audience's pain points", "Use clear CTAs (Shop Now, Learn More, Get Offer)", "Test carousel vs single image vs video formats"],
      mistakes: ["Using stock photos that feel generic", "Weak or no call-to-action", "Mismatched audience and creative (e.g., formal ad to casual audience)", "Over-designing ads that look like ads — people scroll past them", "Not refreshing creative frequently enough"],
      exampleMeta: "Ad with 5,000 clicks from 200,000 impressions → CTR = 2.5%. Excellent — creative is performing well.",
      exampleEcom: "Google Search ad with 350 clicks from 5,000 impressions → CTR = 7%. Outstanding for competitive keywords.",
      faq: [
        { q: "Does high CTR mean high conversions?", a: "Not always. CTR measures ad engagement, not conversion quality. You need both high CTR and high CVR." },
        { q: "How do I improve CTR?", a: "Test new creatives, use emotional hooks, target more specific audiences, and add strong CTAs." },
      ],
    },
    related: ["cpc", "cpm", "conversion-rate", "impressions"],
  },

  {
    id: "roas", category: "meta", title: "ROAS Calculator", description: "Calculate Return on Ad Spend — revenue generated per dollar spent.",
    formula: "ROAS = Total Revenue ÷ Total Ad Spend",
    formulaExplanation: "ROAS tells you how many dollars you earned for every dollar spent on ads. A ROAS of 4 means $4 earned per $1 spent.",
    fields: [
      { key: "revenue", label: "Total Revenue",  unit: "$", placeholder: "8000", min: 0, tooltip: "Total revenue attributed to the campaign" },
      { key: "spend",   label: "Total Ad Spend", unit: "$", placeholder: "2000", min: 1, tooltip: "Total amount spent on advertising" },
    ],
    calc: (v) => ({ value: safe(v.revenue / v.spend), unit: "x", label: "Return on Ad Spend" }),
    insight: (val) => val >= 5 ? exc("Outstanding ROAS! Highly profitable campaign.") : val >= 3 ? goo("Good ROAS. Campaign is profitable for most margins.") : val >= 2 ? avg("Average ROAS. Check if margins support this level.") : por("Low ROAS. Campaign is likely unprofitable. Optimize urgently."),
    learning: {
      definition: "ROAS (Return on Ad Spend) measures how much revenue you generate for every dollar spent on advertising. It's the most critical profitability metric for paid campaigns.",
      whyMatters: "ROAS determines campaign profitability. Unlike ROI, ROAS ignores non-ad costs — use it alongside margin data to get a complete picture.",
      benchmark: "E-commerce average: 2–4x. Scaling campaigns: 3–6x. Retargeting: 5–15x. Break-even ROAS depends on your margin.",
      goodRange: "Above 4x ROAS is profitable for most e-commerce businesses with 25%+ margin.",
      badRange: "Below 2x ROAS is typically unprofitable unless you have very high margins or long LTV.",
      tips: ["Focus budget on highest-ROAS ad sets", "Scale winning campaigns using incremental budget increases (20–30%)", "Segment campaigns by product category — some have higher margins", "Use Dynamic Product Ads for retargeting — typically highest ROAS", "Implement proper attribution windows (7-day click recommended)"],
      mistakes: ["Chasing high ROAS while ignoring absolute profit", "Comparing ROAS without considering attribution model differences", "Scaling too fast — sudden budget jumps can tank ROAS", "Not accounting for blended ROAS across all channels", "Ignoring LTV — some customers are worth more over time"],
      exampleMeta: "Meta campaign: $5,000 spend → $22,000 revenue → ROAS = 4.4x. Excellent for most e-commerce margins.",
      exampleEcom: "Google Shopping: $1,200 spend → $6,000 revenue → ROAS = 5x. Scale this campaign immediately.",
      faq: [
        { q: "What ROAS do I need to be profitable?", a: "Divide 1 by your profit margin. 30% margin = break-even ROAS of 3.33x." },
        { q: "ROAS vs ROI — what's the difference?", a: "ROAS only considers ad spend vs revenue. ROI factors in all business costs." },
      ],
    },
    related: ["roi", "cpa", "break-even-roas", "revenue", "profit"],
  },

  {
    id: "roi", category: "meta", title: "ROI Calculator", description: "Calculate Return on Investment including all costs.",
    formula: "ROI = ((Revenue − Total Cost) ÷ Total Cost) × 100",
    formulaExplanation: "ROI is broader than ROAS — it accounts for all costs including COGS, not just ad spend.",
    fields: [
      { key: "revenue", label: "Total Revenue", unit: "$", placeholder: "10000", min: 0, tooltip: "Total revenue from the campaign" },
      { key: "cost",    label: "Total Cost",    unit: "$", placeholder: "4000",  min: 1, tooltip: "Total investment including ad spend, product cost, fees, etc." },
    ],
    calc: (v) => ({ value: safe(((v.revenue - v.cost) / v.cost) * 100), unit: "%", label: "Return on Investment" }),
    insight: (val) => val >= 100 ? exc("Outstanding ROI! Doubling your investment.") : val >= 50 ? goo("Strong ROI. Well above breakeven.") : val >= 0 ? avg("Positive ROI but slim margins. Optimize to scale.") : por("Negative ROI. Campaign is losing money. Stop and reassess."),
    learning: {
      definition: "ROI (Return on Investment) measures the profitability of an investment relative to its cost. It gives a complete picture of campaign profitability.",
      whyMatters: "While ROAS ignores non-ad costs, ROI tells you if your campaign is truly profitable after accounting for all expenses.",
      benchmark: "A positive ROI means you're profitable. 50%+ ROI is strong for most marketing campaigns.",
      goodRange: "Above 50% ROI means you're making 50 cents for every dollar invested.",
      badRange: "Negative ROI means you're losing money — every dollar invested returns less than $1.",
      tips: ["Include all costs: ad spend + product cost + shipping + fees", "Track LTV not just first-purchase ROI", "Segment ROI by product line to find winners", "Scale campaigns with highest ROI first", "Reduce COGS to improve ROI without changing ad performance"],
      mistakes: ["Calculating ROI using only ad spend (that's ROAS)", "Ignoring customer acquisition for future LTV", "Not tracking all cost sources", "Comparing ROI across different time periods unfairly", "Optimizing for ROI % alone — sometimes lower ROI at scale is better"],
      exampleMeta: "Spend $2,000 on ads + $3,000 COGS → Revenue $8,000 → ROI = ($8k-$5k)/$5k × 100 = 60%. Excellent.",
      exampleEcom: "Total investment $10,000 → Revenue $16,000 → ROI = 60%. Healthy and scalable.",
      faq: [
        { q: "ROI vs ROAS — which should I optimize?", a: "Optimize for ROAS daily, but track ROI weekly to ensure true profitability." },
        { q: "What is a good marketing ROI?", a: "5:1 revenue to cost ratio (400% ROI) is considered excellent in marketing." },
      ],
    },
    related: ["roas", "profit", "margin", "cpa"],
  },

  {
    id: "cac", category: "meta", title: "CAC Calculator", description: "Calculate Customer Acquisition Cost across all marketing channels.",
    formula: "CAC = Total Marketing & Sales Spend ÷ New Customers Acquired",
    formulaExplanation: "CAC measures the total cost of acquiring a new customer, including all sales and marketing expenses.",
    fields: [
      { key: "spend",     label: "Total Marketing Spend", unit: "$", placeholder: "5000", min: 0, tooltip: "All marketing and sales expenses" },
      { key: "customers", label: "New Customers Acquired",            placeholder: "100",  min: 1, tooltip: "Number of new customers acquired in the same period" },
    ],
    calc: (v) => ({ value: safe(v.spend / v.customers), unit: "$", label: "Customer Acquisition Cost" }),
    insight: (val) => val < 20 ? exc("Excellent CAC! Very efficient customer acquisition.") : val < 50 ? goo("Good CAC. Competitive acquisition cost.") : val < 100 ? avg("Average CAC. Ensure LTV exceeds 3× CAC.") : por("High CAC. Acquisition is expensive. Check LTV ratio."),
    learning: {
      definition: "CAC (Customer Acquisition Cost) is the total average cost to acquire one new customer, including all marketing and sales spend.",
      whyMatters: "CAC is critical when compared to LTV. The LTV:CAC ratio is a key indicator of business health. Ideal ratio is 3:1 or higher.",
      benchmark: "SaaS average: $100–$1,000. E-commerce: $20–$80. Lead gen services: $50–$500. The ideal LTV/CAC ratio is 3:1+.",
      goodRange: "LTV:CAC ratio above 3:1 is healthy. Above 5:1 means you can scale aggressively.",
      badRange: "LTV:CAC below 1:1 means you lose money on every customer acquired.",
      tips: ["Improve onboarding to increase retention and LTV", "Use referral programs to reduce CAC", "Invest in SEO and content for organic acquisition", "Analyze CAC by channel to find most efficient sources", "Build community and brand to lower paid CAC over time"],
      mistakes: ["Comparing CAC without factoring in LTV", "Only tracking paid CAC, not blended CAC", "Not separating new customer CAC from returning customer costs", "Ignoring organic acquisition in calculations", "Optimizing for CAC at the expense of customer quality"],
      exampleMeta: "E-commerce brand: $15,000 marketing spend → 250 new customers → CAC = $60. If AOV is $150 and customers buy 2× → LTV = $300. LTV:CAC = 5:1. Scale!",
      exampleEcom: "SaaS company: $50,000 marketing → 100 new users → CAC = $500. Monthly revenue $100/user × 24 months = $2,400 LTV. LTV:CAC = 4.8:1. Healthy.",
      faq: [
        { q: "What is a good LTV:CAC ratio?", a: "3:1 is the minimum benchmark. Above 5:1 means strong unit economics for scaling." },
        { q: "How do I lower CAC?", a: "Improve conversion rates, invest in organic channels, create referral programs, and optimize your highest-performing paid channels." },
      ],
    },
    related: ["ltv", "roas", "cpa", "roi"],
  },

  {
    id: "ltv", category: "meta", title: "LTV Calculator", description: "Calculate Customer Lifetime Value — revenue expected per customer.",
    formula: "LTV = AOV × Purchase Frequency × Customer Lifespan",
    formulaExplanation: "LTV estimates the total revenue a customer generates over their relationship with your business.",
    fields: [
      { key: "aov",       label: "Average Order Value",      unit: "$", placeholder: "80",  min: 0, tooltip: "Average value of a single purchase" },
      { key: "frequency", label: "Purchase Frequency (yr)",             placeholder: "4",   min: 1, step: 0.1, tooltip: "How many times per year a customer buys" },
      { key: "lifespan",  label: "Customer Lifespan (yrs)",             placeholder: "2.5", min: 0, step: 0.1, tooltip: "Average number of years a customer stays active" },
    ],
    calc: (v) => ({ value: safe(v.aov * v.frequency * v.lifespan), unit: "$", label: "Customer Lifetime Value" }),
    insight: (val) => val >= 500 ? exc("High LTV! Strong business model with great retention.") : val >= 200 ? goo("Good LTV. Solid customer lifetime economics.") : val >= 80 ? avg("Average LTV. Focus on retention to increase value.") : por("Low LTV. Invest in retention, upsells, and repeat purchase strategies."),
    learning: {
      definition: "LTV (Customer Lifetime Value) estimates the total net revenue a business can expect from a customer over the entire relationship.",
      whyMatters: "LTV determines how much you can afford to spend acquiring a customer (CAC). High LTV businesses can outspend competitors on acquisition.",
      benchmark: "E-commerce LTV: $100–$500. SaaS: $1,000–$10,000+. Beauty/replenishment: $200–$800. Compare to 3× CAC for health check.",
      goodRange: "LTV should be at least 3× your CAC to ensure sustainable growth.",
      badRange: "LTV below 1× CAC means the business model is unsustainable at scale.",
      tips: ["Implement email sequences to drive repeat purchases", "Create subscription offers to predict and increase LTV", "Launch loyalty programs", "Upsell and cross-sell strategically post-purchase", "Reduce churn with proactive customer success efforts"],
      mistakes: ["Calculating LTV without factoring in margins", "Using too short a lifespan estimate", "Not segmenting LTV by customer cohort or acquisition source", "Ignoring discount rate in LTV calculations", "Assuming all customers have equal LTV"],
      exampleMeta: "Supplement brand: AOV $50 × 6 purchases/yr × 2 years = LTV $600. Can afford $200 CAC for profitable acquisition.",
      exampleEcom: "Fashion brand: AOV $120 × 2.5 purchases/yr × 1.5 years = LTV $450. Supports $100–$150 CAC.",
      faq: [
        { q: "How do I increase LTV?", a: "Focus on retention via email marketing, loyalty programs, subscriptions, and excellent post-purchase experience." },
        { q: "Should I use revenue or profit for LTV?", a: "Use gross profit-based LTV for the most accurate picture of sustainable CAC." },
      ],
    },
    related: ["cac", "aov", "roi", "repeat-purchase-rate"],
  },

  {
    id: "aov", category: "meta", title: "AOV Calculator", description: "Calculate Average Order Value from revenue and number of orders.",
    formula: "AOV = Total Revenue ÷ Total Orders",
    formulaExplanation: "AOV helps you understand the average spend per transaction. Increasing AOV improves revenue without increasing traffic.",
    fields: [
      { key: "revenue", label: "Total Revenue", unit: "$", placeholder: "25000", min: 0, tooltip: "Total revenue in the period" },
      { key: "orders",  label: "Total Orders",             placeholder: "500",   min: 1, tooltip: "Total number of orders in the same period" },
    ],
    calc: (v) => ({ value: safe(v.revenue / v.orders), unit: "$", label: "Average Order Value" }),
    insight: (val) => val >= 150 ? exc("High AOV! Great revenue per transaction.") : val >= 80 ? goo("Good AOV. Strong per-order revenue.") : val >= 40 ? avg("Average AOV. Consider upsells and bundles to increase.") : por("Low AOV. Add bundles, upsells, and minimum order thresholds."),
    learning: {
      definition: "AOV (Average Order Value) is the average amount customers spend per transaction. It's a key lever for growing revenue without increasing customer count.",
      whyMatters: "Doubling AOV is often easier than doubling traffic. It directly improves LTV, ROAS, and profitability.",
      benchmark: "E-commerce AOV varies widely: fashion $80–$200, electronics $200–$600, beauty $40–$100, food/supplement $50–$80.",
      goodRange: "Above $100 allows for better margins on paid acquisition. The higher the AOV, the more you can afford to spend on CAC.",
      badRange: "AOV below $30 makes paid ads challenging unless you have strong LTV.",
      tips: ["Add order minimums for free shipping (e.g., 'Free shipping over $75')", "Use product bundles and kits", "Implement upsell/cross-sell popups at cart/checkout", "Show 'frequently bought together' recommendations", "Create tiered discount offers (buy 2 save 10%)"],
      mistakes: ["Only optimizing for traffic without increasing AOV", "Not testing bundle pricing", "Ignoring post-purchase upsell opportunities", "Not analyzing AOV by traffic source", "Missing mobile checkout optimization opportunities"],
      exampleMeta: "Store with $30,000 revenue / 400 orders → AOV = $75. Adding a 'Buy 2 Get 10% off' bundle increases AOV to $95.",
      exampleEcom: "Fashion brand: $120,000 / 800 orders = AOV $150. Running upsell campaigns increases it to $185.",
      faq: [
        { q: "How do I increase AOV?", a: "Use bundles, upsells, cross-sells, free shipping thresholds, loyalty tiers, and quantity discounts." },
        { q: "Is a high AOV always better?", a: "Generally yes, but very high AOV can reduce conversion rate. Balance both for maximum revenue." },
      ],
    },
    related: ["ltv", "revenue", "profit", "conversion-rate"],
  },

  {
    id: "conversion-rate", category: "meta", title: "Conversion Rate Calculator", description: "Calculate the percentage of visitors who take a desired action.",
    formula: "CVR = (Conversions ÷ Total Clicks) × 100",
    formulaExplanation: "Conversion rate shows what percentage of your traffic actually converts. It's one of the highest-leverage metrics to improve.",
    fields: [
      { key: "conversions", label: "Total Conversions", placeholder: "80",   min: 0, tooltip: "Number of desired actions (purchases, leads, signups)" },
      { key: "clicks",      label: "Total Clicks",      placeholder: "4000", min: 1, tooltip: "Total number of visitors or clicks" },
    ],
    calc: (v) => ({ value: safe((v.conversions / v.clicks) * 100), unit: "%", label: "Conversion Rate" }),
    insight: (val) => val >= 5 ? exc("Outstanding CVR! Top-tier landing page performance.") : val >= 2 ? goo("Good CVR. Above industry average.") : val >= 1 ? avg("Average CVR. Optimize landing page for quick wins.") : por("Low CVR. Landing page has serious friction points."),
    learning: {
      definition: "Conversion Rate (CVR) measures what percentage of visitors complete your desired goal action — a purchase, signup, or lead form submission.",
      whyMatters: "CVR is a force multiplier. Doubling CVR from 1% to 2% doubles your revenue without spending more on ads. It's the highest-leverage optimization.",
      benchmark: "E-commerce average: 1–3%. Top performers: 4–6%. Landing pages: 2–5%. Lead gen: 5–15%.",
      goodRange: "Above 3% for e-commerce is good. Above 5% is top-quartile performance.",
      badRange: "Below 1% indicates serious landing page, offer, or audience mismatch issues.",
      tips: ["Use social proof (reviews, testimonials, trust badges)", "Reduce friction in checkout (fewer steps, guest checkout)", "Create urgency with limited time offers and stock indicators", "Match ad messaging exactly to landing page headline", "Use video on landing page — increases CVR by 80% on average"],
      mistakes: ["Sending traffic to the homepage instead of a product page", "Slow page load speed (every 1s delay = 7% CVR drop)", "No mobile optimization (50%+ of traffic is mobile)", "Weak value proposition", "Not using retargeting for abandoned visitors"],
      exampleMeta: "100 clicks → 3 purchases = 3% CVR. Meta campaign generating high-intent traffic to a well-designed product page.",
      exampleEcom: "Google Shopping: 500 clicks → 12 purchases = 2.4% CVR. Improving product images and adding reviews could push to 3%+.",
      faq: [
        { q: "How do I improve conversion rate?", a: "Improve page speed, add social proof, simplify checkout, create urgency, and A/B test headlines." },
        { q: "What is a good landing page conversion rate?", a: "2–5% is considered good. Top performers achieve 8–15% with strong offers." },
      ],
    },
    related: ["cpa", "ctr", "revenue", "cpc"],
  },

  {
    id: "cpl", category: "meta", title: "Cost Per Lead Calculator", description: "Calculate how much you pay for each lead generated.",
    formula: "CPL = Total Ad Spend ÷ Total Leads",
    formulaExplanation: "CPL measures the cost efficiency of your lead generation campaigns. Compare to your lead-to-customer rate for full picture.",
    fields: [
      { key: "spend", label: "Total Ad Spend", unit: "$", placeholder: "3000", min: 0, tooltip: "Total campaign spend" },
      { key: "leads", label: "Total Leads",               placeholder: "150",  min: 1, tooltip: "Number of leads generated" },
    ],
    calc: (v) => ({ value: safe(v.spend / v.leads), unit: "$", label: "Cost Per Lead" }),
    insight: (val) => val < 5 ? exc("Excellent CPL! Very cost-effective lead gen.") : val < 20 ? goo("Good CPL. Competitive lead generation cost.") : val < 50 ? avg("Average CPL. Optimize targeting or lead magnet.") : por("High CPL. Review your offer, targeting, and lead form friction."),
    learning: {
      definition: "Cost Per Lead (CPL) measures how much you pay for each lead (potential customer who has shown interest by sharing their contact information).",
      whyMatters: "CPL must be benchmarked against your lead-to-customer conversion rate. A $50 CPL with 20% lead-to-sale = $250 CAC.",
      benchmark: "B2B services: $30–$100. Real estate: $30–$200. E-commerce lead gen: $5–$25. Insurance: $50–$500.",
      goodRange: "CPL that allows for profitable customer acquisition after factoring in your lead-to-sale rate.",
      badRange: "CPL that, after applying your close rate, produces a CAC above your LTV.",
      tips: ["Use instant lead forms on Meta (native form reduces friction 30–50%)", "Offer a valuable lead magnet (checklist, guide, free consultation)", "Segment lead campaigns by qualification level", "Follow up leads within 5 minutes — closes increase 400%", "Nurture leads with email sequences before sales call"],
      mistakes: ["Treating all leads equally — qualify your leads", "Not tracking lead-to-customer conversion rate", "Using a generic offer instead of a targeted lead magnet", "Slow lead follow-up", "Not A/B testing lead form length"],
      exampleMeta: "Service business: $2,000 spend → 80 leads → CPL = $25. 15% close rate → CAC = $167. If LTV > $500, it's profitable.",
      exampleEcom: "B2B software: Meta lead form campaign → $8,000 spend → 200 leads → CPL = $40. Close rate 8% → CAC = $500. ARR $2,400/customer. LTV:CAC = 4.8:1.",
      faq: [
        { q: "How do I lower CPL?", a: "Test different lead magnets, use native lead forms, improve targeting, and test landing page variants." },
        { q: "CPL vs CPA — what's the difference?", a: "CPL measures cost per lead (top of funnel). CPA measures cost per completed purchase (bottom of funnel)." },
      ],
    },
    related: ["cpa", "cac", "conversion-rate"],
  },

  {
    id: "cost-per-purchase", category: "meta", title: "Cost Per Purchase Calculator", description: "Calculate the cost to generate one purchase from your ads.",
    formula: "Cost Per Purchase = Total Spend ÷ Total Purchases",
    formulaExplanation: "Similar to CPA but specifically for purchase conversions. Critical for e-commerce profitability.",
    fields: [
      { key: "spend",     label: "Total Ad Spend", unit: "$", placeholder: "5000", min: 0, tooltip: "Total spend on the campaign" },
      { key: "purchases", label: "Total Purchases",            placeholder: "100",  min: 1, tooltip: "Number of purchases generated" },
    ],
    calc: (v) => ({ value: safe(v.spend / v.purchases), unit: "$", label: "Cost Per Purchase" }),
    insight: (val) => val < 15 ? exc("Excellent CPP! Highly efficient purchase cost.") : val < 40 ? goo("Good CPP. Compare to AOV × margin for profitability check.") : val < 80 ? avg("Average CPP. Room to improve with better creatives or targeting.") : por("High CPP. Campaign likely unprofitable. Optimize immediately."),
    learning: {
      definition: "Cost Per Purchase is the average cost to drive one completed purchase. It's the e-commerce version of CPA and directly determines profitability.",
      whyMatters: "Compare Cost Per Purchase to your gross profit per order. If CPP > gross profit per order, the campaign loses money.",
      benchmark: "E-commerce: $15–$60 average depending on AOV. Fashion: $25–$70. Supplements: $20–$50. Electronics: $30–$100.",
      goodRange: "CPP below your gross profit per order = profitable campaign.",
      badRange: "CPP above your gross profit per order = you're paying to lose money.",
      tips: ["Use Dynamic Product Ads for the lowest CPP via retargeting", "Optimize for purchase events, not clicks or traffic", "Run Advantage+ Shopping Campaigns for algorithm optimization", "Test different budget levels to find optimal spend efficiency", "Use catalog ads with your entire product catalog"],
      mistakes: ["Optimizing for clicks instead of purchases", "Not setting up Facebook Pixel purchase events correctly", "Running purchase campaigns with insufficient budget (<$50/day)", "Not retargeting Add-to-Cart abandoners", "Comparing CPP without considering AOV"],
      exampleMeta: "Fashion brand: $4,000 spend → 80 purchases → CPP = $50. AOV $150 → gross profit $60 → $10 net profit/purchase.",
      exampleEcom: "Supplement store: $3,000 → 120 purchases → CPP = $25. AOV $80 → 50% margin → $40 profit/purchase. ROAS = 3.2x.",
      faq: [
        { q: "How do I reduce Cost Per Purchase?", a: "Improve landing page CVR, use retargeting, optimize ad creative for purchase intent, and test Advantage+ campaigns." },
        { q: "What's a good CPP for e-commerce?", a: "Generally, aim for CPP < 30% of your AOV. For a $100 AOV store, target CPP under $30." },
      ],
    },
    related: ["cpa", "roas", "aov", "conversion-rate"],
  },

  {
    id: "revenue", category: "meta", title: "Revenue Calculator", description: "Forecast campaign revenue from traffic, conversion rate, and AOV.",
    formula: "Revenue = Clicks × Conversion Rate × AOV",
    formulaExplanation: "Estimate expected revenue by multiplying your traffic by conversion rate and average order value.",
    fields: [
      { key: "clicks", label: "Expected Clicks",       placeholder: "5000",  min: 0, tooltip: "Estimated number of clicks from your campaign" },
      { key: "cvr",    label: "Conversion Rate",  unit: "%", placeholder: "2.5",   min: 0, step: 0.1, tooltip: "Expected percentage of clicks that convert" },
      { key: "aov",    label: "Average Order Value", unit: "$", placeholder: "90", min: 0, tooltip: "Average revenue per order" },
    ],
    calc: (v) => ({ value: safe(v.clicks * (v.cvr / 100) * v.aov), unit: "$", label: "Estimated Revenue" }),
    insight: (val) => val >= 50000 ? exc("Excellent projected revenue!") : val >= 10000 ? goo("Strong revenue projection.") : val >= 3000 ? avg("Moderate revenue. Optimize CVR or AOV to grow.") : por("Low projected revenue. Increase traffic, CVR, or AOV."),
    learning: {
      definition: "Revenue forecasting helps you estimate expected campaign income before launch, enabling smart budget allocation.",
      whyMatters: "Knowing projected revenue allows you to set accurate ROI targets and justify ad spend to stakeholders.",
      benchmark: "Use past campaign data to calibrate CVR and AOV inputs for the most accurate forecasts.",
      goodRange: "Revenue that exceeds your total campaign cost (spend + COGS + overhead).",
      badRange: "Revenue below break-even indicates the campaign plan needs adjustment.",
      tips: ["Use conservative CVR estimates for initial forecasts", "Build multiple scenarios (low/base/high)", "Factor in seasonality adjustments", "Include upsell revenue in AOV estimates", "Track actual vs forecast weekly"],
      mistakes: ["Using aspirational CVR without data backing", "Ignoring traffic quality in click estimates", "Not accounting for refund rates", "Forgetting to factor COGS into profitability", "Treating all traffic sources as equal quality"],
      exampleMeta: "Meta campaign: 8,000 clicks × 2% CVR × $85 AOV = $13,600 revenue. With $3,500 spend → ROAS 3.9x.",
      exampleEcom: "Google Shopping: 3,000 clicks × 3.5% CVR × $110 AOV = $11,550. With $2,500 spend → ROAS 4.6x.",
      faq: [
        { q: "How accurate are revenue forecasts?", a: "Within 20–30% is typical for new campaigns. Use 3+ months of data for better accuracy." },
        { q: "Should I include upsell revenue in AOV?", a: "Yes — if you have consistent upsell conversion, include it for more realistic revenue projections." },
      ],
    },
    related: ["roas", "aov", "conversion-rate", "profit"],
  },

  {
    id: "profit", category: "meta", title: "Profit Calculator", description: "Calculate net profit after ad spend and product costs.",
    formula: "Profit = Revenue − Ad Spend − COGS",
    formulaExplanation: "True campaign profit accounts for all costs including product cost, not just ad spend.",
    fields: [
      { key: "revenue", label: "Total Revenue", unit: "$", placeholder: "15000", min: 0, tooltip: "Total revenue from the campaign" },
      { key: "spend",   label: "Ad Spend",      unit: "$", placeholder: "4000",  min: 0, tooltip: "Total advertising spend" },
      { key: "cogs",    label: "Product Cost (COGS)", unit: "$", placeholder: "6000", min: 0, tooltip: "Cost of goods sold for products delivered" },
    ],
    calc: (v) => ({ value: safe(v.revenue - v.spend - v.cogs), unit: "$", label: "Net Profit" }),
    insight: (val) => val > 5000 ? exc("Excellent profit! Highly successful campaign.") : val > 1000 ? goo("Positive profit. Campaign is working.") : val > 0 ? avg("Barely profitable. Optimize to improve margins.") : por("Negative profit. Campaign is losing money. Pause and optimize."),
    learning: {
      definition: "Campaign profit is the net money you make after subtracting all costs from revenue. It's the ultimate measure of campaign success.",
      whyMatters: "A high ROAS campaign can still be unprofitable if product costs are high. Profit is the only metric that can't be gamed.",
      benchmark: "A healthy campaign should generate at least 20–30% profit margin on revenue.",
      goodRange: "Positive and growing profit with a margin of 15%+ on revenue.",
      badRange: "Negative profit means you're funding customers' purchases at a loss.",
      tips: ["Track gross profit margins by product", "Focus ad spend on highest-margin products", "Negotiate better COGS with suppliers as volume grows", "Reduce returns/refunds to protect profit", "Use automation to reduce manual marketing labor costs"],
      mistakes: ["Calculating profit using ROAS alone", "Forgetting to include all COGS (packaging, shipping, fees)", "Not tracking profit per ad set or product", "Scaling unprofitable campaigns hoping volume will fix margins", "Ignoring payment processor fees in calculations"],
      exampleMeta: "Revenue $20,000 - Ad Spend $5,000 - COGS $9,000 = $6,000 profit. 30% margin on revenue. Scale!",
      exampleEcom: "Revenue $8,000 - Spend $2,500 - COGS $3,500 = $2,000 profit. 25% margin. Healthy for scaling.",
      faq: [
        { q: "Should I include shipping in COGS?", a: "Yes — include all fulfillment costs: product, packaging, shipping, and transaction fees." },
        { q: "How do I improve campaign profit?", a: "Increase ROAS, lower CAC, improve AOV, reduce returns, and negotiate lower COGS." },
      ],
    },
    related: ["roi", "roas", "revenue", "margin"],
  },

  {
    id: "break-even-roas", category: "meta", title: "Break-Even ROAS Calculator", description: "Find the minimum ROAS needed to cover your costs.",
    formula: "Break-Even ROAS = 1 ÷ Profit Margin",
    formulaExplanation: "If your profit margin is 30% (0.30), your break-even ROAS is 3.33x. This is the minimum ROAS before the campaign becomes profitable.",
    fields: [
      { key: "margin", label: "Profit Margin", unit: "%", placeholder: "30", min: 1, max: 99, step: 0.1, tooltip: "Your gross profit margin as a percentage of revenue" },
    ],
    calc: (v) => ({ value: safe(1 / (v.margin / 100)), unit: "x", label: "Break-Even ROAS" }),
    insight: (val) => val <= 2 ? exc("Low break-even ROAS! High-margin business — easy to profit from ads.") : val <= 3.5 ? goo("Manageable break-even ROAS. Achievable with good campaigns.") : val <= 5 ? avg("Moderate break-even ROAS. Requires well-optimized campaigns.") : por("High break-even ROAS. Low-margin business — paid ads will be challenging."),
    learning: {
      definition: "Break-Even ROAS is the minimum Return on Ad Spend needed for your campaign to be profitable. Below this number, every ad dollar loses money.",
      whyMatters: "Knowing your break-even ROAS sets a clear performance target. Every ad set below this threshold is destroying profit.",
      benchmark: "Most e-commerce: break-even ROAS of 2–4x. High-margin products (software, digital goods): 1.2–2x.",
      goodRange: "The lower the break-even ROAS, the higher your margin and the easier it is to profit from ads.",
      badRange: "Break-even ROAS above 6x is very difficult to achieve consistently at scale.",
      tips: ["Increase product margins to lower break-even ROAS", "Focus on high-margin product advertising", "Include post-purchase upsells to effectively increase margin", "Reduce COGS to improve margin", "Build in LTV by calculating future purchase value into initial ROAS target"],
      mistakes: ["Targeting the same ROAS regardless of product margin", "Not calculating break-even ROAS before launching campaigns", "Using revenue-only margin (should use contribution margin)", "Scaling campaigns at ROAS just above break-even — no room for error", "Forgetting to update break-even ROAS when costs change"],
      exampleMeta: "Product with 25% margin → Break-even ROAS = 4x. Campaign at 5x ROAS = profitable. Campaign at 3x = losing money.",
      exampleEcom: "Software product: 80% margin → Break-even ROAS = 1.25x. Almost any paid traffic is profitable.",
      faq: [
        { q: "What margin should I use?", a: "Use gross contribution margin (revenue minus COGS and variable costs) for the most accurate break-even." },
        { q: "Should I include ad spend in margin?", a: "No — your margin calculation excludes ad spend. The ROAS formula handles the ad spend side." },
      ],
    },
    related: ["roas", "roi", "margin", "profit"],
  },

  {
    id: "break-even-cpa", category: "meta", title: "Break-Even CPA Calculator", description: "Find the maximum CPA you can afford before losing money.",
    formula: "Break-Even CPA = AOV × Profit Margin",
    formulaExplanation: "The maximum you can spend per acquisition while still breaking even. Spending more than this means every customer costs you money.",
    fields: [
      { key: "aov",    label: "Average Order Value", unit: "$", placeholder: "100", min: 0, tooltip: "Average revenue per transaction" },
      { key: "margin", label: "Profit Margin",       unit: "%", placeholder: "35",  min: 1, step: 0.1, tooltip: "Gross profit margin percentage" },
    ],
    calc: (v) => ({ value: safe(v.aov * (v.margin / 100)), unit: "$", label: "Break-Even CPA" }),
    insight: (val) => val >= 50 ? exc("High break-even CPA! Plenty of room for profitable acquisition.") : val >= 25 ? goo("Good break-even CPA. Achievable with efficient campaigns.") : val >= 10 ? avg("Moderate break-even CPA. Requires well-optimized campaigns.") : por("Low break-even CPA. Very tight margins — paid ads will be challenging."),
    learning: {
      definition: "Break-Even CPA is the maximum you can pay per conversion and still make a profit. It's derived from your average order value and profit margin.",
      whyMatters: "Setting CPA targets without knowing break-even is guesswork. This gives you a precise profitability threshold for every campaign.",
      benchmark: "Your actual CPA should be comfortably below break-even CPA to maintain healthy profits, ideally 50–70% of break-even CPA.",
      goodRange: "Actual CPA below 70% of break-even CPA leaves healthy profit margins.",
      badRange: "Actual CPA above break-even CPA means the campaign loses money on each conversion.",
      tips: ["Use break-even CPA as your campaign target CPA bid", "Build in a 30% buffer below break-even for actual targets", "Factor in LTV for a higher effective break-even CPA", "Monitor actual vs break-even CPA weekly", "Segment break-even CPA by product category"],
      mistakes: ["Using a generic $X CPA target without calculating break-even", "Not adjusting break-even CPA when AOV or margins change", "Ignoring LTV in break-even calculations", "Running campaigns with actual CPA above break-even", "Not setting tCPA bids based on calculated break-even"],
      exampleMeta: "AOV $120 × 40% margin = Break-even CPA $48. Target actual CPA of $30 (62% of break-even) for healthy profit.",
      exampleEcom: "AOV $75 × 30% margin = Break-even CPA $22.50. Campaign CPA of $18 is profitable. Campaign CPA of $25 is not.",
      faq: [
        { q: "Should I include LTV in break-even CPA?", a: "Yes, for subscription or high-repeat businesses. Break-even CPA = LTV × margin. This allows higher initial acquisition spend." },
        { q: "How often should I recalculate break-even CPA?", a: "Recalculate whenever your AOV, margins, or product mix changes significantly." },
      ],
    },
    related: ["cpa", "aov", "margin", "break-even-roas"],
  },

  {
    id: "daily-budget", category: "meta", title: "Daily Budget Calculator", description: "Calculate daily ad budget from monthly budget.",
    formula: "Daily Budget = Monthly Budget ÷ 30.4",
    formulaExplanation: "Convert your monthly budget to a daily allocation. Meta and Google recommend dividing by 30.4 (average days per month).",
    fields: [
      { key: "monthly", label: "Monthly Budget", unit: "$", placeholder: "6000", min: 0, tooltip: "Your total monthly advertising budget" },
    ],
    calc: (v) => ({ value: safe(v.monthly / 30.4), unit: "$", label: "Daily Budget" }),
    insight: (val) => val >= 500 ? exc("High daily budget! Enough for aggressive scaling.") : val >= 100 ? goo("Good daily budget. Can run meaningful campaigns.") : val >= 30 ? avg("Moderate daily budget. Limit to 2–3 focused campaigns.") : por("Low daily budget. Focus on one highly targeted campaign."),
    learning: {
      definition: "Daily budget is the average amount you're willing to spend per day on an advertising campaign. Platforms may spend up to 2× daily budget on high-performance days.",
      whyMatters: "Proper daily budget allocation ensures campaigns have enough data to optimize. Under-budgeted campaigns struggle to exit the learning phase.",
      benchmark: "Meta recommends at least 50× your target CPA as a minimum daily budget for the algorithm to optimize effectively.",
      goodRange: "Daily budget of $50+ per campaign is the minimum for meaningful data collection.",
      badRange: "Below $20/day, most platforms can't gather enough data to optimize targeting.",
      tips: ["Set daily budgets at the ad set level for granular control", "Budget for 50 conversions/week minimum per campaign for optimization", "Use campaign budget optimization (CBO) for easier management", "Increase budget in 20% increments to avoid disrupting delivery", "Allocate more budget to top-performing campaigns"],
      mistakes: ["Setting daily budget too low to exit learning phase", "Making frequent large budget changes (disrupts algorithm)", "Running too many campaigns with a small total budget", "Not adjusting budget seasonally", "Pausing campaigns with good performance to save budget"],
      exampleMeta: "$6,000 monthly budget → $197/day. Split across 3 campaigns: $65/day each. Sufficient for optimization.",
      exampleEcom: "$15,000 monthly → $493/day → run 5 campaigns at $100/day each. Sufficient scale for testing.",
      faq: [
        { q: "Can Meta spend more than my daily budget?", a: "Yes — Meta can spend up to 2× your daily budget on high-performance days, but balances out over the week." },
        { q: "What's the minimum daily budget for Meta ads?", a: "Technically $1, but practically $20–$50+ per ad set for meaningful optimization." },
      ],
    },
    related: ["monthly-budget", "roas", "cpa"],
  },

  {
    id: "monthly-budget", category: "meta", title: "Monthly Budget Calculator", description: "Calculate monthly ad budget from daily spend.",
    formula: "Monthly Budget = Daily Budget × 30.4",
    formulaExplanation: "Multiply your daily budget by 30.4 days for a monthly estimate. Useful for budget planning and forecasting.",
    fields: [
      { key: "daily", label: "Daily Budget", unit: "$", placeholder: "200", min: 0, tooltip: "Your daily advertising spend" },
    ],
    calc: (v) => ({ value: safe(v.daily * 30.4), unit: "$", label: "Monthly Budget" }),
    insight: (val) => val >= 10000 ? exc("Large monthly budget! Enterprise-level advertising.") : val >= 3000 ? goo("Good monthly budget for growth campaigns.") : val >= 1000 ? avg("Moderate budget. Focus on your top 2–3 channels.") : por("Small monthly budget. Start with one channel and optimize before expanding."),
    learning: {
      definition: "Monthly budget planning is essential for forecasting, resource allocation, and setting realistic campaign performance expectations.",
      whyMatters: "Monthly budget visibility helps plan campaigns, creative production schedules, and expected revenue outcomes for stakeholder reporting.",
      benchmark: "Most growing e-commerce brands invest 5–15% of revenue in advertising. Scale this as you grow.",
      goodRange: "Budget that allows for at least 50 conversions per campaign per month for algorithm optimization.",
      badRange: "Budget below $1,000/month makes it difficult to run meaningful campaigns across multiple channels.",
      tips: ["Allocate 60–70% to proven campaigns, 30–40% to testing new audiences and creatives", "Increase budget for seasonal peaks (Black Friday, holidays)", "Track budget utilization daily — underspend is lost opportunity", "Build a budget buffer of 10% for opportunities", "Plan monthly by reviewing prior month's ROAS and CPA"],
      mistakes: ["Distributing budget too thinly across too many campaigns", "Not adjusting budget seasonally", "Spending 100% on acquisition without any on retention", "Not allocating testing budget", "Missing budget forecasting for peak seasons"],
      exampleMeta: "$200/day × 30.4 = $6,080/month. Split: $4,200 proven campaigns, $1,880 testing.",
      exampleEcom: "$500/day × 30.4 = $15,200/month. E-commerce revenue target: $15,200 × 4x ROAS = $60,800.",
      faq: [
        { q: "How much of revenue should go to advertising?", a: "Early-stage: 15–20%. Growth: 10–15%. Mature: 5–10%. Adjust based on LTV and profitability." },
        { q: "Should I use daily or lifetime budgets?", a: "Use daily budgets for ongoing campaigns (more control). Use lifetime budgets for time-limited promotions." },
      ],
    },
    related: ["daily-budget", "roas", "roi"],
  },

  {
    id: "frequency", category: "meta", title: "Frequency Calculator", description: "Calculate how many times on average each person sees your ad.",
    formula: "Frequency = Total Impressions ÷ Reach",
    formulaExplanation: "Frequency tells you how often the same person sees your ad. High frequency can cause ad fatigue.",
    fields: [
      { key: "impressions", label: "Total Impressions", placeholder: "500000", min: 1, tooltip: "Total number of times the ad was displayed" },
      { key: "reach",       label: "Total Reach",       placeholder: "100000", min: 1, tooltip: "Total unique people who saw the ad" },
    ],
    calc: (v) => ({ value: safe(v.impressions / v.reach), unit: "x", label: "Average Frequency" }),
    insight: (val) => val <= 2 ? exc("Low frequency! Fresh audience exposure.") : val <= 5 ? goo("Good frequency. Optimal for brand recall.") : val <= 8 ? avg("High frequency. Watch for ad fatigue starting to appear.") : por("Very high frequency. Ad fatigue likely. Refresh creatives immediately."),
    learning: {
      definition: "Frequency measures how many times on average each unique person sees your ad. It's a balance — too low lacks impact, too high causes fatigue.",
      whyMatters: "Research shows 3–5 exposures are needed for brand recall, but beyond 7–8 exposures, users start ignoring or hiding your ads, increasing CPM.",
      benchmark: "Awareness campaigns: 3–5. Retargeting: 5–10 over a short window. Avoid exceeding 3 frequency within 7 days for cold audiences.",
      goodRange: "2–5 frequency for cold audiences. 5–10 for warm retargeting audiences.",
      badRange: "Above 8 frequency for cold audiences indicates audience exhaustion. CPM will rise and CTR will fall.",
      tips: ["Monitor frequency weekly, not just at campaign level", "Refresh creatives when frequency exceeds 5 for cold traffic", "Segment warm vs cold audience frequency separately", "Use multiple ad formats to increase variety and tolerance", "Expand audience when frequency is too high"],
      mistakes: ["Ignoring frequency in campaign reporting", "Running one creative for too long to a small audience", "Not refreshing creatives during high-frequency periods", "Mixing cold and warm audience frequency data", "Setting very small budgets with small audiences — drives frequency up fast"],
      exampleMeta: "500,000 impressions / 100,000 reach = 5 frequency. Good for a 2-week awareness campaign to a warm audience.",
      exampleEcom: "50,000 impressions / 5,000 reach = 10 frequency over 2 weeks = too high for cold traffic. Expand audience.",
      faq: [
        { q: "What frequency causes ad fatigue?", a: "For cold audiences, fatigue typically starts around 5–7 frequency. Monitor CTR and CPM trends as early indicators." },
        { q: "How do I reduce frequency?", a: "Expand audience size, add new creatives, increase budget, or broaden geographic targeting." },
      ],
    },
    related: ["reach", "impressions", "cpm", "ctr"],
  },

  {
    id: "reach", category: "meta", title: "Reach Calculator", description: "Calculate how many unique users your campaign reaches.",
    formula: "Reach = Total Impressions ÷ Frequency",
    formulaExplanation: "Unique reach shows how many different people saw your ad at least once, unlike impressions which count every view.",
    fields: [
      { key: "impressions", label: "Total Impressions", placeholder: "1000000", min: 1, tooltip: "Total impressions served" },
      { key: "frequency",   label: "Average Frequency", placeholder: "4",       min: 0.1, step: 0.1, tooltip: "Average times each person saw the ad" },
    ],
    calc: (v) => ({ value: safe(v.impressions / v.frequency), unit: "people", label: "Unique Reach" }),
    insight: (val) => val >= 1000000 ? exc("Massive reach! Broad campaign coverage.") : val >= 100000 ? goo("Strong reach. Meaningful audience size.") : val >= 10000 ? avg("Moderate reach. Consider expanding audience or budget.") : por("Low reach. Very narrow campaign exposure."),
    learning: {
      definition: "Reach measures the total number of unique people who see your ad at least once in a given period. It's the foundational metric for brand awareness.",
      whyMatters: "Reach tells you how many potential customers you're exposing your brand to. Without reach, there's no awareness, no engagement, and no conversions.",
      benchmark: "E-commerce awareness campaign goal: reach 5–15% of your total addressable audience. For retargeting, 100% of defined custom audience.",
      goodRange: "Reach that represents 5–20% of your total target audience is generally healthy for an always-on campaign.",
      badRange: "Very low reach relative to audience size suggests budget or delivery issues.",
      tips: ["Use Advantage+ audience targeting to maximize reach efficiency", "Combine interest-based and lookalike audiences for broader reach", "Increase budget to reach more unique users", "Test different placements (Feed, Stories, Reels) to expand reach", "Use broad targeting + compelling creative to reach efficiently"],
      mistakes: ["Confusing reach with impressions", "Measuring awareness only by impressions without unique reach", "Not tracking incremental reach over time", "Targeting too narrow an audience restricts reach potential", "Ignoring reach when frequency becomes too high"],
      exampleMeta: "1,000,000 impressions / 4 frequency = 250,000 unique reach. For a 30-day awareness campaign with $3,000 spend, CPR = $0.012/person.",
      exampleEcom: "Retargeting: 50,000 impressions / 10 frequency = 5,000 people reached (entire warm audience).",
      faq: [
        { q: "Reach vs Impressions — which matters more?", a: "Reach for awareness (unique exposure). Impressions for understanding total ad volume. Both matter." },
        { q: "How do I increase reach?", a: "Increase budget, broaden audience targeting, add placements, and use Advantage+ campaigns." },
      ],
    },
    related: ["impressions", "frequency", "cpm"],
  },

  {
    id: "impressions", category: "meta", title: "Impressions Calculator", description: "Calculate total impressions from reach and frequency.",
    formula: "Impressions = Reach × Frequency",
    formulaExplanation: "Total impressions is the product of how many people you reached and how many times each saw the ad on average.",
    fields: [
      { key: "reach",     label: "Unique Reach",      placeholder: "50000", min: 1, tooltip: "Number of unique people reached" },
      { key: "frequency", label: "Average Frequency", placeholder: "5",     min: 0.1, step: 0.1, tooltip: "Average times each person sees the ad" },
    ],
    calc: (v) => ({ value: safe(v.reach * v.frequency), unit: "impressions", label: "Total Impressions" }),
    insight: (val) => val >= 5000000 ? exc("Massive impression volume! Strong campaign scale.") : val >= 500000 ? goo("High impression volume. Good campaign scale.") : val >= 50000 ? avg("Moderate impressions. Consider scaling for more exposure.") : por("Low impression volume. Increase reach or frequency."),
    learning: {
      definition: "Total impressions represent every time your ad was shown to a user, including multiple views by the same person.",
      whyMatters: "High impression volume at low CPM creates brand awareness at scale. But impressions without reach means you're showing ads to the same people repeatedly.",
      benchmark: "A strong awareness campaign might generate 1M–10M impressions for $5,000–$50,000 in spend depending on CPM.",
      goodRange: "Impressions per dollar (CPM metric): Under $10 CPM for most markets is efficient.",
      badRange: "Very high impressions with low reach indicates excessive frequency and audience saturation.",
      tips: ["Always review impressions alongside reach and frequency together", "Use impression share data in Google Ads to understand market coverage", "Optimize for unique reach if you want impressions to be spread across more users", "Target off-peak times for lower CPM and more impressions per dollar"],
      mistakes: ["Reporting impressions without context of reach and frequency", "Equating high impressions with high awareness", "Not monitoring CPM when impression volume grows", "Missing the relationship between impressions, reach, and frequency"],
      exampleMeta: "50,000 reach × 5 frequency = 250,000 impressions. At $8 CPM → campaign cost = $2,000.",
      exampleEcom: "100,000 reach × 3 frequency = 300,000 impressions. Cost at $6 CPM = $1,800.",
      faq: [
        { q: "Are more impressions always better?", a: "Not if they go to the same people. Prioritize reach over impressions for awareness. For retargeting, higher impressions are valuable." },
        { q: "How are impressions counted?", a: "Every time an ad appears in someone's feed, it counts as one impression — regardless of whether they looked at it." },
      ],
    },
    related: ["reach", "frequency", "cpm"],
  },

  // ── GOOGLE ADS ────────────────────────────────────────────────────────────────

  {
    id: "quality-score", category: "google", title: "Quality Score Estimator", description: "Estimate Google Ads Quality Score from key performance factors.",
    formula: "QS = (CTR Score × 0.4) + (Landing Page Score × 0.4) + (Ad Relevance Score × 0.2)",
    formulaExplanation: "Quality Score is Google's estimate of ad quality. Higher QS = lower CPCs and better ad positions.",
    fields: [
      { key: "ctrScore",  label: "Expected CTR Score (1–10)",         placeholder: "7", min: 1, max: 10, step: 0.5, tooltip: "Estimate: <1% CTR=3, 1–2%=6, 2–4%=8, 4%+=10" },
      { key: "lpScore",   label: "Landing Page Experience (1–10)",    placeholder: "6", min: 1, max: 10, step: 0.5, tooltip: "Estimate: Poor=2, Average=5, Above Average=8, Excellent=10" },
      { key: "arScore",   label: "Ad Relevance Score (1–10)",         placeholder: "7", min: 1, max: 10, step: 0.5, tooltip: "Estimate: Below Average=2, Average=5, Above Average=8" },
    ],
    calc: (v) => ({ value: safe(Math.min(10, Math.round((v.ctrScore * 0.4 + v.lpScore * 0.4 + v.arScore * 0.2) * 10) / 10)), unit: "/10", label: "Estimated Quality Score" }),
    insight: (val) => val >= 8 ? exc("Excellent Quality Score! Lower CPCs and top ad positions.") : val >= 6 ? goo("Good QS. Competitive costs and positioning.") : val >= 4 ? avg("Average QS. Improve CTR and landing page for better results.") : por("Low QS. Paying significantly more per click than competitors."),
    learning: {
      definition: "Quality Score (1–10) is Google's estimate of the quality and relevance of your keywords, ads, and landing pages. Higher QS = lower CPC and better ad rank.",
      whyMatters: "A QS of 10 can reduce your CPC by 50% compared to competitors. QS 1 can make your ads 400% more expensive. It's the biggest cost lever in Google Ads.",
      benchmark: "Industry average QS: 5–6. Target 7–9 for competitive CPCs. QS 10 is rare and only for perfect keyword–ad–landing page alignment.",
      goodRange: "QS 7–10 gives significant CPC discounts and priority ad placement.",
      badRange: "QS 1–3 means you're paying 2–4× more than competitors for the same position.",
      tips: ["Write ad copy that exactly mirrors the search query (Dynamic Keyword Insertion helps)", "Build dedicated landing pages per keyword theme", "Improve page load speed — Google penalizes slow pages", "Use exact match keywords to improve relevance", "Group keywords into tight ad groups (5–10 keywords max)"],
      mistakes: ["Putting too many unrelated keywords in one ad group", "Sending all traffic to the homepage", "Ignoring Quality Score when analyzing campaign performance", "Using broad match keywords without monitoring search terms", "Not matching ad copy to landing page headline"],
      exampleMeta: "QS 4 keyword: $2 CPC target. QS 8 keyword: $1 CPC for same position. Same keyword. Different optimization.",
      exampleEcom: "Skincare brand keyword 'anti-aging cream': QS 3 → $4.50 CPC. After LP optimization → QS 8 → $1.80 CPC. 60% cost reduction.",
      faq: [
        { q: "How do I check my actual Quality Score?", a: "In Google Ads, go to Keywords tab → add the Quality Score column. You'll see 1–10 scores per keyword." },
        { q: "How long does it take to improve Quality Score?", a: "CTR improvements: 1–2 weeks. Landing page changes: 2–4 weeks. Ad relevance: immediately after edits." },
      ],
    },
    related: ["keyword-cpc", "ctr", "conversion-rate"],
  },

  {
    id: "keyword-cpc", category: "google", title: "Keyword CPC Estimator", description: "Estimate your effective CPC based on competitor bids and quality score.",
    formula: "Your CPC = (Competitor Bid ÷ Your QS) + $0.01",
    formulaExplanation: "Google's actual CPC is determined by the next advertiser's bid divided by your Quality Score, plus one cent.",
    fields: [
      { key: "competitorBid", label: "Competitor Max Bid",  unit: "$", placeholder: "5",  min: 0, step: 0.01, tooltip: "Your main competitor's maximum bid for this keyword" },
      { key: "competitorQS",  label: "Competitor QS (1–10)",           placeholder: "6",  min: 1, max: 10, tooltip: "Estimated competitor's Quality Score" },
      { key: "yourQS",        label: "Your Quality Score (1–10)",      placeholder: "8",  min: 1, max: 10, tooltip: "Your current Quality Score for this keyword" },
    ],
    calc: (v) => ({ value: safe((v.competitorBid * v.competitorQS) / v.yourQS + 0.01), unit: "$", label: "Estimated CPC" }),
    insight: (val) => val < 1 ? exc("Very low estimated CPC! High QS advantage.") : val < 3 ? goo("Good estimated CPC. Competitive position.") : val < 6 ? avg("Average CPC. Improve QS to reduce cost.") : por("High CPC. Improve Quality Score significantly or reconsider keyword."),
    learning: {
      definition: "Google uses an auction where actual CPC = (next competitor's Ad Rank / your Quality Score) + $0.01. Higher QS = lower actual CPC paid.",
      whyMatters: "Understanding how CPC is calculated reveals why Quality Score is so valuable. Better QS means lower costs for the same ad position.",
      benchmark: "Google Ads average CPC: $1–$5 for most niches. High-competition (insurance, legal, finance): $10–$50.",
      goodRange: "CPC that allows positive ROAS given your conversion rate and AOV.",
      badRange: "CPC that makes profitable ROAS mathematically impossible given your margins.",
      tips: ["Improve Quality Score to directly reduce CPC", "Bid on long-tail keywords with lower competition", "Use negative keywords to prevent irrelevant clicks", "Adjust bids by device, time, and location for efficiency", "Monitor auction insights to understand competitor landscape"],
      mistakes: ["Bidding high without improving QS", "Ignoring long-tail keywords with lower CPC and high intent", "Not setting bid adjustments for top-performing segments", "Running broad keywords without negative keyword lists", "Comparing CPCs without accounting for conversion rate differences"],
      exampleMeta: "Competitor bids $6 with QS 6. Your QS is 9. Your CPC = ($6 × 6) / 9 + $0.01 = $4.01. Same ad position, 33% less cost.",
      exampleEcom: "Competitor bids $4 with QS 5. Your QS is 8. Your CPC = ($4 × 5) / 8 + $0.01 = $2.51. Major advantage.",
      faq: [
        { q: "Can I see competitor bids in Google Ads?", a: "Not directly, but use Auction Insights and Keyword Planner for competitive CPC data." },
        { q: "What's more important — bid or Quality Score?", a: "Quality Score. It has a bigger impact on both cost and ad position than bid amount alone." },
      ],
    },
    related: ["quality-score", "cpc", "ctr"],
  },

  {
    id: "search-budget", category: "google", title: "Search Budget Planner", description: "Plan your Google Search monthly budget to hit traffic targets.",
    formula: "Monthly Budget = Target CPC × Daily Target Clicks × 30",
    formulaExplanation: "Calculate required budget to achieve your desired daily click volume at your target CPC.",
    fields: [
      { key: "targetCPC",    label: "Target CPC",        unit: "$", placeholder: "3",   min: 0, step: 0.01, tooltip: "Your target or average CPC for these keywords" },
      { key: "dailyClicks",  label: "Target Daily Clicks",          placeholder: "100", min: 1, tooltip: "Number of clicks per day you want to achieve" },
    ],
    calc: (v) => ({ value: safe(v.targetCPC * v.dailyClicks * 30), unit: "$", label: "Monthly Search Budget" }),
    insight: (val) => val < 1000 ? avg("Small budget. Focus on a narrow keyword set for best results.") : val < 5000 ? goo("Good budget for a focused Google Search campaign.") : val < 20000 ? exc("Strong budget. Can run comprehensive keyword coverage.") : exc("Enterprise-level budget. Ensure structure and QS are optimized to maximize efficiency."),
    learning: {
      definition: "Search budget planning ensures you have enough spend to capture your target traffic volume and generate meaningful conversion data.",
      whyMatters: "Underfunded campaigns struggle to reach enough users and gather sufficient conversion data for Google's algorithm to optimize effectively.",
      benchmark: "Google recommends budgets of at least 10–20× your target CPA per day for the Smart Bidding algorithm to function optimally.",
      goodRange: "Budget sufficient for 100+ clicks/week per campaign for proper optimization.",
      badRange: "Below 50 clicks/week, Smart Bidding cannot optimize effectively and manual bidding is often better.",
      tips: ["Set shared budgets at the campaign level for flexibility", "Use Google's Budget Simulator to see opportunity vs spend curves", "Allocate more to weekdays vs weekends for B2B campaigns", "Plan seasonal budget increases (Q4 e-commerce, tax season for finance)", "Review Search Impression Share to see if budget is limiting reach"],
      mistakes: ["Setting budget below minimum for conversion optimization", "Spreading budget across too many campaigns", "Not accounting for CPC fluctuations from auction competition", "Forgetting to increase budget for peak seasons", "Not using Shared Budgets to prevent underspend"],
      exampleMeta: "Target CPC $2.50 × 200 daily clicks × 30 = $15,000/month. Plan for 200 conversions at 5% CVR.",
      exampleEcom: "Target CPC $1.80 × 100 clicks × 30 = $5,400/month. At 3% CVR = 90 conversions. At $70 AOV = $6,300 revenue → ROAS 1.17x. Need higher AOV or CVR.",
      faq: [
        { q: "How do I know what CPC to expect?", a: "Use Google Keyword Planner for CPC estimates. Add 20% buffer for actual auction competition." },
        { q: "What if I can't afford the full calculated budget?", a: "Narrow your keyword targeting, use exact match only, and reduce target clicks to fit budget." },
      ],
    },
    related: ["keyword-cpc", "cpc", "roas"],
  },

  {
    id: "display-budget", category: "google", title: "Display Budget Planner", description: "Plan your Google Display Network monthly budget for awareness campaigns.",
    formula: "Monthly Budget = (Target CPM ÷ 1,000) × Daily Target Impressions × 30",
    formulaExplanation: "Calculate the budget needed to achieve your impression targets on the Google Display Network.",
    fields: [
      { key: "targetCPM",    label: "Target CPM",                    unit: "$", placeholder: "5",      min: 0, step: 0.01, tooltip: "Target cost per 1,000 impressions on GDN" },
      { key: "dailyImpress", label: "Daily Target Impressions",                 placeholder: "100000", min: 1000, tooltip: "Number of impressions per day you want to achieve" },
    ],
    calc: (v) => ({ value: safe((v.targetCPM / 1000) * v.dailyImpress * 30), unit: "$", label: "Monthly Display Budget" }),
    insight: (val) => val < 500 ? avg("Small display budget. Limited awareness reach.") : val < 3000 ? goo("Good display budget for targeted awareness.") : val < 10000 ? exc("Strong display budget for broad awareness campaigns.") : exc("Enterprise display budget. Maximize with proper audience segmentation."),
    learning: {
      definition: "Display budget planning for the Google Display Network (GDN) helps estimate costs for impression-based awareness campaigns reaching 90% of internet users.",
      whyMatters: "Display campaigns build brand awareness at scale for a fraction of the cost of Search. Essential for top-of-funnel strategies.",
      benchmark: "GDN average CPM: $2–$5. YouTube: $4–$10. Programmatic premium: $8–$20.",
      goodRange: "Budget that generates enough reach for meaningful brand lift measurement.",
      badRange: "Budget too small to generate statistical significance for awareness metrics.",
      tips: ["Use Custom Intent audiences for display targeting near bottom of funnel", "Combine GDN with YouTube for full video+display awareness", "Retarget Search visitors with display for lower CPM follow-up", "Use responsive display ads for broadest inventory access", "Cap frequency to prevent ad fatigue"],
      mistakes: ["Running display campaigns without audience targeting — wastes budget on irrelevant placements", "Not excluding low-quality placements (mobile game apps, parked domains)", "Ignoring view-through conversion attribution for display", "Not testing different ad sizes and formats", "Running display only without companion search campaigns"],
      exampleMeta: "Brand awareness: Target CPM $4 × 200,000 daily impressions × 30 days = $24,000/month → 6M total impressions.",
      exampleEcom: "Retargeting display: Target CPM $8 × 20,000 daily impressions × 30 = $4,800/month → 600K impressions at 5 frequency = 120K people reached.",
      faq: [
        { q: "Is display advertising effective?", a: "Yes for awareness, retargeting, and remarketing. Display has lower direct conversion intent than Search but is more cost-effective for reach." },
        { q: "What CPM should I expect on GDN?", a: "Typically $2–$6 for standard targeting. Premium placements and YouTube can be $8–$20+." },
      ],
    },
    related: ["cpm", "reach", "impressions", "frequency"],
  },

  {
    id: "pmax-budget", category: "google", title: "PMax Budget Planner", description: "Plan Performance Max campaign budget based on revenue and ROAS targets.",
    formula: "Required Budget = Revenue Target ÷ Target ROAS",
    formulaExplanation: "Work backward from your revenue target and ROAS goal to determine required ad spend for a Performance Max campaign.",
    fields: [
      { key: "revenueTarget", label: "Monthly Revenue Target", unit: "$", placeholder: "50000", min: 0, tooltip: "Target revenue to generate from PMax campaigns" },
      { key: "targetROAS",    label: "Target ROAS",            unit: "x", placeholder: "4",    min: 0.1, step: 0.1, tooltip: "Your target Return on Ad Spend" },
    ],
    calc: (v) => ({ value: safe(v.revenueTarget / v.targetROAS), unit: "$", label: "Required Monthly Budget" }),
    insight: (val) => val < 1000 ? avg("Small PMax budget. Limited optimization capability.") : val < 5000 ? goo("Good PMax budget. Sufficient for algorithm optimization.") : val < 20000 ? exc("Strong PMax budget. Can achieve full channel coverage.") : exc("Enterprise PMax budget. Ensure proper asset groups and conversion tracking."),
    learning: {
      definition: "Performance Max (PMax) is Google's AI-driven campaign type that serves ads across all Google channels (Search, Shopping, YouTube, Display, Gmail, Discover).",
      whyMatters: "PMax leverages Google's full inventory and AI optimization. Budget planning ensures the algorithm has enough data and spend to optimize across all channels effectively.",
      benchmark: "Google recommends at least 50 conversions/month for PMax to optimize effectively. Budget accordingly based on your target CPA.",
      goodRange: "Budget allowing for 100+ conversions/month gives PMax optimal signal for AI optimization.",
      badRange: "Below 30 conversions/month, PMax struggles to find optimization signals and underperforms vs traditional campaigns.",
      tips: ["Set realistic ROAS targets — overly high ROAS targets restrict delivery", "Use conversion value rules to prioritize high-margin products", "Feed high-quality creative assets (15+ images, 5+ videos)", "Use audience signals to guide the AI (customer lists, in-market audiences)", "Monitor search term reports and add negatives regularly"],
      mistakes: ["Setting target ROAS too high — restricts delivery", "Running PMax without proper conversion tracking", "Not providing audience signals to guide AI optimization", "Pausing PMax too early — needs 6–8 weeks to optimize", "Cannibalization: PMax taking credit from branded Search campaigns"],
      exampleMeta: "Revenue target $80,000 / Target ROAS 5x = $16,000 monthly budget. At 4% CVR → 800 conversions → strong optimization signal.",
      exampleEcom: "Target $30,000 revenue / 4x ROAS = $7,500 budget. At $50 AOV = 600 orders → excellent for PMax optimization.",
      faq: [
        { q: "Should I run PMax alongside Standard Shopping?", a: "PMax generally takes priority. Run PMax for broad reach + Standard Shopping with brand terms for efficiency." },
        { q: "How long before PMax optimizes?", a: "Typically 4–8 weeks. Don't make major changes or assess performance before this period." },
      ],
    },
    related: ["roas", "search-budget", "revenue"],
  },

  // ── ECOMMERCE ─────────────────────────────────────────────────────────────────

  {
    id: "revenue-forecast", category: "ecommerce", title: "Revenue Forecast Calculator", description: "Forecast monthly e-commerce revenue from traffic and conversion data.",
    formula: "Revenue = Monthly Traffic × CVR × AOV",
    formulaExplanation: "Project expected revenue using your traffic, conversion rate, and average order value.",
    fields: [
      { key: "traffic", label: "Monthly Traffic",       placeholder: "30000", min: 1, tooltip: "Total monthly website visitors (sessions)" },
      { key: "cvr",     label: "Conversion Rate", unit: "%", placeholder: "2.5",  min: 0, step: 0.01, tooltip: "Percentage of visitors who purchase" },
      { key: "aov",     label: "Average Order Value", unit: "$", placeholder: "85", min: 0, tooltip: "Average revenue per order" },
    ],
    calc: (v) => ({ value: safe(v.traffic * (v.cvr / 100) * v.aov), unit: "$", label: "Monthly Revenue Forecast" }),
    insight: (val) => val >= 100000 ? exc("Excellent projected revenue! Well-established e-commerce operation.") : val >= 30000 ? goo("Strong revenue forecast. Good growth trajectory.") : val >= 10000 ? avg("Moderate revenue. Focus on increasing traffic and CVR.") : por("Low revenue forecast. Prioritize traffic growth and conversion optimization."),
    learning: {
      definition: "Revenue forecasting is the process of estimating future income based on projected traffic, conversion rate, and order value.",
      whyMatters: "Accurate revenue forecasting enables better inventory planning, cash flow management, and marketing budget allocation.",
      benchmark: "Successful e-commerce stores grow 30–50% YoY in early stages. Average e-commerce CVR: 1–3%. Top performers: 3–5%.",
      goodRange: "Revenue forecast that supports all operational costs plus desired profit margin.",
      badRange: "Forecast that doesn't cover operational costs including inventory, fulfillment, and overhead.",
      tips: ["Build 3-scenario forecasts: conservative, base, optimistic", "Adjust seasonally — Q4 can be 2–4× normal monthly revenue", "Track traffic sources separately (paid vs organic vs email)", "Model revenue impact of CVR improvements", "Include repeat purchase revenue in forecast"],
      mistakes: ["Using last year's data without accounting for growth", "Single-point forecasting instead of ranges", "Not accounting for seasonality", "Treating all traffic as equal quality", "Ignoring email list revenue in total forecast"],
      exampleMeta: "30,000 monthly sessions × 2.5% CVR × $90 AOV = $67,500/month. Scale traffic by 20% → $81,000.",
      exampleEcom: "Seasonal store: 50,000 November traffic × 3% CVR × $120 AOV = $180,000. October: 20,000 × 2% × $120 = $48,000.",
      faq: [
        { q: "How accurate are revenue forecasts?", a: "Typically within ±20% for experienced operators. New stores should use wider ranges." },
        { q: "How often should I update forecasts?", a: "Monthly. Weekly during peak seasons. Adjust when you have 3+ months of actuals to compare." },
      ],
    },
    related: ["aov", "conversion-rate", "profit"],
  },

  {
    id: "gross-profit", category: "ecommerce", title: "Gross Profit Calculator", description: "Calculate gross profit after deducting cost of goods sold.",
    formula: "Gross Profit = Revenue − COGS",
    formulaExplanation: "Gross profit is what's left after product costs. This is what funds your marketing, operations, and net profit.",
    fields: [
      { key: "revenue", label: "Total Revenue", unit: "$", placeholder: "50000", min: 0, tooltip: "Total revenue generated" },
      { key: "cogs",    label: "Cost of Goods Sold (COGS)", unit: "$", placeholder: "20000", min: 0, tooltip: "Total cost of products sold (manufacturing, materials, packaging, shipping)" },
    ],
    calc: (v) => ({ value: safe(v.revenue - v.cogs), unit: "$", label: "Gross Profit" }),
    insight: (val) => val >= 20000 ? exc("Excellent gross profit! Strong margin for reinvestment.") : val >= 5000 ? goo("Good gross profit. Healthy operational headroom.") : val >= 0 ? avg("Slim gross profit. Optimize COGS to free up margin.") : por("Negative gross profit. Selling below cost. Serious pricing or COGS issue."),
    learning: {
      definition: "Gross profit is the revenue remaining after subtracting the cost of goods sold (COGS). It represents the money available for operating expenses and profit.",
      whyMatters: "Gross profit margin determines how much you can invest in marketing, operations, and profit. Low gross margins constrain every other aspect of the business.",
      benchmark: "E-commerce gross margins: fashion 50–60%, beauty 50–70%, electronics 20–30%, supplements 60–75%, digital products 80–95%.",
      goodRange: "Above 40% gross margin allows for healthy paid acquisition and operational costs.",
      badRange: "Below 20% gross margin makes profitable customer acquisition very difficult with paid ads.",
      tips: ["Negotiate better supplier pricing at higher volumes", "Reduce packaging costs without compromising quality", "Improve inventory management to reduce waste and markdowns", "Consider manufacturing own-brand products for better margins", "Add digital products or subscriptions for near-100% margin revenue"],
      mistakes: ["Including operating expenses in COGS calculation", "Not tracking gross margin by product category", "Ignoring shrinkage and returns in COGS", "Underpricing products to compete — destroys margins", "Not renegotiating supplier costs as volume grows"],
      exampleMeta: "Revenue $50,000 - COGS $18,000 = Gross Profit $32,000 = 64% gross margin. Excellent for e-commerce.",
      exampleEcom: "Revenue $100,000 - COGS $65,000 = Gross Profit $35,000 = 35% margin. Thin but workable for electronics.",
      faq: [
        { q: "What's included in COGS for e-commerce?", a: "Product cost, packaging, shipping to customer, payment processing fees, and returns. Not included: marketing, rent, salaries." },
        { q: "How do I increase gross margin?", a: "Negotiate better supplier pricing, increase prices, reduce returns, improve product mix toward higher-margin items." },
      ],
    },
    related: ["net-profit", "profit", "margin", "revenue-forecast"],
  },

  {
    id: "net-profit", category: "ecommerce", title: "Net Profit Calculator", description: "Calculate net profit after all expenses including operating costs.",
    formula: "Net Profit = Gross Profit − Operating Expenses − Ad Spend",
    formulaExplanation: "Net profit is the true bottom line after ALL costs including marketing, staff, software, and overhead.",
    fields: [
      { key: "grossProfit", label: "Gross Profit",          unit: "$", placeholder: "30000", min: 0, tooltip: "Revenue minus COGS" },
      { key: "opex",        label: "Operating Expenses",    unit: "$", placeholder: "8000",  min: 0, tooltip: "Salaries, software, rent, utilities, etc." },
      { key: "adSpend",     label: "Total Ad Spend",        unit: "$", placeholder: "7000",  min: 0, tooltip: "All advertising and marketing spend" },
    ],
    calc: (v) => ({ value: safe(v.grossProfit - v.opex - v.adSpend), unit: "$", label: "Net Profit" }),
    insight: (val) => val > 10000 ? exc("Excellent net profit! Healthy and scalable business.") : val > 2000 ? goo("Good net profit. Profitable and growing.") : val > 0 ? avg("Slim net profit. Focus on reducing costs or growing revenue.") : por("Net loss. Business is unprofitable. Review all cost structures."),
    learning: {
      definition: "Net profit (bottom line) is what remains after ALL expenses — COGS, operating expenses, marketing, taxes, and other costs.",
      whyMatters: "Net profit is the ultimate measure of business viability. You can have high revenue with zero net profit if costs are too high.",
      benchmark: "E-commerce net margins: 5–15% of revenue is typical. Top performers: 15–25%. SaaS: 15–40%.",
      goodRange: "Net profit margin above 10% is healthy for most e-commerce businesses.",
      badRange: "Net loss or sub-5% net margin indicates structural cost problems.",
      tips: ["Reduce OPEX by automating repetitive tasks", "Negotiate better rates on all recurring software subscriptions", "Improve ad efficiency to get more revenue from same ad spend", "Increase LTV to amortize fixed costs over more revenue", "Consider outsourcing vs hiring for variable cost flexibility"],
      mistakes: ["Confusing gross profit with net profit", "Not tracking all operating expenses", "Ignoring opportunity cost of founder time", "Not planning for taxes in profit calculations", "Growing revenue without tracking net margin"],
      exampleMeta: "Gross profit $30,000 - OPEX $8,000 - Ad Spend $10,000 = Net Profit $12,000. Net margin 24% on $50K revenue. Excellent.",
      exampleEcom: "Gross profit $20,000 - OPEX $12,000 - Ad Spend $6,000 = $2,000 net profit. Only 4% net margin. Needs cost reduction.",
      faq: [
        { q: "Should taxes be included in net profit calculation?", a: "Gross net profit excludes taxes. True net profit (after-tax) subtracts applicable income tax." },
        { q: "Is positive net profit enough?", a: "Yes if it's sustainable and growing. Track net margin %, not just dollar amount." },
      ],
    },
    related: ["gross-profit", "profit", "margin", "roi"],
  },

  {
    id: "refund-rate", category: "ecommerce", title: "Refund Rate Calculator", description: "Calculate the percentage of orders that result in refunds.",
    formula: "Refund Rate = (Total Refunds ÷ Total Orders) × 100",
    formulaExplanation: "Refund rate measures how frequently customers return products. High refund rates hurt margins and signals quality or expectations issues.",
    fields: [
      { key: "refunds", label: "Total Refunds", placeholder: "25",  min: 0, tooltip: "Number of orders refunded in the period" },
      { key: "orders",  label: "Total Orders",  placeholder: "500", min: 1, tooltip: "Total orders placed in the same period" },
    ],
    calc: (v) => ({ value: safe((v.refunds / v.orders) * 100), unit: "%", label: "Refund Rate" }),
    insight: (val) => val <= 2 ? exc("Excellent! Very low refund rate. High product quality and satisfaction.") : val <= 5 ? goo("Good refund rate. Within acceptable e-commerce range.") : val <= 10 ? avg("Elevated refund rate. Investigate product quality and descriptions.") : por("High refund rate. Serious product or expectations issue. Investigate immediately."),
    learning: {
      definition: "Refund rate measures the percentage of purchases that are returned for a refund. It directly impacts revenue, margins, and customer satisfaction.",
      whyMatters: "Each refund costs you the product margin plus fulfillment costs. A 10% refund rate can eliminate 30–50% of your net profit.",
      benchmark: "E-commerce average: 5–8%. Fashion: 10–15% (high returns culture). Electronics: 5–10%. Supplements/food: 2–5%.",
      goodRange: "Below 5% refund rate is healthy for most e-commerce categories.",
      badRange: "Above 10% indicates serious product, description, or quality issues that need immediate attention.",
      tips: ["Improve product descriptions and photography to set accurate expectations", "Add size guides, detailed specifications, and comparison charts", "Include unboxing and usage videos", "Improve product quality control", "Add more detailed FAQs on product pages"],
      mistakes: ["Ignoring refund rate in profitability calculations", "Not tracking refund reasons to identify patterns", "Having a complicated refund process that hides actual refund rates", "Accepting competitor products with no differentiation — creates expectation mismatch", "Not following up with refund customers to understand root cause"],
      exampleMeta: "Fashion brand: 80 refunds / 1,000 orders = 8% refund rate. AOV $100 × 8% = $8 per order lost to returns. On 1,000 orders, $8,000 impact.",
      exampleEcom: "Electronics: 20 refunds / 400 orders = 5% refund rate. Within acceptable range. Monitor by product SKU.",
      faq: [
        { q: "How do I reduce refund rate?", a: "Better product photos, accurate descriptions, size guides, QA improvements, and post-purchase email sequences setting expectations." },
        { q: "Should I make returns difficult to reduce refund rate?", a: "No — easy returns increase conversion rates. Focus on reducing the need for returns through better products and descriptions." },
      ],
    },
    related: ["gross-profit", "aov", "net-profit"],
  },

  {
    id: "repeat-purchase-rate", category: "ecommerce", title: "Repeat Purchase Rate Calculator", description: "Calculate what percentage of customers make more than one purchase.",
    formula: "Repeat Purchase Rate = (Repeat Customers ÷ Total Customers) × 100",
    formulaExplanation: "Measures customer loyalty and retention. A higher rate means stronger LTV and lower effective CAC.",
    fields: [
      { key: "repeat", label: "Repeat Customers",  placeholder: "120",  min: 0, tooltip: "Customers who made 2+ purchases in the period" },
      { key: "total",  label: "Total Customers",   placeholder: "500",  min: 1, tooltip: "Total unique customers in the period" },
    ],
    calc: (v) => ({ value: safe((v.repeat / v.total) * 100), unit: "%", label: "Repeat Purchase Rate" }),
    insight: (val) => val >= 30 ? exc("Excellent loyalty! Strong retention and high LTV.") : val >= 15 ? goo("Good repeat rate. Healthy customer loyalty.") : val >= 5 ? avg("Average repeat rate. Invest in retention marketing to improve.") : por("Low repeat rate. Focus on post-purchase experience and email sequences."),
    learning: {
      definition: "Repeat Purchase Rate (RPR) measures the percentage of customers who return to make additional purchases. It's a direct measure of customer loyalty and LTV potential.",
      whyMatters: "Increasing repeat purchases is 5× cheaper than acquiring new customers. Higher RPR directly increases LTV, improving your sustainable CAC budget.",
      benchmark: "E-commerce average: 25–30% within 12 months. Top performers: 40%+. Subscription brands: 80%+ (inherent in model).",
      goodRange: "Above 25% RPR indicates good customer satisfaction and retention marketing.",
      badRange: "Below 10% RPR means most customers buy once and never return — unsustainable acquisition economics.",
      tips: ["Launch an email post-purchase sequence (day 1, 3, 7, 14, 30)", "Create loyalty points programs", "Offer exclusive repeat customer discounts", "Send re-engagement campaigns to lapsed customers", "Build subscription/replenishment programs for consumables"],
      mistakes: ["Not tracking repeat purchase rate at all", "Treating all products the same (some inherently have lower RPR)", "Only investing in acquisition, ignoring retention", "Not segmenting RPR by acquisition source", "Missing the correlation between RPR and customer satisfaction scores"],
      exampleMeta: "Skincare brand: 300 repeat out of 1,000 customers = 30% RPR. Introduce a loyalty program and target 40%.",
      exampleEcom: "Fashion: 150 repeat / 1,500 customers = 10% RPR. Launch a VIP loyalty tier and personalized email campaigns.",
      faq: [
        { q: "How do I increase repeat purchase rate?", a: "Post-purchase emails, loyalty programs, subscriptions, SMS marketing, and personalized product recommendations." },
        { q: "What's a good timeframe for measuring RPR?", a: "12 months is standard. Use 90 days for quick assessment of recent cohorts." },
      ],
    },
    related: ["ltv", "cac", "aov"],
  },

  // ── FINANCE ──────────────────────────────────────────────────────────────────

  {
    id: "margin", category: "finance", title: "Profit Margin Calculator", description: "Calculate gross profit margin percentage on revenue.",
    formula: "Margin % = ((Revenue − Cost) ÷ Revenue) × 100",
    formulaExplanation: "Profit margin shows what percentage of revenue becomes profit after costs. Higher margins give more budget for marketing.",
    fields: [
      { key: "revenue", label: "Total Revenue", unit: "$", placeholder: "10000", min: 0, tooltip: "Total revenue generated" },
      { key: "cost",    label: "Total Cost",    unit: "$", placeholder: "4000",  min: 0, tooltip: "Total cost (COGS + operating expenses)" },
    ],
    calc: (v) => ({ value: safe(((v.revenue - v.cost) / v.revenue) * 100), unit: "%", label: "Profit Margin" }),
    insight: (val) => val >= 60 ? exc("Excellent margin! High-margin business with strong pricing power.") : val >= 35 ? goo("Good margin. Solid business fundamentals.") : val >= 15 ? avg("Average margin. Room to reduce costs or improve pricing.") : val >= 0 ? por("Thin margin. Very little room for error. Optimize costs urgently.") : por("Negative margin. Operating at a loss. Critical action required."),
    learning: {
      definition: "Profit margin is the percentage of revenue that becomes profit after all costs. It's the fundamental measure of business pricing power and cost efficiency.",
      whyMatters: "Margin directly determines your break-even ROAS and how much you can invest in customer acquisition. Higher margins = more room to grow.",
      benchmark: "Software/SaaS: 60–80%. Digital goods: 70–90%. Beauty/supplements: 50–70%. Fashion: 40–60%. Electronics: 20–35%. Grocery: 2–5%.",
      goodRange: "Above 40% is generally healthy for e-commerce. Digital products at 70%+ are excellent.",
      badRange: "Below 10% margins make scaling through paid acquisition extremely difficult.",
      tips: ["Audit COGS quarterly and renegotiate supplier contracts", "Test price increases — customers are often less price-sensitive than assumed", "Bundle products to increase perceived value and AOV", "Reduce discounting — each 10% discount on 50% margin product halves profit", "Add high-margin digital products (guides, templates) to improve blended margin"],
      mistakes: ["Competing on price instead of value — destroys margins", "Not tracking margin by product SKU", "Giving too many discounts to hit revenue targets", "Not renegotiating supplier prices as volume grows", "Ignoring return costs in margin calculations"],
      exampleMeta: "Revenue $10,000 - Cost $3,500 = $6,500 profit = 65% margin. Premium supplement brand. Excellent for paid acquisition.",
      exampleEcom: "Revenue $50,000 - Cost $37,000 = $13,000 = 26% margin. Tight but workable if CAC is managed carefully.",
      faq: [
        { q: "Gross margin vs net margin — what's the difference?", a: "Gross margin excludes operating expenses. Net margin includes everything. Both matter." },
        { q: "How do I increase profit margins?", a: "Raise prices, reduce COGS, improve product mix toward high-margin items, and reduce discounting." },
      ],
    },
    related: ["gross-profit", "net-profit", "break-even-roas", "roi"],
  },

  {
    id: "percentage", category: "finance", title: "Percentage Change Calculator", description: "Calculate percentage change between two values.",
    formula: "% Change = ((New Value − Old Value) ÷ Old Value) × 100",
    formulaExplanation: "Measures the relative change between two values. Essential for comparing campaign performance over time.",
    fields: [
      { key: "oldVal", label: "Old Value (Period 1)", placeholder: "5000", min: 0, tooltip: "Starting or previous value" },
      { key: "newVal", label: "New Value (Period 2)", placeholder: "7500", min: 0, tooltip: "New or current value" },
    ],
    calc: (v) => ({ value: safe(((v.newVal - v.oldVal) / v.oldVal) * 100), unit: "%", label: "Percentage Change" }),
    insight: (val) => val >= 50 ? exc("Massive positive growth! Exceptional performance.") : val >= 20 ? goo("Strong positive change. Great progress.") : val >= 5 ? avg("Moderate positive change. Keep optimizing.") : val >= -5 ? avg("Nearly flat. Review strategy for growth.") : por("Negative change. Performance declining. Investigate cause."),
    learning: {
      definition: "Percentage change measures how much a value has grown or declined relative to its starting point. Essential for comparing KPIs across different time periods.",
      whyMatters: "Absolute numbers don't tell the full story. Going from $1,000 to $1,100 is 10% growth. Going from $100,000 to $101,000 is only 1% growth.",
      benchmark: "Month-over-month ROAS improvement of 5–10% is healthy. YoY revenue growth of 30%+ is strong for e-commerce.",
      goodRange: "Positive growth that outpaces industry average and inflation.",
      badRange: "Consistent negative change signals structural issues in strategy or product.",
      tips: ["Always compare like-for-like periods (adjust for seasonality)", "Use 7-day rolling averages for daily campaign metrics", "Benchmark % changes against industry and competitors", "Track % change for all core KPIs monthly", "Use % change for setting growth targets"],
      mistakes: ["Comparing different time periods without seasonality adjustment", "Reporting absolute numbers without % context", "Celebrating % growth without checking if baseline was low", "Not tracking consistent baselines for accurate comparison", "Using % change for very small numbers — results can be misleading"],
      exampleMeta: "ROAS month 1: $3.2. Month 2: $4.1. Change = (4.1-3.2)/3.2 × 100 = 28.1% improvement. Strong month-over-month growth.",
      exampleEcom: "Revenue last month $45,000. This month $58,500. Change = (58.5k-45k)/45k × 100 = 30% growth. Excellent.",
      faq: [
        { q: "What's the difference between % change and absolute change?", a: "% change is relative — useful for comparison. Absolute change is the raw dollar/unit difference. Use both." },
        { q: "How do I calculate % change in Excel?", a: "=(New-Old)/Old*100 or =(New/Old)-1. Format cell as percentage." },
      ],
    },
    related: ["roi", "roas", "revenue"],
  },

  {
    id: "commission", category: "finance", title: "Commission Calculator", description: "Calculate commission amount or team payout from sales.",
    formula: "Commission = Sales Amount × Commission Rate ÷ 100",
    formulaExplanation: "Calculate exact commission payouts for sales teams, affiliates, or agency fees based on performance.",
    fields: [
      { key: "sales", label: "Total Sales Amount", unit: "$", placeholder: "25000", min: 0, tooltip: "Total revenue generated" },
      { key: "rate",  label: "Commission Rate",    unit: "%", placeholder: "15",    min: 0, max: 100, step: 0.1, tooltip: "Percentage commission rate" },
    ],
    calc: (v) => ({ value: safe(v.sales * (v.rate / 100)), unit: "$", label: "Commission Amount" }),
    insight: (val) => val >= 10000 ? exc("High commission earnings! Great performance.") : val >= 2000 ? goo("Good commission. Strong performance.") : val >= 500 ? avg("Moderate commission. Grow sales to increase.") : por("Low commission. Focus on scaling sales volume."),
    learning: {
      definition: "Commission is a performance-based payment calculated as a percentage of revenue generated. Common in sales teams, affiliate marketing, and agency fee structures.",
      whyMatters: "Commission structures align incentives — salespeople and affiliates are motivated to maximize revenue because their earnings are directly tied to performance.",
      benchmark: "Affiliate marketing: 5–20%. SaaS sales: 8–12% of ARR. E-commerce sales reps: 5–10%. Media buying agencies: 10–20% of ad spend.",
      goodRange: "Commission rate that motivates the individual while maintaining healthy business margins.",
      badRange: "Commission rate that incentivizes volume over quality, or that's so low it provides no motivation.",
      tips: ["Structure tiered commissions (higher % at higher volumes) to reward overperformance", "Set commission on gross profit, not revenue, to protect margins", "Add accelerators at quota threshold (e.g., 150% commission over quota)", "Use trailing 12-month commission windows for LTV sales", "Clarify commission rules for returns, refunds, and chargebacks"],
      mistakes: ["Setting commission on revenue instead of profit", "No cap on commissions — can create unexpected cost surprises", "Not accounting for chargebacks in affiliate commissions", "Changing commission structure frequently — destroys trust", "Not automating commission calculations for accuracy"],
      exampleMeta: "Agency manages $100,000 in Meta ad spend at 15% management fee = $15,000/month agency commission.",
      exampleEcom: "Affiliate drives $50,000 in sales at 10% commission = $5,000 affiliate payout. If COGS is 50%, product margin = $25,000. Net after commission = $20,000.",
      faq: [
        { q: "Should commission be on revenue or profit?", a: "Profit-based commission is better for business health. Revenue-based is simpler to track but can incentivize low-margin deals." },
        { q: "What's a typical agency management fee?", a: "10–20% of ad spend, with a minimum floor (e.g., 15% or $2,000/month, whichever is higher)." },
      ],
    },
    related: ["roi", "revenue", "margin"],
  },

  {
    id: "growth-rate", category: "finance", title: "Growth Rate Calculator", description: "Calculate period-over-period growth rate for any metric.",
    formula: "Growth Rate = ((Current Period − Previous Period) ÷ Previous Period) × 100",
    formulaExplanation: "Measure how fast your key metrics are growing. Works for revenue, users, conversions, and any other KPI.",
    fields: [
      { key: "current",  label: "Current Period Value",  placeholder: "75000", min: 0, tooltip: "Current period metric (revenue, users, conversions, etc.)" },
      { key: "previous", label: "Previous Period Value", placeholder: "50000", min: 1, tooltip: "Previous period metric for comparison" },
    ],
    calc: (v) => ({ value: safe(((v.current - v.previous) / v.previous) * 100), unit: "%", label: "Growth Rate" }),
    insight: (val) => val >= 100 ? exc("Hypergrowth! 100%+ period growth.") : val >= 50 ? exc("Exceptional growth! Scaling rapidly.") : val >= 20 ? goo("Strong growth. Well above average.") : val >= 5 ? avg("Moderate growth. Consistent progress.") : val >= 0 ? avg("Flat or minimal growth. Review strategy.") : por("Negative growth. Declining metrics. Immediate attention needed."),
    learning: {
      definition: "Growth rate measures the speed at which a key metric is increasing over a given period. It's the most important indicator of business momentum.",
      whyMatters: "Growth rate shows whether your marketing investment is working. Consistent 20%+ monthly growth in early stages indicates strong product-market fit and marketing effectiveness.",
      benchmark: "High-growth startups: 20%+ MoM. Established e-commerce: 5–15% MoM. Enterprise: 10–30% YoY.",
      goodRange: "20%+ monthly growth in early stages. 10%+ MoM for more mature businesses is excellent.",
      badRange: "Consistent negative growth requires immediate strategic review.",
      tips: ["Track growth rate for all core KPIs: revenue, traffic, conversions, CAC, LTV", "Compare growth rates across channels to find winners", "Benchmark against industry data", "Set weekly growth targets and review daily", "Use cohort analysis to understand growth quality"],
      mistakes: ["Celebrating revenue growth while CAC is also growing", "Ignoring growth rate quality (not all growth is equal)", "Comparing growth rates without seasonal adjustment", "Only tracking top-line revenue growth, ignoring profit growth", "Setting unrealistic growth targets that destroy team morale when missed"],
      exampleMeta: "Revenue: $50,000 → $75,000. Growth = 50%. Excellent. Check if margin also grew, not just revenue.",
      exampleEcom: "Monthly orders: 500 → 800. Growth = 60%. Outstanding. Ensure fulfillment and inventory can keep pace.",
      faq: [
        { q: "What's a good MoM growth rate?", a: "For early-stage startups: 20–40%. For established businesses: 5–15%. Over 50% is exceptional." },
        { q: "Growth rate vs growth amount — which matters more?", a: "Both. A 50% growth rate on $1,000 base is smaller than 5% growth on $1,000,000. Consider both context and rate." },
      ],
    },
    related: ["revenue", "roi", "percentage"],
  },

  {
    id: "compound-growth", category: "finance", title: "Compound Growth Calculator", description: "Calculate value after compound growth over multiple periods.",
    formula: "Final Value = Initial Value × (1 + Rate/100)^Periods",
    formulaExplanation: "Compound growth models how value accumulates over time when gains are reinvested. Essential for LTV and long-term planning.",
    fields: [
      { key: "initial", label: "Initial Value",       unit: "$", placeholder: "10000", min: 0, tooltip: "Starting value (revenue, budget, LTV, etc.)" },
      { key: "rate",    label: "Growth Rate",         unit: "%", placeholder: "15",    min: 0, step: 0.1, tooltip: "Period growth rate percentage" },
      { key: "periods", label: "Number of Periods",             placeholder: "12",    min: 1, step: 1, tooltip: "Number of compounding periods (months, quarters, years)" },
    ],
    calc: (v) => ({ value: safe(v.initial * Math.pow(1 + v.rate / 100, v.periods)), unit: "$", label: "Final Value" }),
    insight: (val) => val >= 100000 ? exc("Exceptional final value! Compound growth is working powerfully.") : val >= 30000 ? goo("Strong final value. Solid compound growth trajectory.") : val >= 10000 ? avg("Moderate final value. Increase rate or extend periods for more impact.") : por("Low final value. Small initial base or rate. Consider both."),
    learning: {
      definition: "Compound growth calculates how a value grows when gains are reinvested each period. The power of compounding means small consistent growth rates create exponential results over time.",
      whyMatters: "Understanding compound growth helps set realistic long-term targets and demonstrates why consistent monthly improvements in metrics create outsized long-term gains.",
      benchmark: "10% MoM growth for 12 months = 214% annual growth. 5% MoM = 80% annual. 20% MoM = 792% annual.",
      goodRange: "10–20% monthly growth rate compounds to exceptional annual outcomes.",
      badRange: "Sub-5% growth barely outpaces inflation and doesn't deliver meaningful scale.",
      tips: ["Use compound growth modeling to set 6-12 month revenue targets", "Show stakeholders the long-term impact of consistent small improvements", "Model ROAS improvement impact: going from 3x to 4x ROAS compounded is enormous", "Apply compounding to LTV calculations for better long-term CAC budgets", "Plan budget increases as compound growth generates more revenue"],
      mistakes: ["Assuming linear growth instead of compound", "Not modeling different growth rate scenarios", "Ignoring the compound impact of improving conversion rates", "Setting one-year targets without monthly compounding breakdown", "Forgetting that compounding works against you too (compounding costs, debts)"],
      exampleMeta: "Agency revenue: $10,000/month growing at 10% MoM for 12 months = $31,384. The power of compound growth.",
      exampleEcom: "Store revenue $50,000/month at 15% MoM × 6 months = $115,937. From $50K to $116K in 6 months.",
      faq: [
        { q: "CAGR vs simple growth rate — what's the difference?", a: "CAGR (Compound Annual Growth Rate) is the average growth rate that achieves the total growth over multiple periods. More accurate for multi-year comparisons." },
        { q: "Can I apply this to ROAS improvement?", a: "Yes — if ROAS improves 3% each month from 3.0x, after 12 months it would be 3.0 × 1.03^12 = 4.27x." },
      ],
    },
    related: ["growth-rate", "revenue", "ltv"],
  },

  {
    id: "currency", category: "finance", title: "Currency Converter", description: "Convert ad spend or revenue between currencies.",
    formula: "Converted Amount = Original Amount × Exchange Rate",
    formulaExplanation: "Convert monetary values between currencies for international campaign management and reporting.",
    fields: [
      { key: "amount",   label: "Original Amount",   placeholder: "10000",  min: 0, tooltip: "Amount in original currency" },
      { key: "rate",     label: "Exchange Rate",      placeholder: "0.031",  min: 0, step: 0.0001, tooltip: "Exchange rate (e.g., 1 EGP = 0.031 USD, enter 0.031)" },
    ],
    calc: (v) => ({ value: safe(v.amount * v.rate), unit: "converted", label: "Converted Amount" }),
    insight: (val) => goo("Currency conversion calculated. Use current rates from your bank or XE.com for accuracy."),
    learning: {
      definition: "Currency conversion allows you to manage campaigns and report performance across different markets using consistent monetary comparisons.",
      whyMatters: "International campaigns require consistent currency reporting. Without conversion, comparing performance across regions becomes misleading.",
      benchmark: "Always use mid-market rates for planning. Use your bank's buy rate for actual transactions (typically 1–3% less favorable).",
      goodRange: "Any conversion is useful — focus on currency consistency across all reporting.",
      badRange: "Using outdated or incorrect exchange rates in financial reporting creates inaccurate P&L calculations.",
      tips: ["Use XE.com or OANDA for current mid-market rates", "Lock exchange rates in contracts with international clients", "Report international campaign performance in both local and USD", "Account for FX risk in campaign profitability calculations", "Use hedging for large international ad spend commitments"],
      mistakes: ["Using outdated exchange rates from weeks ago", "Not accounting for bank spread on actual transactions", "Forgetting to convert ALL costs consistently (CPCs, management fees, tool costs)", "Mixing currencies in the same report without conversion", "Not monitoring exchange rate impact on international campaign ROAS"],
      exampleMeta: "Egyptian client budget: EGP 300,000 × 0.031 = $9,300 USD. Report campaign spend in USD for international benchmarking.",
      exampleEcom: "UK store revenue: £15,000 × 1.27 = $19,050 USD. Compare against USD CAC for accurate profitability analysis.",
      faq: [
        { q: "Where can I get accurate exchange rates?", a: "XE.com for reference rates. Your payment processor's rate for actual transactions. Central bank rates for contracts." },
        { q: "Should I report ad performance in local or USD?", a: "Always report in local currency for ad platform metrics, but convert to USD for cross-market comparison and investor reporting." },
      ],
    },
    related: ["revenue", "roi", "profit"],
  },
];

// ─── Lookup helpers ───────────────────────────────────────────────────────────
export const CALC_MAP = Object.fromEntries(CALCULATORS.map(c => [c.id, c]));

export const CATEGORY_LABELS: Record<CalcCategory, string> = {
  meta:       "Meta & Performance",
  google:     "Google Ads",
  ecommerce:  "E-commerce",
  finance:    "Finance",
};

export const CATEGORY_COLORS: Record<CalcCategory, string> = {
  meta:       "from-blue-500 to-violet-600",
  google:     "from-green-500 to-teal-600",
  ecommerce:  "from-orange-500 to-pink-600",
  finance:    "from-yellow-500 to-amber-600",
};

export const CATEGORY_BG: Record<CalcCategory, string> = {
  meta:       "bg-blue-500/10 border-blue-500/20 text-blue-400",
  google:     "bg-green-500/10 border-green-500/20 text-green-400",
  ecommerce:  "bg-orange-500/10 border-orange-500/20 text-orange-400",
  finance:    "bg-yellow-500/10 border-yellow-500/20 text-yellow-400",
};
