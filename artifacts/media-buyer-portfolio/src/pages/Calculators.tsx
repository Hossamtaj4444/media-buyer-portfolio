import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Star, StarOff, Clock, Calculator, ChevronRight, ChevronDown,
  Copy, RotateCcw, X, TrendingUp, BookOpen, Zap, DollarSign,
  BarChart2, ShoppingCart, Pin, PinOff, CheckCircle2, Info,
  AlertTriangle, AlertCircle, Lightbulb, ArrowRight, Target
} from "lucide-react";
import {
  CALCULATORS, CALC_MAP, CATEGORY_LABELS, CATEGORY_BG, CATEGORY_COLORS,
  type CalcDefinition, type CalcCategory, type InsightLevel
} from "@/data/calculators";
import {
  RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell
} from "recharts";

// ─── Local storage helpers ────────────────────────────────────────────────────
const LS_FAV = "hm-calc-favorites";
const LS_HIST = "hm-calc-history";
const LS_PINNED = "hm-calc-pinned";

const loadLS = <T>(key: string, fallback: T): T => {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
};
const saveLS = (key: string, val: unknown) => {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
};

interface HistoryEntry { id: string; title: string; result: number; unit: string; inputs: Record<string, number>; ts: number; }

// ─── Insight icons ────────────────────────────────────────────────────────────
const InsightIcon = ({ level }: { level: InsightLevel }) => {
  if (level === "excellent") return <CheckCircle2 className="w-4 h-4 text-green-400" />;
  if (level === "good")      return <TrendingUp   className="w-4 h-4 text-blue-400" />;
  if (level === "average")   return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
  return <AlertCircle className="w-4 h-4 text-red-400" />;
};

// ─── Category icon ────────────────────────────────────────────────────────────
const CatIcon = ({ cat }: { cat: CalcCategory }) => {
  if (cat === "meta")      return <Target      className="w-4 h-4" />;
  if (cat === "google")    return <TrendingUp  className="w-4 h-4" />;
  if (cat === "ecommerce") return <ShoppingCart className="w-4 h-4" />;
  return <DollarSign className="w-4 h-4" />;
};

// ─── Animated number ──────────────────────────────────────────────────────────
const AnimatedNumber = ({ value, unit }: { value: number; unit: string }) => {
  const fmt = (v: number) => {
    if (unit === "people" || unit === "impressions") return v.toLocaleString("en-US", { maximumFractionDigits: 0 });
    if (unit === "%") return v.toFixed(2);
    if (unit === "x") return v.toFixed(2);
    if (unit === "/10") return v.toFixed(1);
    if (unit === "$" || unit === "converted") return "$" + v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return v.toLocaleString("en-US", { maximumFractionDigits: 2 });
  };
  return <span>{fmt(value)} {unit !== "$" && unit !== "converted" ? unit : ""}</span>;
};

// ─── Benchmark chart ──────────────────────────────────────────────────────────
const BenchmarkChart = ({ level }: { level: InsightLevel }) => {
  const scores: Record<InsightLevel, number> = { excellent: 95, good: 70, average: 45, poor: 20 };
  const colors: Record<InsightLevel, string> = { excellent: "#4ade80", good: "#60a5fa", average: "#facc15", poor: "#f87171" };
  const data = [{ value: scores[level] }];
  return (
    <div className="w-24 h-24 mx-auto">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart innerRadius={28} outerRadius={42} data={data} startAngle={220} endAngle={-40}>
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
          <RadialBar dataKey="value" cornerRadius={6} fill={colors[level]} background={{ fill: "rgba(255,255,255,0.05)" }} />
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
};

// ─── Calculator Engine ────────────────────────────────────────────────────────
function CalculatorEngine({ calc, onClose }: { calc: CalcDefinition; onClose: () => void }) {
  const [vals, setVals] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [showLearn, setShowLearn] = useState(false);
  const [showFaq, setShowFaq] = useState<number | null>(null);

  const numVals = useMemo(() => Object.fromEntries(calc.fields.map(f => [f.key, parseFloat(vals[f.key] || "0") || 0])), [vals, calc.fields]);

  const hasAllInputs = calc.fields.every(f => vals[f.key] && !isNaN(parseFloat(vals[f.key])));
  const result = hasAllInputs ? calc.calc(numVals) : null;
  const insight = result ? calc.insight(result.value) : null;

  const handleReset = () => { setVals({}); setShowLearn(false); };
  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(`${result.label}: ${result.value.toFixed(2)} ${result.unit}`).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    if (result && hasAllInputs) {
      const entry: HistoryEntry = { id: calc.id, title: calc.title, result: result.value, unit: result.unit, inputs: numVals, ts: Date.now() };
      const hist = loadLS<HistoryEntry[]>(LS_HIST, []);
      saveLS(LS_HIST, [entry, ...hist.filter(h => !(h.id === calc.id && Math.abs(h.ts - entry.ts) < 60000))].slice(0, 30));
    }
  }, [result?.value, calc.id]);

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border mb-3 ${CATEGORY_BG[calc.category]}`}>
            <CatIcon cat={calc.category} />{CATEGORY_LABELS[calc.category]}
          </div>
          <h2 className="text-2xl font-bold text-foreground">{calc.title}</h2>
          <p className="text-sm text-muted-foreground mt-1">{calc.description}</p>
        </div>
        <button onClick={onClose} className="p-2 rounded-xl hover:bg-muted/50 text-muted-foreground transition-colors shrink-0"><X className="w-5 h-5" /></button>
      </div>

      {/* Formula pill */}
      <div className="px-4 py-3 rounded-xl bg-primary/10 border border-primary/20 text-sm font-mono text-primary">
        {calc.formula}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Inputs</h3>
          {calc.fields.map(f => (
            <div key={f.key} className="space-y-1.5">
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-foreground">{f.label}</label>
                {f.unit && <span className="text-xs text-muted-foreground">({f.unit})</span>}
                <div className="group relative ml-auto">
                  <Info className="w-3.5 h-3.5 text-muted-foreground/50 cursor-help" />
                  <div className="absolute right-0 bottom-5 z-10 hidden group-hover:block w-48 p-2 rounded-lg bg-popover border border-border text-xs text-muted-foreground shadow-lg">
                    {f.tooltip}
                  </div>
                </div>
              </div>
              <div className="relative">
                {f.unit === "$" && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>}
                <input
                  type="number"
                  value={vals[f.key] || ""}
                  onChange={e => setVals(prev => ({ ...prev, [f.key]: e.target.value }))}
                  placeholder={f.placeholder}
                  min={f.min}
                  step={f.step ?? 1}
                  className={`w-full rounded-xl border border-border bg-background/50 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all ${f.unit === "$" ? "pl-7 pr-3" : "px-3"}`}
                />
              </div>
            </div>
          ))}

          <div className="flex gap-2 pt-2">
            <button onClick={handleReset} className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-muted-foreground border border-border rounded-lg hover:bg-muted/50 transition-colors">
              <RotateCcw className="w-3.5 h-3.5" />Reset
            </button>
            <button onClick={handleCopy} disabled={!result} className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-primary border border-primary/30 rounded-lg hover:bg-primary/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
              <Copy className="w-3.5 h-3.5" />{copied ? "Copied!" : "Copy Result"}
            </button>
          </div>
        </div>

        {/* Result */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Result</h3>
          <AnimatePresence mode="wait">
            {result && insight ? (
              <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-500/5 border border-primary/20 text-center">
                  <p className="text-xs text-muted-foreground mb-2">{result.label}</p>
                  <p className="text-4xl font-black text-foreground tracking-tight">
                    <AnimatedNumber value={result.value} unit={result.unit} />
                  </p>
                </div>
                <div className={`flex items-start gap-3 p-4 rounded-xl border ${insight.bg}`}>
                  <div className="flex items-center gap-2 shrink-0">
                    <InsightIcon level={insight.level} />
                    <span className={`text-xs font-bold uppercase tracking-wider ${insight.color}`}>{insight.label}</span>
                  </div>
                  <p className="text-sm text-foreground/90">{insight.message}</p>
                </div>
                <div className="flex justify-center">
                  <BenchmarkChart level={insight.level} />
                </div>
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 rounded-2xl border border-dashed border-border text-center">
                <Calculator className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">Fill in the fields to see your result</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Formula explanation */}
      <div className="p-4 rounded-xl bg-muted/20 border border-border">
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb className="w-4 h-4 text-yellow-400" />
          <span className="text-sm font-semibold text-foreground">Formula Explanation</span>
        </div>
        <p className="text-sm text-muted-foreground">{calc.formulaExplanation}</p>
      </div>

      {/* Learn toggle */}
      <button
        onClick={() => setShowLearn(prev => !prev)}
        className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl bg-gradient-to-r from-primary/10 to-blue-500/10 border border-primary/20 hover:from-primary/20 hover:to-blue-500/20 transition-all"
      >
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">Learn This Metric</span>
          <span className="text-xs text-muted-foreground">— industry benchmarks, tips & examples</span>
        </div>
        <ChevronDown className={`w-4 h-4 text-primary transition-transform ${showLearn ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {showLearn && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="space-y-5 pt-2">
              {/* Definition */}
              <div className="p-4 rounded-xl bg-card/50 border border-border space-y-3">
                <h4 className="text-sm font-semibold text-foreground flex items-center gap-2"><Info className="w-4 h-4 text-primary" />What is {calc.title.replace(" Calculator", "").replace(" Estimator", "").replace(" Planner", "")}?</h4>
                <p className="text-sm text-muted-foreground">{calc.learning.definition}</p>
                <h4 className="text-sm font-semibold text-foreground mt-3">Why it matters</h4>
                <p className="text-sm text-muted-foreground">{calc.learning.whyMatters}</p>
              </div>

              {/* Benchmarks */}
              <div className="p-4 rounded-xl bg-card/50 border border-border space-y-3">
                <h4 className="text-sm font-semibold text-foreground flex items-center gap-2"><BarChart2 className="w-4 h-4 text-blue-400" />Industry Benchmarks</h4>
                <p className="text-sm text-muted-foreground">{calc.learning.benchmark}</p>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                    <p className="text-xs font-semibold text-green-400 mb-1">✓ Good Range</p>
                    <p className="text-xs text-muted-foreground">{calc.learning.goodRange}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                    <p className="text-xs font-semibold text-red-400 mb-1">✗ Needs Work</p>
                    <p className="text-xs text-muted-foreground">{calc.learning.badRange}</p>
                  </div>
                </div>
              </div>

              {/* Tips + Mistakes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-card/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400" />Optimization Tips</h4>
                  <ul className="space-y-2">
                    {calc.learning.tips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <ArrowRight className="w-3 h-3 text-primary shrink-0 mt-0.5" />{tip}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-card/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-red-400" />Common Mistakes</h4>
                  <ul className="space-y-2">
                    {calc.learning.mistakes.map((m, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <span className="text-red-400 shrink-0">✕</span>{m}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Examples */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
                  <p className="text-xs font-semibold text-blue-400 mb-2">Meta Ads Example</p>
                  <p className="text-sm text-muted-foreground">{calc.learning.exampleMeta}</p>
                </div>
                <div className="p-4 rounded-xl bg-orange-500/5 border border-orange-500/20">
                  <p className="text-xs font-semibold text-orange-400 mb-2">E-commerce Example</p>
                  <p className="text-sm text-muted-foreground">{calc.learning.exampleEcom}</p>
                </div>
              </div>

              {/* FAQ */}
              <div className="p-4 rounded-xl bg-card/50 border border-border">
                <h4 className="text-sm font-semibold text-foreground mb-3">Frequently Asked Questions</h4>
                <div className="space-y-2">
                  {calc.learning.faq.map((item, i) => (
                    <div key={i} className="rounded-lg border border-border overflow-hidden">
                      <button onClick={() => setShowFaq(showFaq === i ? null : i)} className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-foreground text-left hover:bg-muted/30 transition-colors">
                        {item.q}
                        <ChevronDown className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform ${showFaq === i ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {showFaq === i && (
                          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                            <p className="px-3 py-2.5 text-xs text-muted-foreground border-t border-border bg-muted/10">{item.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related */}
              {calc.related.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-3">Related Calculators</h4>
                  <div className="flex flex-wrap gap-2">
                    {calc.related.map(id => CALC_MAP[id] && (
                      <button key={id} className="px-3 py-1.5 text-xs font-medium rounded-lg border border-border bg-card/50 hover:border-primary/50 hover:text-primary transition-all">
                        {CALC_MAP[id].title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Calculator Card ──────────────────────────────────────────────────────────
function CalcCard({ calc, isFav, isPinned, isActive, onSelect, onFav, onPin }:
  { calc: CalcDefinition; isFav: boolean; isPinned: boolean; isActive: boolean; onSelect: () => void; onFav: () => void; onPin: () => void }
) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`relative rounded-2xl border bg-card/50 backdrop-blur-md cursor-pointer transition-all duration-200 group
        ${isActive ? "border-primary/60 shadow-[0_0_20px_rgba(124,58,237,0.3)]" : "border-border hover:border-primary/40 hover:shadow-[0_0_12px_rgba(124,58,237,0.15)]"}`}
      onClick={onSelect}
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium border ${CATEGORY_BG[calc.category]}`}>
            <CatIcon cat={calc.category} />{CATEGORY_LABELS[calc.category]}
          </div>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity" onClick={e => e.stopPropagation()}>
            <button onClick={onPin} className="p-1 rounded-md hover:bg-muted/50 text-muted-foreground hover:text-yellow-400 transition-colors">
              {isPinned ? <Pin className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" /> : <PinOff className="w-3.5 h-3.5" />}
            </button>
            <button onClick={onFav} className="p-1 rounded-md hover:bg-muted/50 text-muted-foreground hover:text-yellow-400 transition-colors">
              {isFav ? <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" /> : <StarOff className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
        <h3 className="font-bold text-foreground text-sm mb-1.5 group-hover:text-primary transition-colors">{calc.title}</h3>
        <p className="text-xs text-muted-foreground line-clamp-2">{calc.description}</p>
        <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
          <code className="text-xs text-muted-foreground/60 font-mono truncate">{calc.formula.split("=")[0].trim()} =…</code>
          <ChevronRight className={`w-4 h-4 text-primary transition-transform ${isActive ? "rotate-90" : "group-hover:translate-x-0.5"}`} />
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Calculators() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<CalcCategory | "all">("all");
  const [activeTab, setActiveTab] = useState<"all" | "favorites" | "recent" | "pinned">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => loadLS(LS_FAV, []));
  const [pinned, setPinned] = useState<string[]>(() => loadLS(LS_PINNED, []));
  const [history, setHistory] = useState<HistoryEntry[]>(() => loadLS(LS_HIST, []));

  const toggleFav = (id: string) => setFavorites(prev => { const n = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]; saveLS(LS_FAV, n); return n; });
  const togglePin = (id: string) => setPinned(prev => { const n = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]; saveLS(LS_PINNED, n); return n; });

  const visibleCalcs = useMemo(() => {
    let list = CALCULATORS;
    if (activeTab === "favorites") list = list.filter(c => favorites.includes(c.id));
    if (activeTab === "pinned") list = list.filter(c => pinned.includes(c.id));
    if (activeTab === "recent") {
      const ids = [...new Set(history.map(h => h.id))].slice(0, 12);
      list = ids.map(id => CALC_MAP[id]).filter(Boolean);
    }
    if (category !== "all") list = list.filter(c => c.category === category);
    if (search) list = list.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase()));
    return list;
  }, [search, category, activeTab, favorites, pinned, history]);

  const selectedCalc = selectedId ? CALC_MAP[selectedId] : null;

  const catCounts: Record<string, number> = useMemo(() => {
    const base = CALCULATORS;
    const r: Record<string, number> = { all: base.length };
    (["meta", "google", "ecommerce", "finance"] as CalcCategory[]).forEach(c => { r[c] = base.filter(x => x.category === c).length; });
    return r;
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <h1 className="text-4xl font-bold text-foreground">Marketing Calculator Suite</h1>
        <p className="text-xl text-muted-foreground">39 professional calculators with educational insights for performance marketers.</p>
      </motion.div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Calculators", value: "39", icon: <Calculator className="w-5 h-5 text-primary" />, gradient: "from-primary/20 to-blue-500/10" },
          { label: "Categories", value: "4", icon: <BarChart2 className="w-5 h-5 text-green-400" />, gradient: "from-green-500/20 to-teal-500/10" },
          { label: "Saved Favorites", value: String(favorites.length), icon: <Star className="w-5 h-5 text-yellow-400" />, gradient: "from-yellow-500/20 to-amber-500/10" },
          { label: "Calculations Run", value: String(history.length), icon: <Clock className="w-5 h-5 text-purple-400" />, gradient: "from-purple-500/20 to-pink-500/10" },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className={`p-4 rounded-2xl bg-gradient-to-br ${s.gradient} border border-border backdrop-blur-md`}>
            <div className="flex items-center gap-2 mb-1">{s.icon}<span className="text-xs text-muted-foreground">{s.label}</span></div>
            <p className="text-2xl font-black text-foreground">{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Search + Tabs */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search calculators… (CPC, ROAS, LTV, CTR…)"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-2xl border border-border bg-card/50 backdrop-blur text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
          />
          {search && <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md hover:bg-muted/50"><X className="w-4 h-4 text-muted-foreground" /></button>}
        </div>

        {/* View tabs */}
        <div className="flex flex-wrap gap-2">
          {(["all", "favorites", "recent", "pinned"] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${activeTab === tab ? "bg-primary text-white shadow-[0_0_12px_rgba(124,58,237,0.4)]" : "bg-card/50 border border-border text-muted-foreground hover:border-primary/40"}`}>
              {tab === "all" ? `All (${catCounts.all})` : tab === "favorites" ? `⭐ Favorites (${favorites.length})` : tab === "pinned" ? `📌 Pinned (${pinned.length})` : `🕐 Recent (${[...new Set(history.map(h => h.id))].length})`}
            </button>
          ))}
        </div>

        {/* Category filters */}
        {activeTab === "all" && (
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setCategory("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${category === "all" ? "bg-primary/20 border border-primary/50 text-primary" : "bg-card/30 border border-border text-muted-foreground hover:border-primary/30"}`}>
              All Categories
            </button>
            {(["meta", "google", "ecommerce", "finance"] as CalcCategory[]).map(cat => (
              <button key={cat} onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${category === cat ? CATEGORY_BG[cat] : "bg-card/30 border-border text-muted-foreground hover:border-primary/30"}`}>
                {CATEGORY_LABELS[cat]} ({catCounts[cat]})
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Calculator Grid */}
      {visibleCalcs.length === 0 ? (
        <div className="py-20 text-center">
          <Search className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
          <p className="text-muted-foreground">No calculators found. Try a different search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {visibleCalcs.map(calc => (
            <CalcCard
              key={calc.id}
              calc={calc}
              isFav={favorites.includes(calc.id)}
              isPinned={pinned.includes(calc.id)}
              isActive={selectedId === calc.id}
              onSelect={() => setSelectedId(prev => prev === calc.id ? null : calc.id)}
              onFav={() => toggleFav(calc.id)}
              onPin={() => togglePin(calc.id)}
            />
          ))}
        </div>
      )}

      {/* Expanded Calculator Panel */}
      <AnimatePresence>
        {selectedCalc && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="rounded-2xl bg-card/70 border border-primary/30 backdrop-blur-md p-6 shadow-[0_0_40px_rgba(124,58,237,0.2)]"
          >
            <CalculatorEngine
              key={selectedCalc.id}
              calc={selectedCalc}
              onClose={() => setSelectedId(null)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* History panel */}
      {history.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Clock className="w-5 h-5 text-muted-foreground" />Recent Calculations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {history.slice(0, 6).map((entry, i) => (
              <button key={i} onClick={() => setSelectedId(entry.id)}
                className="flex items-center gap-3 p-3 rounded-xl bg-card/30 border border-border hover:border-primary/40 transition-all text-left">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Calculator className="w-4 h-4 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-foreground truncate">{entry.title}</p>
                  <p className="text-xs text-muted-foreground">{entry.result.toFixed(2)} {entry.unit}</p>
                </div>
                <p className="text-xs text-muted-foreground/50 ml-auto shrink-0">{new Date(entry.ts).toLocaleDateString()}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
