import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, TrendingUp } from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

const generateSparkline = (trend: 'up' | 'down') => {
  const base = 50;
  return Array.from({ length: 10 }).map((_, i) => ({
    val: base + (trend === 'up' ? i * (Math.random() * 5 + 2) : -i * (Math.random() * 5 + 2)) + Math.random() * 10
  }));
};

export default function KPI() {
  const kpis = [
    { label: "ROAS", value: "8.5x", change: "+12%", trend: "up" },
    { label: "ROI", value: "385%", change: "+8%", trend: "up" },
    { label: "CPA", value: "$9.80", change: "-5%", trend: "up" }, // Down is good for CPA
    { label: "CTR", value: "4.2%", change: "+18%", trend: "up" },
    { label: "CPM", value: "$8.40", change: "-3%", trend: "up" },
    { label: "CPC", value: "$0.42", change: "-8%", trend: "up" },
    { label: "LTV", value: "$285", change: "+22%", trend: "up" },
    { label: "CAC", value: "$12.40", change: "+2%", trend: "down" }, // Up is bad for CAC
    { label: "AOV", value: "$127", change: "+15%", trend: "up" },
    { label: "Frequency", value: "2.4", change: "-2%", trend: "up" },
    { label: "Reach", value: "4.2M", change: "+35%", trend: "up" },
    { label: "Impressions", value: "18.6M", change: "+28%", trend: "up" },
    { label: "Clicks", value: "782K", change: "+18%", trend: "up" },
    { label: "Revenue", value: "$2.4M", change: "+42%", trend: "up" },
    { label: "Profit", value: "$1.1M", change: "+38%", trend: "up" },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold text-foreground">KPI Dashboard</h1>
        <p className="text-muted-foreground">Real-time pulse of core metrics.</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {kpis.map((kpi, idx) => {
          const isGood = kpi.trend === 'up';
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="p-4 rounded-xl bg-card border border-border backdrop-blur-md relative overflow-hidden group hover:border-primary/50 transition-colors"
            >
              <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider mb-2">{kpi.label}</div>
              <div className="text-2xl font-black text-foreground mb-1">{kpi.value}</div>
              <div className={`text-xs flex items-center font-bold ${isGood ? 'text-green-500' : 'text-red-500'}`}>
                {isGood ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                {kpi.change}
              </div>
              
              <div className="absolute bottom-0 right-0 w-24 h-12 opacity-30 group-hover:opacity-100 transition-opacity">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={generateSparkline(kpi.trend as any)}>
                    <Line 
                      type="monotone" 
                      dataKey="val" 
                      stroke={isGood ? "#10b981" : "#ef4444"} 
                      strokeWidth={2} 
                      dot={false} 
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
