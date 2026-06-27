import { motion } from "framer-motion";
import { SiMeta } from "react-icons/si";
import { DollarSign, MousePointerClick, Eye, Activity } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from "recharts";

export default function MetaAds() {
  const campaigns = [
    { name: "ASC+ Broad - Global", status: "Active", budget: "$1,500/day", impressions: "1.2M", clicks: "45K", ctr: "3.75%", cpa: "$12.40", roas: "4.2x", conv: "121", score: 98 },
    { name: "Retargeting - DPA", status: "Active", budget: "$300/day", impressions: "150K", clicks: "12K", ctr: "8.00%", cpa: "$8.50", roas: "9.5x", conv: "35", score: 95 },
    { name: "LAL 1% Purchasers", status: "Active", budget: "$500/day", impressions: "350K", clicks: "15K", ctr: "4.28%", cpa: "$15.20", roas: "3.8x", conv: "32", score: 92 },
    { name: "Interest - Competitors", status: "Paused", budget: "$200/day", impressions: "200K", clicks: "5K", ctr: "2.50%", cpa: "$25.00", roas: "1.5x", conv: "8", score: 65 },
    { name: "Advantage+ App", status: "Active", budget: "$800/day", impressions: "800K", clicks: "30K", ctr: "3.75%", cpa: "$2.50", roas: "-", conv: "320", score: 94 },
    { name: "Engagement - Video View", status: "Active", budget: "$100/day", impressions: "500K", clicks: "8K", ctr: "1.60%", cpa: "$0.12", roas: "-", conv: "-", score: 88 },
    { name: "Lead Gen - Ebook", status: "Active", budget: "$400/day", impressions: "250K", clicks: "10K", ctr: "4.00%", cpa: "$8.00", roas: "-", conv: "50", score: 91 },
    { name: "Catalog Sales - Broad", status: "Paused", budget: "$250/day", impressions: "180K", clicks: "6K", ctr: "3.33%", cpa: "$22.00", roas: "2.1x", conv: "11", score: 72 },
  ];

  const audienceData = [
    { name: "25-34", value: 45 },
    { name: "35-44", value: 30 },
    { name: "18-24", value: 15 },
    { name: "45-54", value: 10 },
  ];
  const COLORS = ['#3b82f6', '#8b5cf6', '#6366f1', '#a855f7'];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4"
      >
        <div className="w-16 h-16 rounded-2xl bg-[#1877F2]/10 flex items-center justify-center border border-[#1877F2]/20">
          <SiMeta className="w-10 h-10 text-[#1877F2]" />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-foreground">Meta Ads Dashboard</h1>
          <p className="text-muted-foreground">Live campaign performance & audience insights.</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-6 rounded-xl bg-card border border-border backdrop-blur-md">
          <div className="text-sm text-muted-foreground flex items-center gap-2 mb-2"><DollarSign className="w-4 h-4" /> Spend (30d)</div>
          <div className="text-3xl font-bold">$124,500</div>
          <div className="text-xs text-green-500 mt-1">+12% vs previous</div>
        </div>
        <div className="p-6 rounded-xl bg-card border border-border backdrop-blur-md">
          <div className="text-sm text-muted-foreground flex items-center gap-2"><DollarSign className="w-4 h-4 text-green-500" /> Revenue (30d)</div>
          <div className="text-3xl font-bold text-green-400">$684,750</div>
          <div className="text-xs text-green-500 mt-1">+18% vs previous</div>
        </div>
        <div className="p-6 rounded-xl bg-card border border-border backdrop-blur-md">
          <div className="text-sm text-muted-foreground flex items-center gap-2"><MousePointerClick className="w-4 h-4" /> Avg CTR</div>
          <div className="text-3xl font-bold">4.25%</div>
          <div className="text-xs text-green-500 mt-1">+0.5% vs previous</div>
        </div>
        <div className="p-6 rounded-xl bg-card border border-border backdrop-blur-md">
          <div className="text-sm text-muted-foreground flex items-center gap-2"><Activity className="w-4 h-4 text-primary" /> Avg ROAS</div>
          <div className="text-3xl font-bold text-primary drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]">5.5x</div>
          <div className="text-xs text-green-500 mt-1">+0.8x vs previous</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 p-6 rounded-xl bg-card border border-border backdrop-blur-md overflow-x-auto"
        >
          <h3 className="text-lg font-bold mb-6">Top Campaigns</h3>
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-secondary/50 rounded-lg">
              <tr>
                <th className="px-4 py-3 rounded-l-lg">Campaign</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Budget</th>
                <th className="px-4 py-3">CTR</th>
                <th className="px-4 py-3">CPA</th>
                <th className="px-4 py-3">ROAS</th>
                <th className="px-4 py-3 rounded-r-lg">Score</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((camp, idx) => (
                <tr key={idx} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-4 font-medium">{camp.name}</td>
                  <td className="px-4 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${camp.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {camp.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-muted-foreground">{camp.budget}</td>
                  <td className="px-4 py-4 font-medium">{camp.ctr}</td>
                  <td className="px-4 py-4 font-medium">{camp.cpa}</td>
                  <td className={`px-4 py-4 font-bold ${camp.roas !== '-' && parseFloat(camp.roas) > 3 ? 'text-green-400' : 'text-foreground'}`}>{camp.roas}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div className={`h-full ${camp.score > 90 ? 'bg-green-500' : camp.score > 70 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${camp.score}%` }}></div>
                      </div>
                      <span className="text-xs">{camp.score}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-xl bg-card border border-border backdrop-blur-md"
          >
            <h3 className="text-lg font-bold mb-4">Audience Breakdown (Purchasers)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={audienceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {audienceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }} itemStyle={{ color: '#fff' }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-6 rounded-xl bg-gradient-to-br from-primary/20 to-blue-500/20 border border-primary/30 backdrop-blur-md flex flex-col items-center justify-center text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-noise opacity-10 mix-blend-overlay"></div>
            <h3 className="text-lg font-bold mb-2">Account Health</h3>
            <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400 drop-shadow-lg mb-2">94/100</div>
            <p className="text-sm text-muted-foreground">Excellent. All pixels tracking properly. CAPI match rate 8.5/10.</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
