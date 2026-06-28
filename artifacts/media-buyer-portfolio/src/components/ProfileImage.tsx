import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { useState } from "react";

interface ProfileImageProps {
  size?: "sm" | "md" | "lg";
  showBadges?: boolean;
  className?: string;
}

const sizes = {
  sm: { outer: "w-20 h-20", inner: "w-16 h-16", icon: "w-8 h-8", verified: "w-5 h-5 -bottom-0.5 -right-0.5", status: "w-3 h-3 top-0 right-0" },
  md: { outer: "w-36 h-36", inner: "w-32 h-32", icon: "w-14 h-14", verified: "w-7 h-7 bottom-0 right-1", status: "w-4 h-4 top-1 right-1" },
  lg: { outer: "w-48 h-48", inner: "w-44 h-44", icon: "w-20 h-20", verified: "w-8 h-8 bottom-1 right-2", status: "w-5 h-5 top-2 right-2" },
};

export default function ProfileImage({ size = "lg", showBadges = true, className = "" }: ProfileImageProps) {
  const [imgError, setImgError] = useState(false);
  const s = sizes[size];

  return (
    <div className={`relative inline-block ${className}`}>
      {/* Outer pulsing ring */}
      <motion.div
        animate={{ scale: [1, 1.06, 1], opacity: [0.5, 0.15, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute inset-0 rounded-full bg-gradient-to-br from-primary to-blue-500 blur-md`}
      />

      {/* Gradient border ring */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={`relative ${s.outer} rounded-full p-[3px] bg-gradient-to-br from-primary via-blue-500 to-accent shadow-[0_0_30px_rgba(124,58,237,0.45)] cursor-pointer`}
      >
        {/* Inner card */}
        <div className={`${s.inner} rounded-full bg-card border border-border/50 overflow-hidden flex items-center justify-center backdrop-blur-sm`}>
          {!imgError ? (
            <img
              src="/images/profile.jpg"
              alt="Hossam Mohamed"
              className="w-full h-full object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            /* Fallback avatar */
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-blue-500/20 flex items-center justify-center">
              <span
                className={`font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-primary to-blue-400 ${
                  size === "sm" ? "text-xl" : size === "md" ? "text-3xl" : "text-5xl"
                }`}
              >
                HM
              </span>
            </div>
          )}
        </div>

        {/* Verified badge */}
        {showBadges && (
          <div className={`absolute ${s.verified} bg-primary rounded-full flex items-center justify-center shadow-[0_0_8px_rgba(124,58,237,0.6)] border-2 border-background z-10`}>
            <CheckCircle className="w-full h-full text-primary-foreground p-0.5" />
          </div>
        )}

        {/* Online status badge */}
        {showBadges && (
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`absolute ${s.status} z-10`}
          >
            <span className="relative flex h-full w-full">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-full w-full bg-green-400 border-2 border-background"></span>
            </span>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
