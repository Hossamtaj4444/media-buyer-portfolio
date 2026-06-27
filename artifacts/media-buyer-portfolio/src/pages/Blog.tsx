import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: "The Ultimate Guide to Scaling Meta Ads in 2024",
      excerpt: "How to use Advantage+ Shopping Campaigns and broad targeting to scale your e-commerce brand efficiently.",
      category: "Meta Ads",
      readTime: "8 min read",
      date: "Oct 12, 2023",
      image: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)"
    },
    {
      id: 2,
      title: "Google Performance Max: Best Practices",
      excerpt: "Stop wasting budget on PMax. Here is how to structure your asset groups and audience signals for maximum ROAS.",
      category: "Google Ads",
      readTime: "6 min read",
      date: "Sep 28, 2023",
      image: "linear-gradient(135deg, #10b981 0%, #3b82f6 100%)"
    },
    {
      id: 3,
      title: "Surviving iOS 14.5: A Guide to CAPI",
      excerpt: "Why the Meta Conversions API is non-negotiable, and how to set it up correctly with Google Tag Manager.",
      category: "Tracking",
      readTime: "12 min read",
      date: "Sep 15, 2023",
      image: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)"
    },
    {
      id: 4,
      title: "Creative Testing Frameworks that Work",
      excerpt: "My systematic approach to testing hooks, formats, and copy without breaking the bank.",
      category: "Strategy",
      readTime: "7 min read",
      date: "Aug 30, 2023",
      image: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)"
    },
    {
      id: 5,
      title: "TikTok Ads: When to Scale vs When to Kill",
      excerpt: "TikTok creative fatigue happens fast. Learn the exact metrics to watch before turning off a campaign.",
      category: "TikTok Ads",
      readTime: "5 min read",
      date: "Aug 14, 2023",
      image: "linear-gradient(135deg, #000000 0%, #434343 100%)"
    },
    {
      id: 6,
      title: "Building High-Converting Landing Pages",
      excerpt: "The anatomy of a landing page that converts cold traffic at 5%+. A breakdown of structure and copy.",
      category: "Funnels",
      readTime: "10 min read",
      date: "Jul 22, 2023",
      image: "linear-gradient(135deg, #14b8a6 0%, #0ea5e9 100%)"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <h1 className="text-4xl font-bold text-foreground">Insights & Strategies</h1>
        <p className="text-xl text-muted-foreground">Actionable advice for media buyers and founders.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, idx) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="group rounded-2xl bg-card/50 border border-border backdrop-blur-md overflow-hidden flex flex-col hover:border-primary/50 transition-colors"
          >
            <div className="h-48 w-full relative overflow-hidden" style={{ background: post.image }}>
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
            </div>
            
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs px-2 py-1 rounded bg-secondary text-primary font-bold">
                  {post.category}
                </span>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 flex-grow line-clamp-3">
                {post.excerpt}
              </p>

              <button className="flex items-center text-sm font-bold text-foreground group-hover:text-primary transition-colors mt-auto">
                Read Article <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
