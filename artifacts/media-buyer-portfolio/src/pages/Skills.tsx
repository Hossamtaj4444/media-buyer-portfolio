import { motion } from "framer-motion";
import { useState } from "react";
import { SiGoogle, SiMeta, SiTiktok, SiSnapchat, SiPinterest, SiLinkedin, SiCanva, SiAdobephotoshop, SiGooglesheets } from "react-icons/si";
import { Database, Target, Lightbulb, Code2 } from "lucide-react";

export default function Skills() {
  const categories = [
    {
      id: "platforms",
      title: "Advertising Platforms",
      icon: Target,
      color: "text-blue-500",
      skills: [
        { name: "Meta Ads", value: 98, icon: SiMeta },
        { name: "Google Ads", value: 92, icon: SiGoogle },
        { name: "TikTok Ads", value: 88, icon: SiTiktok },
        { name: "Snapchat Ads", value: 82, icon: SiSnapchat },
        { name: "LinkedIn Ads", value: 79, icon: SiLinkedin },
        { name: "Pinterest Ads", value: 75, icon: SiPinterest },
      ]
    },
    {
      id: "tracking",
      title: "Tracking & Analytics",
      icon: Database,
      color: "text-green-500",
      skills: [
        { name: "Meta Pixel", value: 95 },
        { name: "GA4", value: 90 },
        { name: "Google Tag Manager", value: 88 },
        { name: "Data Analysis", value: 87 },
        { name: "Conversions API", value: 85 },
        { name: "Looker Studio", value: 82 },
        { name: "Server Side Tracking", value: 80 },
      ]
    },
    {
      id: "strategy",
      title: "Creative & Strategy",
      icon: Lightbulb,
      color: "text-accent",
      skills: [
        { name: "Remarketing", value: 94 },
        { name: "Audience Research", value: 93 },
        { name: "A/B Testing", value: 92 },
        { name: "Scaling", value: 91 },
        { name: "Creative Strategy", value: 90 },
        { name: "Marketing Psychology", value: 88 },
        { name: "Copywriting", value: 85 },
      ]
    },
    {
      id: "tools",
      title: "Tools & Software",
      icon: Code2,
      color: "text-orange-500",
      skills: [
        { name: "Funnel Building", value: 88 },
        { name: "Landing Pages", value: 85 },
        { name: "Google Sheets", value: 85, icon: SiGooglesheets },
        { name: "Excel", value: 80 },
        { name: "Canva", value: 78, icon: SiCanva },
        { name: "Photoshop", value: 72, icon: SiAdobephotoshop },
      ]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <h1 className="text-4xl font-bold text-foreground">Skills Dashboard</h1>
        <p className="text-xl text-muted-foreground">My technical arsenal and proficiency levels.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((category, catIdx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: catIdx * 0.1 }}
            className="p-8 rounded-2xl bg-card/50 border border-border backdrop-blur-md space-y-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className={`p-3 rounded-xl bg-card border border-border ${category.color} shadow-sm`}>
                <category.icon className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold">{category.title}</h2>
            </div>

            <div className="space-y-5">
              {category.skills.map((skill, idx) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 font-medium">
                      {skill.icon && <skill.icon className="w-4 h-4" />}
                      {skill.name}
                    </div>
                    <span className="text-muted-foreground">{skill.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.value}%` }}
                      transition={{ duration: 1, delay: 0.2 + (idx * 0.1), ease: "easeOut" }}
                      className={`h-full rounded-full bg-gradient-to-r from-primary to-accent`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
