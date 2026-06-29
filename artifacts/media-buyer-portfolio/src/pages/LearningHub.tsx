import { motion } from "framer-motion";
import { Trophy, Target, Award, TrendingUp, Brain, Layers, Calendar, CheckCircle, Star, Zap, BookOpen, Play } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar } from "recharts";

const weeklyProgress = [
  { day: "Mon", hours: 2.5, xp: 120 }, { day: "Tue", hours: 1.8, xp: 90 },
  { day: "Wed", hours: 3.2, xp: 160 }, { day: "Thu", hours: 0.5, xp: 25 },
  { day: "Fri", hours: 2.0, xp: 100 }, { day: "Sat", hours: 4.5, xp: 225 }, { day: "Sun", hours: 1.2, xp: 60 },
];

const monthlyProgress = [
  { month: "Jan", courses: 2, books: 1 }, { month: "Feb", courses: 3, books: 2 },
  { month: "Mar", courses: 1, books: 3 }, { month: "Apr", courses: 4, books: 2 },
  { month: "May", courses: 2, books: 4 }, { month: "Jun", courses: 3, books: 1 },
];

const skillTree = [
  { skill: "Meta Ads", level: 92, color: "#7c3aed" }, { skill: "Google Ads", level: 85, color: "#3b82f6" },
  { skill: "Analytics", level: 78, color: "#06b6d4" }, { skill: "TikTok Ads", level: 70, color: "#ec4899" },
  { skill: "Copywriting", level: 88, color: "#f59e0b" }, { skill: "Tracking", level: 82, color: "#10b981" },
];

const certifications = [
  { name: "Meta Blueprint", progress: 100, color: "#1877F2" },
  { name: "Google Ads", progress: 85, color: "#34a853" },
  { name: "GA4", progress: 60, color: "#fbbc04" },
  { name: "HubSpot", progress: 40, color: "#ff7a59" },
];

const roadmapSteps = [
  { phase: "Foundation", items: ["Digital Marketing Basics", "Ad Platforms Overview", "Tracking Setup"], done: true },
  { phase: "Intermediate", items: ["Campaign Optimization", "Audience Research", "Creative Testing"], done: true },
  { phase: "Advanced", items: ["Scaling Strategies", "Server-Side Tracking", "Advanced Attribution"], done: false },
  { phase: "Expert", items: ["Agency Building", "AI Integration", "Multi-Channel Mastery"], done: false },
];

const badges = [
  { name: "Meta Master", icon: "🏆", earned: true }, { name: "ROAS Champion", icon: "⚡", earned: true },
  { name: "Creative Genius", icon: "🎨", earned: true }, { name: "Data Wizard", icon: "📊", earned: true },
  { name: "Scale King", icon: "🚀", earned: false }, { name: "AI Pioneer", icon: "🤖", earned: false },
  { name: "100K Club", icon: "💎", earned: false }, { name: "Book Worm", icon: "📚", earned: false },
];

const XP_TOTAL = 4780;
const XP_LEVEL = 12;
const XP_NEXT = 5000;

export default function LearningHub() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20">
            <Brain className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground">Learning Hub</h1>
            <p className="text-muted-foreground">Your complete learning dashboard & career roadmap</p>
          </div>
        </div>
      </motion.div>

      {/* XP + Level Banner */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="p-6 rounded-2xl bg-gradient-to-br from-primary/20 to-blue-500/10 border border-primary/30 backdrop-blur-md">
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex items-center gap-4">
            <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 4, repeat: Infinity }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center shadow-[0_0_20px_rgba(124,58,237,0.4)]">
              <span className="text-2xl font-extrabold text-white">{XP_LEVEL}</span>
            </motion.div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Current Level</p>
              <h3 className="text-xl font-bold text-foreground">Elite Marketer</h3>
              <div className="flex items-center gap-1 mt-0.5">
                {Array(5).fill(0).map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />)}
              </div>
            </div>
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">XP Progress</span>
              <span className="text-primary font-bold">{XP_TOTAL.toLocaleString()} / {XP_NEXT.toLocaleString()} XP</span>
            </div>
            <div className="h-3 rounded-full bg-border overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: `${(XP_TOTAL / XP_NEXT) * 100}%` }} transition={{ duration: 1.5, delay: 0.3 }}
                className="h-full rounded-full bg-gradient-to-r from-primary to-blue-500 shadow-[0_0_8px_rgba(124,58,237,0.5)]" />
            </div>
            <p className="text-xs text-muted-foreground">{XP_NEXT - XP_TOTAL} XP to Level {XP_LEVEL + 1}</p>
          </div>
          <div className="grid grid-cols-3 gap-4 md:flex md:flex-col">
            {[{ label: "Courses", val: "8", icon: Play }, { label: "Books", val: "12", icon: BookOpen }, { label: "Hours", val: "142", icon: Calendar }].map(s => (
              <div key={s.label} className="text-center">
                <s.icon className="w-4 h-4 text-primary mx-auto mb-0.5" />
                <div className="font-bold text-foreground">{s.val}</div>
                <div className="text-[10px] text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Weekly Hours */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
          <h3 className="font-bold text-foreground mb-4 flex items-center gap-2"><TrendingUp className="w-4 h-4 text-primary" /> Weekly Learning Hours</h3>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={weeklyProgress}>
              <defs>
                <linearGradient id="hGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fill: '#888', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="hours" stroke="#7c3aed" fill="url(#hGrad)" strokeWidth={2} dot={{ fill: '#7c3aed', r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Monthly Progress */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}
          className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
          <h3 className="font-bold text-foreground mb-4 flex items-center gap-2"><Calendar className="w-4 h-4 text-blue-400" /> Monthly Progress</h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={monthlyProgress} barGap={4}>
              <XAxis dataKey="month" tick={{ fill: '#888', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="courses" name="Courses" fill="#7c3aed" radius={4} />
              <Bar dataKey="books" name="Books" fill="#3b82f6" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Skill Tree + Certs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skill Tree */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md space-y-4">
          <h3 className="font-bold text-foreground flex items-center gap-2"><Layers className="w-4 h-4 text-primary" /> Skill Tree</h3>
          <div className="space-y-3">
            {skillTree.map((s, i) => (
              <div key={s.skill} className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground font-medium">{s.skill}</span>
                  <span className="font-bold" style={{ color: s.color }}>{s.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-border overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${s.level}%` }} transition={{ duration: 1, delay: 0.4 + i * 0.1 }}
                    className="h-full rounded-full" style={{ background: `linear-gradient(to right, ${s.color}, ${s.color}aa)` }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Certification Progress */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md space-y-4">
          <h3 className="font-bold text-foreground flex items-center gap-2"><Award className="w-4 h-4 text-yellow-400" /> Certification Progress</h3>
          <div className="space-y-4">
            {certifications.map((c, i) => (
              <div key={c.name} className="space-y-1.5">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2">
                    {c.progress === 100 && <CheckCircle className="w-4 h-4 text-green-400" />}
                    <span className="text-muted-foreground font-medium">{c.name}</span>
                  </div>
                  <span className="font-bold" style={{ color: c.color }}>{c.progress}%</span>
                </div>
                <div className="h-2 rounded-full bg-border overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${c.progress}%` }} transition={{ duration: 1, delay: 0.4 + i * 0.1 }}
                    className="h-full rounded-full" style={{ backgroundColor: c.color }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Career Roadmap */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
        <h3 className="font-bold text-foreground mb-6 flex items-center gap-2"><Target className="w-4 h-4 text-primary" /> Career Roadmap</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {roadmapSteps.map((step, i) => (
            <motion.div key={step.phase} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 + i * 0.1 }}
              className={`p-4 rounded-xl border ${step.done ? "bg-primary/10 border-primary/30" : "bg-card/30 border-border"}`}>
              <div className={`flex items-center gap-2 mb-3 ${step.done ? "text-primary" : "text-muted-foreground"}`}>
                {step.done ? <CheckCircle className="w-5 h-5 text-green-400" /> : <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/50" />}
                <span className="font-bold text-sm">{step.phase}</span>
              </div>
              <ul className="space-y-1.5">
                {step.items.map(item => (
                  <li key={item} className={`text-xs flex items-center gap-1.5 ${step.done ? "text-muted-foreground line-through" : "text-muted-foreground"}`}>
                    <span className="w-1 h-1 rounded-full bg-current shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Achievement Badges */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
        <h3 className="font-bold text-foreground mb-4 flex items-center gap-2"><Trophy className="w-4 h-4 text-yellow-400" /> Achievement Badges</h3>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
          {badges.map((badge, i) => (
            <motion.div key={badge.name} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 + i * 0.07, type: "spring" }}
              whileHover={{ scale: 1.15, y: -4 }}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all cursor-pointer ${badge.earned ? "bg-primary/10 border-primary/30 shadow-[0_0_10px_rgba(124,58,237,0.2)]" : "bg-card/20 border-border opacity-40 grayscale"}`}>
              <span className="text-2xl">{badge.icon}</span>
              <span className="text-[9px] text-center font-medium text-muted-foreground leading-tight">{badge.name}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Recommended Resources */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
        className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
        <h3 className="font-bold text-foreground mb-4 flex items-center gap-2"><Zap className="w-4 h-4 text-primary" /> Recommended Next Steps</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { type: "Course", label: "AI-Powered Marketing", icon: Play, color: "text-purple-400", bg: "bg-purple-400/10 border-purple-400/30" },
            { type: "Book", label: "$100M Leads – Alex Hormozi", icon: BookOpen, color: "text-blue-400", bg: "bg-blue-400/10 border-blue-400/30" },
            { type: "Video", label: "Scaling to $1M/Month", icon: Zap, color: "text-yellow-400", bg: "bg-yellow-400/10 border-yellow-400/30" },
          ].map(r => (
            <div key={r.label} className={`flex items-center gap-3 p-4 rounded-xl border ${r.bg} cursor-pointer hover:opacity-90 transition-opacity`}>
              <r.icon className={`w-5 h-5 ${r.color} shrink-0`} />
              <div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{r.type}</p>
                <p className="text-sm font-medium text-foreground">{r.label}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
