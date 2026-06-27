import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, X, TrendingUp, DollarSign, Activity, Users } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from "recharts";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const projects = [
    {
      id: 1,
      title: "E-commerce Fashion Brand",
      category: "E-commerce",
      budget: "$50K/mo",
      roas: "8.2x",
      ctr: "4.5%",
      cpa: "$12",
      conversions: "4,200/mo",
      platforms: ["Meta", "TikTok"],
      gradient: "from-pink-500 to-rose-500",
      details: {
        problem: "Client was stuck at 2x ROAS and unable to scale ad spend without CPAs skyrocketing.",
        strategy: "Implemented a dynamic creative testing framework, transitioned to broad targeting, and set up Conversions API to recover lost signal.",
        chartData: [
          { name: "Month 1", before: 2.1, after: 0 },
          { name: "Month 2", before: 2.5, after: 4.2 },
          { name: "Month 3", before: 2.3, after: 6.5 },
          { name: "Month 4", before: 2.0, after: 8.2 },
        ]
      }
    },
    {
      id: 2,
      title: "SaaS Lead Generation",
      category: "B2B SaaS",
      budget: "$30K/mo",
      roas: "12x",
      ctr: "6.2%",
      cpa: "$8",
      conversions: "3,750/mo",
      platforms: ["LinkedIn", "Google Search"],
      gradient: "from-blue-500 to-cyan-500",
      details: {
        problem: "High cost-per-demo and poor lead quality from existing campaigns.",
        strategy: "Restructured Google Ads to exact match only, launched LinkedIn intent-based retargeting, and optimized the landing page funnel.",
        chartData: [
          { name: "Month 1", before: 3.1, after: 0 },
          { name: "Month 2", before: 3.5, after: 5.2 },
          { name: "Month 3", before: 3.3, after: 9.5 },
          { name: "Month 4", before: 3.0, after: 12.0 },
        ]
      }
    },
    {
      id: 3,
      title: "Mobile App Install",
      category: "Mobile Gaming",
      budget: "$25K/mo",
      roas: "5.8x",
      ctr: "3.8%",
      cpa: "$1.2",
      conversions: "20,833/mo",
      platforms: ["TikTok", "Snapchat"],
      gradient: "from-purple-500 to-indigo-500",
      details: {
        problem: "App was losing traction, CPIs were too high for profitability.",
        strategy: "Leveraged UGC-style creative on TikTok and Snapchat, optimizing for in-app events rather than just installs.",
        chartData: [
          { name: "Month 1", before: 1.1, after: 0 },
          { name: "Month 2", before: 1.5, after: 3.2 },
          { name: "Month 3", before: 1.3, after: 4.5 },
          { name: "Month 4", before: 1.0, after: 5.8 },
        ]
      }
    },
    {
      id: 4,
      title: "Real Estate Leads",
      category: "Real Estate",
      budget: "$40K/mo",
      roas: "9.5x",
      ctr: "5.1%",
      cpa: "$18",
      conversions: "2,222/mo",
      platforms: ["Meta", "Google"],
      gradient: "from-emerald-500 to-teal-500",
      details: {
        problem: "Generating leads that were unreachable or unqualified.",
        strategy: "Implemented long-form lead forms to increase friction, filtering out low-intent leads, and utilized custom intent audiences.",
        chartData: [
          { name: "Month 1", before: 2.1, after: 0 },
          { name: "Month 2", before: 2.5, after: 5.2 },
          { name: "Month 3", before: 2.3, after: 7.5 },
          { name: "Month 4", before: 2.0, after: 9.5 },
        ]
      }
    },
    {
      id: 5,
      title: "Health & Wellness Brand",
      category: "E-commerce",
      budget: "$20K/mo",
      roas: "7.1x",
      ctr: "4.2%",
      cpa: "$9",
      conversions: "2,222/mo",
      platforms: ["Meta", "Google Shopping"],
      gradient: "from-orange-500 to-amber-500",
      details: {
        problem: "Declining ROAS due to ad fatigue and increased competition.",
        strategy: "Refreshed all creatives with educational angles, launched Performance Max campaigns, and optimized the post-click experience.",
        chartData: [
          { name: "Month 1", before: 1.5, after: 0 },
          { name: "Month 2", before: 1.8, after: 3.2 },
          { name: "Month 3", before: 1.6, after: 5.5 },
          { name: "Month 4", before: 1.4, after: 7.1 },
        ]
      }
    },
    {
      id: 6,
      title: "Finance Education",
      category: "Info Product",
      budget: "$35K/mo",
      roas: "11.3x",
      ctr: "5.8%",
      cpa: "$7",
      conversions: "5,000/mo",
      platforms: ["YouTube", "Meta"],
      gradient: "from-yellow-500 to-orange-500",
      details: {
        problem: "High funnel drop-off rate and low webinar attendance.",
        strategy: "Rebuilt the entire funnel, launched long-form YouTube ads for high-intent traffic, and instituted aggressive email/SMS retargeting.",
        chartData: [
          { name: "Month 1", before: 2.5, after: 0 },
          { name: "Month 2", before: 2.8, after: 6.2 },
          { name: "Month 3", before: 2.6, after: 8.5 },
          { name: "Month 4", before: 2.4, after: 11.3 },
        ]
      }
    }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <h1 className="text-4xl font-bold text-foreground">Portfolio & Case Studies</h1>
        <p className="text-xl text-muted-foreground">Proof is in the performance. Here are some recent wins.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="group relative rounded-2xl bg-card/50 border border-border backdrop-blur-md overflow-hidden flex flex-col"
          >
            <div className={`h-2 w-full bg-gradient-to-r ${project.gradient}`} />
            
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">{project.category}</div>
                  <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.platforms.map(p => (
                  <span key={p} className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground border border-border">
                    {p}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 flex-grow">
                <div>
                  <div className="text-sm text-muted-foreground flex items-center gap-1"><DollarSign className="w-3 h-3" /> Budget</div>
                  <div className="font-bold text-foreground">{project.budget}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground flex items-center gap-1"><TrendingUp className="w-3 h-3 text-green-500" /> ROAS</div>
                  <div className="font-bold text-green-400">{project.roas}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground flex items-center gap-1"><Activity className="w-3 h-3" /> CTR</div>
                  <div className="font-bold text-foreground">{project.ctr}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground flex items-center gap-1"><Users className="w-3 h-3" /> CPA</div>
                  <div className="font-bold text-foreground">{project.cpa}</div>
                </div>
              </div>

              <button 
                onClick={() => setSelectedProject(project)}
                className="w-full py-3 rounded-xl bg-secondary/50 border border-border font-bold text-sm hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all flex items-center justify-center gap-2 group-hover:shadow-[0_0_15px_rgba(124,58,237,0.3)]"
              >
                View Case Study
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-4xl bg-card border-border backdrop-blur-xl">
          {selectedProject && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-bold uppercase tracking-wider text-primary">{selectedProject.category}</span>
                  <div className="flex gap-2">
                    {selectedProject.platforms.map((p: string) => (
                      <span key={p} className="text-xs px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
                <DialogTitle className="text-3xl font-bold">{selectedProject.title}</DialogTitle>
                <DialogDescription className="text-lg">
                  Performance transformation breakdown.
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-6">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h4 className="text-lg font-bold flex items-center gap-2 text-rose-400">
                      <X className="w-5 h-5" /> The Problem
                    </h4>
                    <p className="text-muted-foreground leading-relaxed bg-secondary/30 p-4 rounded-xl border border-border">
                      {selectedProject.details.problem}
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-lg font-bold flex items-center gap-2 text-emerald-400">
                      <TrendingUp className="w-5 h-5" /> The Strategy
                    </h4>
                    <p className="text-muted-foreground leading-relaxed bg-secondary/30 p-4 rounded-xl border border-border">
                      {selectedProject.details.strategy}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-card border border-border">
                      <div className="text-sm text-muted-foreground mb-1">Final ROAS</div>
                      <div className="text-3xl font-bold text-green-400">{selectedProject.roas}</div>
                    </div>
                    <div className="p-4 rounded-xl bg-card border border-border">
                      <div className="text-sm text-muted-foreground mb-1">Conversions</div>
                      <div className="text-3xl font-bold text-primary">{selectedProject.conversions}</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-foreground text-center">ROAS Growth (Before vs After)</h4>
                  <div className="h-64 w-full bg-secondary/20 rounded-xl border border-border p-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={selectedProject.details.chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                        <XAxis dataKey="name" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}x`} />
                        <RechartsTooltip 
                          contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
                          itemStyle={{ color: '#fff' }}
                        />
                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                        <Bar dataKey="before" name="Before Strategy" fill="#475569" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="after" name="After Strategy" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
