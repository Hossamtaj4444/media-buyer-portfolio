import { motion } from "framer-motion";
import { BadgeCheck, Award, Calendar, Clock, CheckCircle, AlertCircle, RotateCcw, TrendingUp } from "lucide-react";
import { SiMeta, SiGoogle, SiTiktok, SiHubspot, SiSnapchat } from "react-icons/si";
import { Linkedin } from "lucide-react";

type Status = "Completed" | "In Progress" | "Planned";

type Cert = {
  id: number; name: string; org: string; icon: React.ElementType; gradient: string;
  status: Status; progress: number; issued?: string; expires?: string;
  badge?: string; renewIn?: number;
};

const certs: Cert[] = [
  { id: 1, name: "Meta Blueprint Certification", org: "Meta", icon: SiMeta, gradient: "from-[#1877F2] to-[#0d5fcc]", status: "Completed", progress: 100, issued: "Mar 2024", expires: "Mar 2025", renewIn: 9 },
  { id: 2, name: "Google Ads Search Certification", org: "Google", icon: SiGoogle, gradient: "from-[#4285F4] to-[#1557b0]", status: "Completed", progress: 100, issued: "Jan 2024", expires: "Jan 2025", renewIn: 7 },
  { id: 3, name: "Google Analytics 4 Certification", org: "Google", icon: SiGoogle, gradient: "from-[#34a853] to-[#1a7a35]", status: "Completed", progress: 100, issued: "Feb 2024", expires: "Feb 2025", renewIn: 8 },
  { id: 4, name: "TikTok Ads Certification", org: "TikTok", icon: SiTiktok, gradient: "from-[#69C9D0] to-[#010101]", status: "In Progress", progress: 68, badge: "In Progress" },
  { id: 5, name: "HubSpot Marketing Certification", org: "HubSpot", icon: SiHubspot, gradient: "from-[#ff7a59] to-[#cc5236]", status: "Completed", progress: 100, issued: "Nov 2023", expires: "Nov 2024", renewIn: 5 },
  { id: 6, name: "LinkedIn Marketing Solutions", org: "LinkedIn", icon: Linkedin, gradient: "from-[#0A66C2] to-[#084e96]", status: "In Progress", progress: 45 },
  { id: 7, name: "Snapchat Advertising Certification", org: "Snapchat", icon: SiSnapchat, gradient: "from-[#FFFC00] to-[#e6e300]", status: "Planned", progress: 0 },
  { id: 8, name: "Google Performance Max Certification", org: "Google", icon: SiGoogle, gradient: "from-[#fbbc04] to-[#c89400]", status: "Planned", progress: 0 },
];

const statusStyle: Record<Status, { bg: string; text: string; border: string; icon: React.ElementType }> = {
  "Completed": { bg: "bg-green-500/10", text: "text-green-400", border: "border-green-400/30", icon: CheckCircle },
  "In Progress": { bg: "bg-yellow-500/10", text: "text-yellow-400", border: "border-yellow-400/30", icon: Clock },
  "Planned": { bg: "bg-muted/20", text: "text-muted-foreground", border: "border-border", icon: Calendar },
};

const timelineEvents = [
  { year: "2023", month: "Nov", event: "Earned HubSpot Marketing Certification", type: "Completed" },
  { year: "2024", month: "Jan", event: "Passed Google Ads Search Certification", type: "Completed" },
  { year: "2024", month: "Feb", event: "GA4 Certification Achieved", type: "Completed" },
  { year: "2024", month: "Mar", event: "Meta Blueprint Certification Earned", type: "Completed" },
  { year: "2024", month: "Jun", event: "LinkedIn Marketing — In Progress", type: "In Progress" },
  { year: "2024", month: "Q3", event: "TikTok Ads Certification — Target", type: "Planned" },
  { year: "2024", month: "Q4", event: "Snapchat Advertising Certification", type: "Planned" },
];

export default function CertificationTracker() {
  const completed = certs.filter(c => c.status === "Completed").length;
  const inProgress = certs.filter(c => c.status === "In Progress").length;
  const planned = certs.filter(c => c.status === "Planned").length;
  const overallProgress = Math.round((completed / certs.length) * 100);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20">
            <BadgeCheck className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground">Certification Tracker</h1>
            <p className="text-muted-foreground">Professional credentials & achievement timeline</p>
          </div>
        </div>

        {/* Overview cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Certs", val: certs.length, color: "text-primary", bg: "bg-primary/10 border-primary/20" },
            { label: "Completed", val: completed, color: "text-green-400", bg: "bg-green-500/10 border-green-400/20" },
            { label: "In Progress", val: inProgress, color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-400/20" },
            { label: "Planned", val: planned, color: "text-muted-foreground", bg: "bg-card/50 border-border" },
          ].map(s => (
            <div key={s.label} className={`p-4 rounded-xl border ${s.bg} text-center`}>
              <div className={`text-2xl font-extrabold ${s.color}`}>{s.val}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Overall progress */}
        <div className="p-5 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
          <div className="flex justify-between items-center mb-3">
            <span className="font-bold text-foreground flex items-center gap-2"><TrendingUp className="w-4 h-4 text-primary" /> Overall Completion</span>
            <span className="text-primary font-bold">{overallProgress}%</span>
          </div>
          <div className="h-3 rounded-full bg-border overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: `${overallProgress}%` }} transition={{ duration: 1.5 }}
              className="h-full rounded-full bg-gradient-to-r from-primary to-blue-500 shadow-[0_0_8px_rgba(124,58,237,0.5)]" />
          </div>
          <p className="text-xs text-muted-foreground mt-2">{completed} of {certs.length} certifications earned</p>
        </div>
      </motion.div>

      {/* Cert Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {certs.map((cert, i) => {
          const Icon = cert.icon;
          const style = statusStyle[cert.status];
          const StatusIcon = style.icon;
          return (
            <motion.div key={cert.id}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              whileHover={{ y: -3 }}
              className="group flex gap-4 p-5 rounded-2xl bg-card/50 border border-border backdrop-blur-md hover:shadow-[0_0_20px_rgba(124,58,237,0.15)] transition-all duration-300 relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 bottom-0 w-[3px] bg-gradient-to-b ${cert.gradient}`} />

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.gradient} flex items-center justify-center shadow-md shrink-0`}>
                <Icon className="w-6 h-6 text-white" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-bold text-foreground text-sm leading-snug">{cert.name}</h3>
                  <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border shrink-0 ${style.bg} ${style.text} ${style.border}`}>
                    <StatusIcon className="w-3 h-3" />{cert.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-3">{cert.org}</p>

                {/* Progress */}
                <div className="space-y-1.5 mb-3">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Progress</span><span className={cert.status === "Completed" ? "text-green-400" : "text-primary"}>{cert.progress}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-border overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${cert.progress}%` }} transition={{ duration: 1, delay: 0.3 + i * 0.07 }}
                      className={`h-full rounded-full ${cert.status === "Completed" ? "bg-gradient-to-r from-green-500 to-emerald-400" : cert.status === "In Progress" ? "bg-gradient-to-r from-yellow-500 to-amber-400" : "bg-border"}`} />
                  </div>
                </div>

                {/* Dates */}
                <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                  {cert.issued && <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Issued: {cert.issued}</span>}
                  {cert.expires && <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Expires: {cert.expires}</span>}
                  {cert.renewIn && cert.renewIn <= 6 && (
                    <span className="flex items-center gap-1 text-orange-400 bg-orange-400/10 border border-orange-400/20 px-2 py-0.5 rounded-full">
                      <AlertCircle className="w-3 h-3" /> Renew in {cert.renewIn}mo
                    </span>
                  )}
                  {cert.status === "Completed" && (
                    <button className="flex items-center gap-1 text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full hover:bg-primary/20 transition-colors">
                      <RotateCcw className="w-3 h-3" /> Renew
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Achievement Timeline */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
        <h3 className="font-bold text-foreground mb-6 flex items-center gap-2"><Award className="w-4 h-4 text-yellow-400" /> Achievement Timeline</h3>
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/30 to-transparent" />
          <div className="space-y-5">
            {timelineEvents.map((event, i) => {
              const s = statusStyle[event.type as Status];
              const StatusIcon = s.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.08 }}
                  className="flex items-start gap-4 pl-2">
                  <div className={`relative z-10 w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${s.bg} ${s.border}`}>
                    <StatusIcon className={`w-3 h-3 ${s.text}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{event.event}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{event.month} {event.year}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
