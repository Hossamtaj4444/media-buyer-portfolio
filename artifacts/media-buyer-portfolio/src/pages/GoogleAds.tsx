import { motion } from "framer-motion";
import { SiGoogle } from "react-icons/si";
import { Search, MousePointerClick, Tag, PlayCircle, ShoppingBag } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";

export default function GoogleAds() {
  const clickData = [
    { name: "Mon", clicks: 4200, cpc: 1.2 },
    { name: "Tue", clicks: 4500, cpc: 1.15 },
    { name: "Wed", clicks: 4800, cpc: 1.1 },
    { name: "Thu", clicks: 5100, cpc: 1.25 },
    { name: "Fri", clicks: 5500, cpc: 1.3 },
    { name: "Sat", clicks: 6200, cpc: 1.4 },
    { name: "Sun", clicks: 5800, cpc: 1.35 },
  ];

  const keywords = [
    { keyword: "best crm software", matchType: "Exact", qs: 9, clicks: "1,250", cpc: "$12.50", conv: 45, costPerConv: "$347.22" },
    { keyword: "crm for small business", matchType: "Phrase", qs: 8, clicks: "850", cpc: "$8.20", conv: 28, costPerConv: "$248.92" },
    { keyword: "sales tracking tool", matchType: "Exact", qs: 7, clicks: "620", cpc: "$15.40", conv: 15, costPerConv: "$636.53" },
    { keyword: "free crm", matchType: "Exact", qs: 4, clicks: "3,500", cpc: "$2.10", conv: 5, costPerConv: "$1,470.00" },
    { keyword: "customer database", matchType: "Phrase", qs: 8, clicks: "940", cpc: "$9.80", conv: 32, costPerConv: "$287.87" },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4"
      >
        <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center border border-border">
          <SiGoogle className="w-8 h-8 text-[#4285F4]" />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-foreground">Google Ads Dashboard</h1>
          <p className="text-muted-foreground">Search, PMax, and YouTube performance metrics.</p>
        </div>
      </motion.div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button className="px-6 py-2 rounded-full bg-primary text-primary-foreground font-bold text-sm whitespace-nowrap flex items-center gap-2">
          <Search className="w-4 h-4" /> Search
        </button>
        <button className="px-6 py-2 rounded-full bg-secondary text-secondary-foreground border border-border font-bold text-sm whitespace-nowrap hover:bg-secondary/80 flex items-center gap-2">
          <Tag className="w-4 h-4" /> Performance Max
        </button>
        <button className="px-6 py-2 rounded-full bg-secondary text-secondary-foreground border border-border font-bold text-sm whitespace-nowrap hover:bg-secondary/80 flex items-center gap-2">
          <ShoppingBag className="w-4 h-4" /> Shopping
        </button>
        <button className="px-6 py-2 rounded-full bg-secondary text-secondary-foreground border border-border font-bold text-sm whitespace-nowrap hover:bg-secondary/80 flex items-center gap-2">
          <PlayCircle className="w-4 h-4" /> YouTube
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {[
          { label: "Impressions", value: "185.2K" },
          { label: "Clicks", value: "14.2K" },
          { label: "CTR", value: "7.6%" },
          { label: "Avg CPC", value: "$4.82" },
          { label: "Conversions", value: "485" },
          { label: "Cost", value: "$68,450" }
        ].map((kpi, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="p-4 rounded-xl bg-card border border-border backdrop-blur-md text-center"
          >
            <div className="text-xs text-muted-foreground uppercase font-bold mb-1">{kpi.label}</div>
            <div className="text-xl font-bold text-foreground">{kpi.value}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-6 rounded-xl bg-card border border-border backdrop-blur-md"
        >
          <h3 className="text-lg font-bold mb-6">Click Trend (Last 7 Days)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={clickData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4285F4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4285F4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }} itemStyle={{ color: '#fff' }} />
                <Area type="monotone" dataKey="clicks" stroke="#4285F4" strokeWidth={3} fillOpacity={1} fill="url(#colorClicks)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-6 rounded-xl bg-card border border-border backdrop-blur-md overflow-x-auto"
        >
          <h3 className="text-lg font-bold mb-6">Top Search Keywords</h3>
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-secondary/50 rounded-lg">
              <tr>
                <th className="px-4 py-3 rounded-l-lg">Keyword</th>
                <th className="px-4 py-3">Match</th>
                <th className="px-4 py-3">QS</th>
                <th className="px-4 py-3">Cost/Conv</th>
                <th className="px-4 py-3 rounded-r-lg">Conv</th>
              </tr>
            </thead>
            <tbody>
              {keywords.map((kw, idx) => (
                <tr key={idx} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3 font-medium text-blue-400">"{kw.keyword}"</td>
                  <td className="px-4 py-3 text-muted-foreground">{kw.matchType}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${kw.qs >= 8 ? 'bg-green-500/20 text-green-400' : kw.qs >= 5 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>
                      {kw.qs}/10
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium">{kw.costPerConv}</td>
                  <td className="px-4 py-3 font-bold">{kw.conv}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </div>
  );
}
