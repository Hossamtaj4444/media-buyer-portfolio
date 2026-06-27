import { motion } from "framer-motion";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, Legend
} from "recharts";
import { DollarSign, TrendingUp, Users, Target, Activity } from "lucide-react";

export default function Analytics() {
  const revenueData = [
    { name: "Jan", spend: 120000, revenue: 850000 },
    { name: "Feb", spend: 140000, revenue: 1050000 },
    { name: "Mar", spend: 135000, revenue: 1100000 },
    { name: "Apr", spend: 150000, revenue: 1250000 },
    { name: "May", spend: 180000, revenue: 1500000 },
    { name: "Jun", spend: 200000, revenue: 1700000 },
    { name: "Jul", spend: 220000, revenue: 1650000 },
    { name: "Aug", spend: 250000, revenue: 1900000 },
    { name: "Sep", spend: 240000, revenue: 1850000 },
    { name: "Oct", spend: 260000, revenue: 2100000 },
    { name: "Nov", spend: 280000, revenue: 2400000 },
    { name: "Dec", spend: 300000, revenue: 2800000 },
  ];

  const roasData = [
    { name: "Jan", roas: 7.08 },
    { name: "Feb", roas: 7.50 },
    { name: "Mar", roas: 8.14 },
    { name: "Apr", roas: 8.33 },
    { name: "May", roas: 8.33 },
    { name: "Jun", roas: 8.50 },
    { name: "Jul", roas: 7.50 },
    { name: "Aug", roas: 7.60 },
    { name: "Sep", roas: 7.70 },
    { name: "Oct", roas: 8.07 },
    { name: "Nov", roas: 8.57 },
    { name: "Dec", roas: 9.33 },
  ];

  const platformData = [
    { name: "Meta", spend: 1200000, revenue: 10500000 },
    { name: "Google", spend: 800000, revenue: 6400000 },
    { name: "TikTok", spend: 300000, revenue: 1500000 },
    { name: "LinkedIn", spend: 100000, revenue: 200000 },
  ];

  const pieData = [
    { name: 'Meta', value: 50 },
    { name: 'Google', value: 33 },
    { name: 'TikTok', value: 13 },
    { name: 'LinkedIn', value: 4 },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#000000', '#0a66c2'];

  const stats = [
    { title: "Total Spend", value: "$2.4M", icon: DollarSign, color: "text-rose-500", bg: "bg-rose-500/10" },
    { title: "Total Revenue", value: "$18.6M", icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { title: "Avg ROAS", value: "7.75x", icon: Activity, color: "text-primary", bg: "bg-primary/10" },
    { title: "Total Conversions", value: "38,229", icon: Target, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "Total Leads", value: "12,450", icon: Users, color: "text-amber-500", bg: "bg-amber-500/10" },
  ];

  const customTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border p-3 rounded-lg shadow-xl backdrop-blur-md">
          <p className="font-bold text-foreground mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.name.toLowerCase().includes('spend') || entry.name.toLowerCase().includes('revenue') 
                ? `$${entry.value.toLocaleString()}` 
                : entry.name.toLowerCase().includes('roas') 
                  ? `${entry.value}x` 
                  : entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-4xl font-bold text-foreground">Global Analytics</h1>
        <p className="text-muted-foreground">High-level performance metrics across all managed accounts.</p>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-4 rounded-xl bg-card border border-border backdrop-blur-md flex items-center gap-4"
          >
            <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">{stat.title}</div>
              <div className={`text-2xl font-black ${stat.color === 'text-primary' ? 'text-primary drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]' : 'text-foreground'}`}>
                {stat.value}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Area Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 p-6 rounded-2xl bg-card border border-border backdrop-blur-md"
        >
          <h3 className="text-lg font-bold mb-6">Revenue vs Spend (12 Months)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip content={customTooltip} />
                <Legend />
                <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                <Area type="monotone" dataKey="spend" name="Spend" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorSpend)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* ROAS Line Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="p-6 rounded-2xl bg-card border border-border backdrop-blur-md"
        >
          <h3 className="text-lg font-bold mb-6">ROAS Trend</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={roasData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}x`} />
                <Tooltip content={customTooltip} />
                <Line type="monotone" dataKey="roas" name="ROAS" stroke="#7c3aed" strokeWidth={4} dot={{ r: 4, fill: '#7c3aed', strokeWidth: 2 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Platform Bar Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 p-6 rounded-2xl bg-card border border-border backdrop-blur-md"
        >
          <h3 className="text-lg font-bold mb-6">Performance by Platform</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={platformData} margin={{ top: 10, right: 10, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip content={customTooltip} />
                <Legend />
                <Bar dataKey="revenue" name="Revenue" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="spend" name="Spend" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Budget Allocation Pie */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="p-6 rounded-2xl bg-card border border-border backdrop-blur-md flex flex-col"
        >
          <h3 className="text-lg font-bold mb-2">Budget Allocation</h3>
          <div className="h-64 flex-grow">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={customTooltip} />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
