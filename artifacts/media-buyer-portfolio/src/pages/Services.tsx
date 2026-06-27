import { motion } from "framer-motion";
import { 
  Target, Users, ShoppingCart, ShoppingBag, 
  Smartphone, Eye, RefreshCw, Code2, 
  Activity, MessageSquare, Search, Lightbulb, PenTool
} from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const services = [
    { title: "Meta Ads Management", icon: Target, desc: "End-to-end management of Facebook & Instagram ad campaigns focused on profitable scaling." },
    { title: "Lead Generation", icon: Users, desc: "High-intent lead generation campaigns with optimized funnels to fill your sales pipeline." },
    { title: "Sales Campaigns", icon: ShoppingCart, desc: "Direct-response campaigns designed to maximize immediate revenue and ROAS." },
    { title: "Ecommerce Campaigns", icon: ShoppingBag, desc: "Full-funnel strategies for D2C brands, from cold acquisition to dynamic retargeting." },
    { title: "App Install Campaigns", icon: Smartphone, desc: "Driving high-quality users to your mobile app with optimized cost-per-install." },
    { title: "Brand Awareness", icon: Eye, desc: "Strategic reach campaigns to build brand equity and dominate your market share." },
    { title: "Conversion Campaigns", icon: RefreshCw, desc: "Optimizing for specific valuable actions on your website or landing pages." },
    { title: "Pixel Setup", icon: Code2, desc: "Flawless implementation of Meta Pixel and standard events for accurate data." },
    { title: "Tracking Setup", icon: Activity, desc: "Advanced tracking architectures including GA4, GTM, and Server-Side tracking." },
    { title: "Consulting", icon: MessageSquare, desc: "1-on-1 strategic guidance for in-house teams or founders managing their own ads." },
    { title: "Audit", icon: Search, desc: "Deep-dive analysis of your current ad accounts to identify leaks and scaling opportunities." },
    { title: "Creative Testing", icon: PenTool, desc: "Systematic testing of ad creatives to find winning angles that resonate with your audience." }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4 text-center"
      >
        <h1 className="text-4xl font-bold text-foreground">Services</h1>
        <p className="text-xl text-muted-foreground">How I help brands achieve hyper-growth.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, idx) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="group p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md hover:border-primary/50 transition-all hover:shadow-[0_0_20px_rgba(124,58,237,0.1)] flex flex-col h-full"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors text-primary">
              <service.icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">{service.title}</h3>
            <p className="text-muted-foreground flex-grow mb-6">{service.desc}</p>
            <Link href="/contact" className="inline-flex items-center text-sm font-bold text-primary hover:text-blue-500 transition-colors mt-auto">
              Get Started
              <Target className="w-4 h-4 ml-2" />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
