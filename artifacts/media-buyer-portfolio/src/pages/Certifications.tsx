import { motion } from "framer-motion";
import { Award, CheckCircle, ExternalLink } from "lucide-react";
import { SiGoogle, SiMeta, SiHubspot, SiTiktok, SiSnapchat } from "react-icons/si";
import { Linkedin as LinkedinIcon } from "lucide-react";

export default function Certifications() {
  const certifications = [
    {
      title: "Meta Certified Media Buying Professional",
      org: "Meta Blueprint",
      icon: SiMeta,
      color: "text-[#1877F2]",
      date: "Valid until 2025",
      id: "MBC-10928374",
    },
    {
      title: "Google Ads Search Certification",
      org: "Google Skillshop",
      icon: SiGoogle,
      color: "text-[#4285F4]",
      date: "Valid until 2025",
      id: "GAC-92837465",
    },
    {
      title: "Google Ads Measurement Certification",
      org: "Google Skillshop",
      icon: SiGoogle,
      color: "text-[#34A853]",
      date: "Valid until 2025",
      id: "GAM-83746592",
    },
    {
      title: "HubSpot Inbound Marketing",
      org: "HubSpot Academy",
      icon: SiHubspot,
      color: "text-[#FF7A59]",
      date: "No Expiration",
      id: "HS-74659283",
    },
    {
      title: "TikTok Ads Performance Pro",
      org: "TikTok Academy",
      icon: SiTiktok,
      color: "text-white",
      date: "Valid until 2025",
      id: "TT-65928374",
    },
    {
      title: "LinkedIn Marketing Solutions Fundamentals",
      org: "LinkedIn",
      icon: LinkedinIcon,
      color: "text-[#0A66C2]",
      date: "Valid until 2025",
      id: "LI-59283746",
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <h1 className="text-4xl font-bold text-foreground">Certifications</h1>
        <p className="text-xl text-muted-foreground">Officially recognized expertise across all major platforms.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md flex flex-col group hover:border-primary/50 transition-colors"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 rounded-xl bg-secondary/80 border border-border flex items-center justify-center">
                <cert.icon className={`w-8 h-8 ${cert.color}`} />
              </div>
              <div className="bg-green-500/10 text-green-400 text-xs px-2 py-1 rounded-full flex items-center gap-1 font-bold">
                <CheckCircle className="w-3 h-3" /> Verified
              </div>
            </div>

            <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
            <p className="text-muted-foreground font-medium mb-6">{cert.org}</p>

            <div className="mt-auto space-y-2 border-t border-border/50 pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Issued:</span>
                <span className="font-medium text-foreground">{cert.date}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Credential ID:</span>
                <span className="font-mono text-muted-foreground">{cert.id}</span>
              </div>
            </div>

            <button className="w-full mt-6 py-2 rounded-lg bg-secondary/50 border border-border font-bold text-sm hover:bg-secondary transition-colors flex items-center justify-center gap-2 group-hover:text-primary">
              View Certificate <ExternalLink className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
