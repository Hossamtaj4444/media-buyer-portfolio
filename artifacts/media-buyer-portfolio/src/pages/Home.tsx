import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Download, BarChart2, Target, Users, Zap, Github, Linkedin, Instagram, Twitter } from "lucide-react";
import { SiMeta } from "react-icons/si";
import siteConfig from "@/config/site-config";

const Typewriter = ({ words }: { words: string[] }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 2000);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, Math.max(reverse ? 50 : 100, Math.random() * 50 + 50));

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  return (
    <span className="text-primary font-bold">
      {words[index].substring(0, subIndex)}
      <span className="animate-pulse">|</span>
    </span>
  );
};

const Counter = ({ value, suffix = "", prefix = "" }: { value: number; suffix?: string; prefix?: string }) => {
  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      {prefix}{value}{suffix}
    </motion.span>
  );
};

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center">
      {/* Background Dots */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex justify-center items-center opacity-20">
        <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at center, var(--primary) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="z-10 w-full max-w-5xl space-y-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-4">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            Available for new projects
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-foreground tracking-tight">
            Scaling Brands to <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">8 Figures</span>
          </h1>
          
          <div className="text-2xl md:text-3xl text-muted-foreground h-12">
            I am a <Typewriter words={["Meta Ads Expert", "Google Ads Specialist", "ROAS Obsessed", "Data-Driven Marketer"]} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/portfolio" className="group flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold text-lg hover:bg-primary/90 transition-all hover:shadow-[0_0_20px_rgba(124,58,237,0.5)] w-full sm:w-auto">
            View Portfolio
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href={siteConfig.personal.resumeFile} target="_blank" rel="noreferrer" className="group flex items-center justify-center gap-2 bg-secondary text-secondary-foreground border border-border px-8 py-4 rounded-full font-bold text-lg hover:bg-secondary/80 transition-all w-full sm:w-auto">
            Download CV
            <Download className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12"
        >
          <div className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
            <BarChart2 className="w-8 h-8 text-primary mx-auto mb-4" />
            <div className="text-4xl font-bold text-foreground mb-2 shadow-primary/20 drop-shadow-lg"><Counter value={150} suffix="+" /></div>
            <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Campaigns</div>
          </div>
          <div className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
            <Zap className="w-8 h-8 text-blue-500 mx-auto mb-4" />
            <div className="text-4xl font-bold text-foreground mb-2 shadow-blue-500/20 drop-shadow-lg"><Counter value={50} prefix="$" suffix="M+" /></div>
            <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Ad Spend</div>
          </div>
          <div className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
            <Target className="w-8 h-8 text-accent mx-auto mb-4" />
            <div className="text-4xl font-bold text-foreground mb-2 shadow-accent/20 drop-shadow-lg"><Counter value={8.5} suffix="x" /></div>
            <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Avg ROAS</div>
          </div>
          <div className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
            <Users className="w-8 h-8 text-green-400 mx-auto mb-4" />
            <div className="text-4xl font-bold text-foreground mb-2 shadow-green-400/20 drop-shadow-lg"><Counter value={50} suffix="+" /></div>
            <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Clients</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex justify-center gap-6 pt-12"
        >
          <a href="#" className="p-3 rounded-full bg-card border border-border hover:bg-primary/20 hover:text-primary transition-colors hover:border-primary/50 text-muted-foreground">
            <Linkedin className="w-6 h-6" />
          </a>
          <a href="#" className="p-3 rounded-full bg-card border border-border hover:bg-blue-500/20 hover:text-blue-500 transition-colors hover:border-blue-500/50 text-muted-foreground">
            <SiMeta className="w-6 h-6" />
          </a>
          <a href="#" className="p-3 rounded-full bg-card border border-border hover:bg-pink-500/20 hover:text-pink-500 transition-colors hover:border-pink-500/50 text-muted-foreground">
            <Instagram className="w-6 h-6" />
          </a>
          <a href="#" className="p-3 rounded-full bg-card border border-border hover:bg-foreground/20 hover:text-foreground transition-colors hover:border-foreground/50 text-muted-foreground">
            <Github className="w-6 h-6" />
          </a>
        </motion.div>
      </div>
    </div>
  );
}
