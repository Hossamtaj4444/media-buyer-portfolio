import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FlaskConical, Calculator, DollarSign, TrendingUp, Percent, RotateCcw, Zap, BarChart2 } from "lucide-react";

type CalcType = {
  id: string; name: string; short: string; icon: React.ElementType; gradient: string; color: string;
};

const calculators: CalcType[] = [
  { id: "roi", name: "ROI Calculator", short: "ROI", icon: TrendingUp, gradient: "from-green-500 to-emerald-600", color: "#10b981" },
  { id: "roas", name: "ROAS Calculator", short: "ROAS", icon: BarChart2, gradient: "from-blue-500 to-indigo-600", color: "#3b82f6" },
  { id: "cpa", name: "CPA Calculator", short: "CPA", icon: DollarSign, gradient: "from-purple-500 to-violet-600", color: "#7c3aed" },
  { id: "ctr", name: "CTR Calculator", short: "CTR", icon: Percent, gradient: "from-cyan-500 to-teal-600", color: "#06b6d4" },
  { id: "cpm", name: "CPM Calculator", short: "CPM", icon: Calculator, gradient: "from-orange-500 to-amber-600", color: "#f59e0b" },
  { id: "cpc", name: "CPC Calculator", short: "CPC", icon: DollarSign, gradient: "from-red-500 to-rose-600", color: "#ef4444" },
  { id: "cac", name: "CAC Calculator", short: "CAC", icon: TrendingUp, gradient: "from-pink-500 to-rose-600", color: "#ec4899" },
  { id: "ltv", name: "LTV Calculator", short: "LTV", icon: BarChart2, gradient: "from-lime-500 to-green-600", color: "#84cc16" },
  { id: "aov", name: "AOV Calculator", short: "AOV", icon: Calculator, gradient: "from-sky-500 to-blue-600", color: "#0ea5e9" },
  { id: "revenue", name: "Revenue Calculator", short: "Rev", icon: DollarSign, gradient: "from-violet-500 to-purple-700", color: "#8b5cf6" },
  { id: "profit", name: "Profit Calculator", short: "Profit", icon: TrendingUp, gradient: "from-emerald-500 to-green-700", color: "#10b981" },
  { id: "breakeven", name: "Break-even Calculator", short: "B/E", icon: Zap, gradient: "from-yellow-500 to-amber-700", color: "#eab308" },
  { id: "currency", name: "Currency Converter", short: "FX", icon: RotateCcw, gradient: "from-gray-500 to-slate-700", color: "#94a3b8" },
];

type Fields = Record<string, string>;

function useCalc(id: string): { fields: { key: string; label: string; unit: string }[]; calc: (f: Fields) => { label: string; value: string; color: string }[] } {
  const configs: Record<string, ReturnType<typeof useCalc>> = {
    roi: {
      fields: [{ key: "revenue", label: "Revenue ($)", unit: "$" }, { key: "cost", label: "Ad Spend ($)", unit: "$" }],
      calc: (f) => {
        const rev = parseFloat(f.revenue) || 0; const cost = parseFloat(f.cost) || 0;
        const roi = cost > 0 ? ((rev - cost) / cost * 100).toFixed(2) : "0";
        const profit = (rev - cost).toFixed(2);
        return [{ label: "ROI", value: `${roi}%`, color: parseFloat(roi) > 0 ? "#10b981" : "#ef4444" }, { label: "Net Profit", value: `$${profit}`, color: "#7c3aed" }];
      },
    },
    roas: {
      fields: [{ key: "revenue", label: "Revenue ($)", unit: "$" }, { key: "spend", label: "Ad Spend ($)", unit: "$" }],
      calc: (f) => {
        const rev = parseFloat(f.revenue) || 0; const sp = parseFloat(f.spend) || 0;
        const roas = sp > 0 ? (rev / sp).toFixed(2) : "0";
        return [{ label: "ROAS", value: `${roas}x`, color: parseFloat(roas) >= 3 ? "#10b981" : "#ef4444" }, { label: "Profit", value: `$${(rev - sp).toFixed(2)}`, color: "#7c3aed" }];
      },
    },
    cpa: {
      fields: [{ key: "spend", label: "Ad Spend ($)", unit: "$" }, { key: "conversions", label: "Conversions", unit: "#" }],
      calc: (f) => {
        const sp = parseFloat(f.spend) || 0; const conv = parseFloat(f.conversions) || 0;
        const cpa = conv > 0 ? (sp / conv).toFixed(2) : "0";
        return [{ label: "CPA", value: `$${cpa}`, color: "#3b82f6" }, { label: "Spend / Conv", value: `$${cpa}`, color: "#7c3aed" }];
      },
    },
    ctr: {
      fields: [{ key: "clicks", label: "Clicks", unit: "#" }, { key: "impressions", label: "Impressions", unit: "#" }],
      calc: (f) => {
        const cl = parseFloat(f.clicks) || 0; const imp = parseFloat(f.impressions) || 0;
        const ctr = imp > 0 ? (cl / imp * 100).toFixed(3) : "0";
        return [{ label: "CTR", value: `${ctr}%`, color: parseFloat(ctr) >= 2 ? "#10b981" : "#ef4444" }, { label: "Clicks per 1000", value: `${(parseFloat(ctr) * 10).toFixed(1)}`, color: "#7c3aed" }];
      },
    },
    cpm: {
      fields: [{ key: "spend", label: "Ad Spend ($)", unit: "$" }, { key: "impressions", label: "Impressions", unit: "#" }],
      calc: (f) => {
        const sp = parseFloat(f.spend) || 0; const imp = parseFloat(f.impressions) || 0;
        const cpm = imp > 0 ? (sp / imp * 1000).toFixed(2) : "0";
        return [{ label: "CPM", value: `$${cpm}`, color: "#f59e0b" }, { label: "Cost per Impression", value: `$${(parseFloat(cpm) / 1000).toFixed(5)}`, color: "#7c3aed" }];
      },
    },
    cpc: {
      fields: [{ key: "spend", label: "Ad Spend ($)", unit: "$" }, { key: "clicks", label: "Clicks", unit: "#" }],
      calc: (f) => {
        const sp = parseFloat(f.spend) || 0; const cl = parseFloat(f.clicks) || 0;
        const cpc = cl > 0 ? (sp / cl).toFixed(3) : "0";
        return [{ label: "CPC", value: `$${cpc}`, color: "#ef4444" }, { label: "Clicks Budget", value: `${cl}`, color: "#7c3aed" }];
      },
    },
    cac: {
      fields: [{ key: "marketing", label: "Marketing Spend ($)", unit: "$" }, { key: "sales", label: "Sales Spend ($)", unit: "$" }, { key: "customers", label: "New Customers", unit: "#" }],
      calc: (f) => {
        const total = (parseFloat(f.marketing) || 0) + (parseFloat(f.sales) || 0);
        const cust = parseFloat(f.customers) || 0;
        const cac = cust > 0 ? (total / cust).toFixed(2) : "0";
        return [{ label: "CAC", value: `$${cac}`, color: "#ec4899" }, { label: "Total Spend", value: `$${total.toFixed(2)}`, color: "#7c3aed" }];
      },
    },
    ltv: {
      fields: [{ key: "aov", label: "Avg Order Value ($)", unit: "$" }, { key: "freq", label: "Purchase Frequency (yr)", unit: "x" }, { key: "lifespan", label: "Customer Lifespan (yr)", unit: "yr" }],
      calc: (f) => {
        const aov = parseFloat(f.aov) || 0; const freq = parseFloat(f.freq) || 0; const life = parseFloat(f.lifespan) || 0;
        const ltv = (aov * freq * life).toFixed(2);
        return [{ label: "LTV", value: `$${ltv}`, color: "#84cc16" }, { label: "Annual Value", value: `$${(aov * freq).toFixed(2)}`, color: "#7c3aed" }];
      },
    },
    aov: {
      fields: [{ key: "revenue", label: "Total Revenue ($)", unit: "$" }, { key: "orders", label: "Number of Orders", unit: "#" }],
      calc: (f) => {
        const rev = parseFloat(f.revenue) || 0; const ord = parseFloat(f.orders) || 0;
        const aov = ord > 0 ? (rev / ord).toFixed(2) : "0";
        return [{ label: "AOV", value: `$${aov}`, color: "#0ea5e9" }, { label: "Total Orders", value: `${ord}`, color: "#7c3aed" }];
      },
    },
    revenue: {
      fields: [{ key: "price", label: "Price per Unit ($)", unit: "$" }, { key: "units", label: "Units Sold", unit: "#" }],
      calc: (f) => {
        const p = parseFloat(f.price) || 0; const u = parseFloat(f.units) || 0;
        const rev = (p * u).toFixed(2);
        return [{ label: "Revenue", value: `$${rev}`, color: "#8b5cf6" }, { label: "Units × Price", value: `${u} × $${p}`, color: "#7c3aed" }];
      },
    },
    profit: {
      fields: [{ key: "revenue", label: "Revenue ($)", unit: "$" }, { key: "cogs", label: "Cost of Goods ($)", unit: "$" }, { key: "adspend", label: "Ad Spend ($)", unit: "$" }],
      calc: (f) => {
        const rev = parseFloat(f.revenue) || 0; const cogs = parseFloat(f.cogs) || 0; const ads = parseFloat(f.adspend) || 0;
        const profit = (rev - cogs - ads).toFixed(2);
        const margin = rev > 0 ? ((parseFloat(profit) / rev) * 100).toFixed(1) : "0";
        return [{ label: "Net Profit", value: `$${profit}`, color: parseFloat(profit) > 0 ? "#10b981" : "#ef4444" }, { label: "Margin", value: `${margin}%`, color: "#7c3aed" }];
      },
    },
    breakeven: {
      fields: [{ key: "fixed", label: "Fixed Costs ($)", unit: "$" }, { key: "price", label: "Price per Unit ($)", unit: "$" }, { key: "variable", label: "Variable Cost per Unit ($)", unit: "$" }],
      calc: (f) => {
        const fixed = parseFloat(f.fixed) || 0; const price = parseFloat(f.price) || 0; const varCost = parseFloat(f.variable) || 0;
        const contrib = price - varCost;
        const units = contrib > 0 ? (fixed / contrib).toFixed(0) : "∞";
        const revenue = contrib > 0 ? (parseFloat(units) * price).toFixed(2) : "∞";
        return [{ label: "Break-even Units", value: `${units}`, color: "#eab308" }, { label: "Break-even Revenue", value: `$${revenue}`, color: "#7c3aed" }];
      },
    },
    currency: {
      fields: [{ key: "amount", label: "Amount (USD)", unit: "$" }, { key: "rate", label: "Exchange Rate", unit: "×" }],
      calc: (f) => {
        const amount = parseFloat(f.amount) || 0; const rate = parseFloat(f.rate) || 1;
        const converted = (amount * rate).toFixed(2);
        return [{ label: "Converted", value: `${converted}`, color: "#94a3b8" }, { label: "Rate Applied", value: `×${rate}`, color: "#7c3aed" }];
      },
    },
  };
  return configs[id] || { fields: [], calc: () => [] };
}

function CalcPanel({ calc }: { calc: CalcType }) {
  const config = useCalc(calc.id);
  const [fields, setFields] = useState<Fields>(Object.fromEntries(config.fields.map(f => [f.key, ""])));
  const results = config.calc(fields);
  const hasInput = Object.values(fields).some(v => v !== "");
  const Icon = calc.icon;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {config.fields.map(field => (
          <div key={field.key}>
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">{field.label}</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-mono">{field.unit}</span>
              <input
                type="number" min="0" value={fields[field.key]}
                onChange={e => setFields(f => ({ ...f, [field.key]: e.target.value }))}
                placeholder="0"
                className="w-full pl-7 pr-3 py-2.5 rounded-lg bg-background/50 border border-border text-foreground text-sm focus:outline-none focus:border-primary/50 focus:shadow-[0_0_0_3px_rgba(124,58,237,0.15)] transition-all font-mono"
              />
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {hasInput && (
          <motion.div key="results" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="grid grid-cols-2 gap-3">
            {results.map(r => (
              <div key={r.label} className="p-4 rounded-xl bg-background/50 border border-border text-center">
                <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">{r.label}</p>
                <motion.p key={r.value} initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400 }}
                  className="text-2xl font-extrabold" style={{ color: r.color }}>
                  {r.value}
                </motion.p>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button onClick={() => setFields(Object.fromEntries(config.fields.map(f => [f.key, ""])))}
        className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors">
        <RotateCcw className="w-3.5 h-3.5" /> Reset
      </button>
    </div>
  );
}

export default function MarketingToolsLab() {
  const [activeCalc, setActiveCalc] = useState(calculators[0]);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20">
            <FlaskConical className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground">Marketing Tools Lab</h1>
            <p className="text-muted-foreground">Interactive calculators for performance marketers</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar Selector */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
          className="p-4 rounded-2xl bg-card/50 border border-border backdrop-blur-md h-fit">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-2">Calculators</p>
          <div className="space-y-1">
            {calculators.map(c => {
              const Icon = c.icon;
              const isActive = activeCalc.id === c.id;
              return (
                <motion.button key={c.id} onClick={() => setActiveCalc(c)} whileHover={{ x: 2 }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive ? "text-white shadow-md" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"}`}
                  style={isActive ? { background: `linear-gradient(135deg, ${c.color}33, ${c.color}22)`, borderColor: `${c.color}44`, border: `1px solid ${c.color}44` } : {}}>
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${isActive ? "bg-white/20" : "bg-secondary"}`}
                    style={isActive ? { background: `${c.color}33` } : {}}>
                    <Icon className="w-3.5 h-3.5" style={{ color: isActive ? c.color : "" }} />
                  </div>
                  <span>{c.name}</span>
                  {isActive && (
                    <motion.div layoutId="activeIndicator" className="ml-auto w-1.5 h-1.5 rounded-full" style={{ backgroundColor: c.color }} />
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Calc Panel */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}
          className="lg:col-span-2 p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
          <AnimatePresence mode="wait">
            <motion.div key={activeCalc.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}>
              {/* Panel Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${activeCalc.gradient} flex items-center justify-center shadow-md`}>
                  <activeCalc.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-foreground">{activeCalc.name}</h2>
                  <p className="text-xs text-muted-foreground">Enter values below to calculate</p>
                </div>
              </div>
              <CalcPanel calc={activeCalc} />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Quick Access Grid */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Quick Access</p>
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 gap-3">
          {calculators.map((c, i) => {
            const Icon = c.icon;
            const isActive = activeCalc.id === c.id;
            return (
              <motion.button key={c.id} onClick={() => setActiveCalc(c)}
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + i * 0.04 }}
                whileHover={{ y: -3, scale: 1.05 }}
                className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${isActive ? "bg-primary/10 border-primary/40" : "bg-card/30 border-border hover:border-primary/30"}`}>
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${c.gradient} flex items-center justify-center`}
                  style={{ boxShadow: isActive ? `0 0 12px ${c.color}60` : "none" }}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-[10px] font-bold" style={{ color: isActive ? c.color : "" }}>{c.short}</span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
