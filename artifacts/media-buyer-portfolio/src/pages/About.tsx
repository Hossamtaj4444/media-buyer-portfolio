import { motion } from "framer-motion";
import { User, Award, Globe, Briefcase, Calendar } from "lucide-react";
import { SiGoogle, SiMeta, SiTiktok } from "react-icons/si";

export default function About() {
  const milestones = [
    { year: "2018", title: "Started Journey", desc: "Launched first e-commerce brand and managed $10k/mo ad spend." },
    { year: "2019", title: "Agency Role", desc: "Joined top digital agency as Jr. Media Buyer. Scaled 10+ accounts." },
    { year: "2020", title: "Senior Media Buyer", desc: "Promoted to Senior level. Handled $1M+ monthly budgets across Meta & Google." },
    { year: "2022", title: "Freelance Consultant", desc: "Transitioned to independent consulting. Achieved 12x ROAS for flagship client." },
    { year: "2024", title: "Elite Media Buyer", desc: "Managing $50M+ total spend. Specialized in data-driven scaling and advanced tracking." }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <h1 className="text-4xl font-bold text-foreground">About Me</h1>
        <p className="text-xl text-muted-foreground">The story behind the numbers.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="md:col-span-1"
        >
          <div className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md sticky top-6">
            <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-primary to-blue-500 p-1 mb-6">
              <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
                <User className="w-20 h-20 text-muted-foreground" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-center mb-2">Alex Media Pro</h2>
            <p className="text-primary text-center font-medium mb-6">Senior Media Buyer</p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Briefcase className="w-4 h-4 text-primary" />
                <span>6+ Years Experience</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Globe className="w-4 h-4 text-blue-500" />
                <span>45+ Countries Targeted</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Award className="w-4 h-4 text-accent" />
                <span>30+ Industries</span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="md:col-span-2 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-2xl bg-card/50 border border-border backdrop-blur-md space-y-6"
          >
            <h3 className="text-2xl font-bold">Biography</h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I am a performance-driven Media Buyer with a relentless focus on ROI and scalable growth. Over the past 6 years, I have managed over $50M in profitable ad spend across Meta, Google, and TikTok platforms.
              </p>
              <p>
                My approach combines deep data analysis with behavioral psychology. I don't just run ads; I build comprehensive acquisition systems, optimize funnels, and implement robust tracking architectures to ensure every dollar is accounted for.
              </p>
              <p>
                Whether you are a rising e-commerce brand or an established SaaS company, I engineer campaigns that cut through the noise and deliver measurable, bottom-line results.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="p-8 rounded-2xl bg-card/50 border border-border backdrop-blur-md"
          >
            <h3 className="text-2xl font-bold mb-8">Career Timeline</h3>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-primary/50 before:to-transparent">
              {milestones.map((milestone, idx) => (
                <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary bg-background shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(124,58,237,0.5)] z-10">
                    <Calendar className="w-4 h-4 text-primary" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border bg-card/80 backdrop-blur shadow-sm transition-all hover:border-primary/50">
                    <div className="flex items-center justify-between mb-1">
                      <div className="font-bold text-primary">{milestone.year}</div>
                    </div>
                    <div className="font-bold text-foreground mb-1">{milestone.title}</div>
                    <div className="text-sm text-muted-foreground">{milestone.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
