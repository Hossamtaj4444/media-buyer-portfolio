import { motion } from "framer-motion";
import {
  SiFacebook, SiInstagram, SiTiktok, SiYoutube,
  SiGithub, SiWhatsapp, SiTelegram, SiDiscord, SiThreads, SiX
} from "react-icons/si";
import { Linkedin, Mail, Globe } from "lucide-react";
import ProfileImage from "@/components/ProfileImage";

const platforms = [
  {
    name: "Facebook",
    handle: "@HossamMediaPro",
    icon: SiFacebook,
    href: "#",
    gradient: "from-[#1877F2] to-[#0d5fcc]",
    glow: "rgba(24,119,242,0.45)",
    color: "#1877F2",
  },
  {
    name: "Instagram",
    handle: "@hossam.media",
    icon: SiInstagram,
    href: "#",
    gradient: "from-[#E1306C] via-[#C13584] to-[#833AB4]",
    glow: "rgba(225,48,108,0.45)",
    color: "#E1306C",
  },
  {
    name: "LinkedIn",
    handle: "Hossam Mohamed",
    icon: Linkedin,
    href: "#",
    gradient: "from-[#0A66C2] to-[#084e96]",
    glow: "rgba(10,102,194,0.45)",
    color: "#0A66C2",
  },
  {
    name: "TikTok",
    handle: "@hossam_media",
    icon: SiTiktok,
    href: "#",
    gradient: "from-[#010101] to-[#69C9D0]",
    glow: "rgba(105,201,208,0.35)",
    color: "#69C9D0",
  },
  {
    name: "YouTube",
    handle: "Hossam Media",
    icon: SiYoutube,
    href: "#",
    gradient: "from-[#FF0000] to-[#cc0000]",
    glow: "rgba(255,0,0,0.4)",
    color: "#FF0000",
  },
  {
    name: "GitHub",
    handle: "@hossam-media",
    icon: SiGithub,
    href: "#",
    gradient: "from-[#24292e] to-[#444d56]",
    glow: "rgba(110,118,129,0.35)",
    color: "#c9d1d9",
  },
  {
    name: "X",
    handle: "@HossamMediaPro",
    icon: SiX,
    href: "#",
    gradient: "from-[#14171A] to-[#272c30]",
    glow: "rgba(255,255,255,0.15)",
    color: "#ffffff",
  },
  {
    name: "WhatsApp",
    handle: "+1 (555) 123-4567",
    icon: SiWhatsapp,
    href: "#",
    gradient: "from-[#25D366] to-[#1aaa53]",
    glow: "rgba(37,211,102,0.45)",
    color: "#25D366",
  },
  {
    name: "Telegram",
    handle: "@hossam_media",
    icon: SiTelegram,
    href: "#",
    gradient: "from-[#26A5E4] to-[#0088cc]",
    glow: "rgba(38,165,228,0.45)",
    color: "#26A5E4",
  },
  {
    name: "Discord",
    handle: "hossam#0001",
    icon: SiDiscord,
    href: "#",
    gradient: "from-[#5865F2] to-[#4752c4]",
    glow: "rgba(88,101,242,0.45)",
    color: "#5865F2",
  },
  {
    name: "Threads",
    handle: "@hossam.media",
    icon: SiThreads,
    href: "#",
    gradient: "from-[#1C1C1C] to-[#3d3d3d]",
    glow: "rgba(255,255,255,0.12)",
    color: "#ffffff",
  },
  {
    name: "Email",
    handle: "hossam@mediapro.com",
    icon: Mail,
    href: "mailto:hossam@mediapro.com",
    gradient: "from-[#7c3aed] to-[#3b82f6]",
    glow: "rgba(124,58,237,0.45)",
    color: "#a78bfa",
  },
  {
    name: "Website",
    handle: "mediapro.com",
    icon: Globe,
    href: "#",
    gradient: "from-[#06b6d4] to-[#0891b2]",
    glow: "rgba(6,182,212,0.45)",
    color: "#06b6d4",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.92 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 260, damping: 22 } },
};

function FloatingCard({
  platform,
  index,
}: {
  platform: (typeof platforms)[0];
  index: number;
}) {
  const Icon = platform.icon;

  return (
    <motion.a
      variants={cardVariants}
      href={platform.href}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={`social-card-${platform.name.toLowerCase()}`}
      whileHover={{ y: -6, scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      animate={{
        y: [0, index % 2 === 0 ? -4 : 4, 0],
      }}
      transition={{
        y: {
          duration: 3 + (index % 3) * 0.6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.15,
        },
      }}
      className="group relative flex flex-col items-center gap-4 p-6 rounded-2xl bg-card/40 border border-border/60 backdrop-blur-md cursor-pointer overflow-hidden"
      style={{
        boxShadow: "0 4px 24px rgba(0,0,0,0.25)",
      }}
    >
      {/* Hover glow overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl"
        style={{ boxShadow: `inset 0 0 40px ${platform.glow}` }}
      />

      {/* Top gradient border accent */}
      <div
        className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${platform.gradient} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
      />

      {/* Icon circle */}
      <motion.div
        whileHover={{ rotate: [0, -8, 8, 0] }}
        transition={{ duration: 0.4 }}
        className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${platform.gradient} flex items-center justify-center shadow-lg`}
        style={{ boxShadow: `0 0 0 0 ${platform.glow}` }}
      >
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ boxShadow: `0 0 20px ${platform.glow}` }}
        />
        <Icon className="w-8 h-8 text-white relative z-10" />
      </motion.div>

      {/* Name */}
      <div className="text-center">
        <p className="font-bold text-foreground text-sm group-hover:text-white transition-colors duration-200">
          {platform.name}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-[140px]">
          {platform.handle}
        </p>
      </div>

      {/* Arrow indicator on hover */}
      <motion.div
        initial={{ opacity: 0, x: -4 }}
        whileHover={{ opacity: 1, x: 0 }}
        className="absolute top-3 right-3 text-muted-foreground/50 text-xs"
      >
        ↗
      </motion.div>
    </motion.a>
  );
}

export default function SocialHub() {
  return (
    <div className="max-w-6xl mx-auto space-y-14">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-4 text-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Active Across All Platforms
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
          Connect With{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">
            Me
          </span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-xl mx-auto">
          Let's Build Something Amazing Together
        </p>
      </motion.div>

      {/* Profile showcase */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="flex flex-col items-center gap-5"
      >
        <ProfileImage size="lg" showBadges />
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground">Hossam Mohamed</h2>
          <p className="text-primary font-medium mt-1">Elite Media Buyer · Performance Marketing Specialist</p>
        </div>

        {/* Mini stats strip */}
        <div className="flex items-center gap-6 mt-2 px-8 py-4 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
          {[
            { label: "Platforms", value: "13" },
            { label: "Followers", value: "50K+" },
            { label: "Posts", value: "500+" },
          ].map((stat) => (
            <div key={stat.label} className="text-center px-4 first:pl-0 last:pr-0 [&:not(:last-child)]:border-r border-border">
              <p className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Social platform grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
      >
        {platforms.map((platform, i) => (
          <FloatingCard key={platform.name} platform={platform} index={i} />
        ))}
      </motion.div>

      {/* Footer CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="text-center pb-4"
      >
        <p className="text-muted-foreground text-sm">
          Prefer email?{" "}
          <a
            href="mailto:hossam@mediapro.com"
            className="text-primary font-medium hover:underline underline-offset-4 transition-all"
          >
            hossam@mediapro.com
          </a>
        </p>
      </motion.div>
    </div>
  );
}
