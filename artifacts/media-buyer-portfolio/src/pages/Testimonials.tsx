import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote: "Alex completely turned our Meta Ads around. We went from burning cash at a 1.2x ROAS to consistently hitting 4.5x within 60 days. His deep understanding of the algorithm is unmatched.",
      name: "Sarah Jenkins",
      role: "CMO",
      company: "Luminary Fashion",
      rating: 5
    },
    {
      id: 2,
      quote: "The best media buyer we've worked with. Not only did he scale our Google Ads spend by 300% profitably, but his insights on our landing pages doubled our conversion rate.",
      name: "Marcus Thorne",
      role: "Founder",
      company: "SaaSFlow",
      rating: 5
    },
    {
      id: 3,
      quote: "We hired Alex for a tracking audit and ended up keeping him on retainer. He fixed our broken CAPI setup and recovered 25% of 'lost' data. Incredible technical knowledge.",
      name: "David Chen",
      role: "Head of Growth",
      company: "Apex Supplements",
      rating: 5
    },
    {
      id: 4,
      quote: "Alex manages our entire 7-figure ad budget across Meta, Google, and TikTok. His cross-channel strategy and attribution modeling gives us absolute confidence in scaling.",
      name: "Elena Rodriguez",
      role: "CEO",
      company: "Nova Beauty",
      rating: 5
    },
    {
      id: 5,
      quote: "Most agencies just manage bids. Alex actually understands business economics, margin, and LTV. He acts like a true partner rather than just a contractor.",
      name: "James Wilson",
      role: "VP Marketing",
      company: "FinTech Pro",
      rating: 5
    },
    {
      id: 6,
      quote: "Our CPA was spiraling out of control before Alex took over. He restructured our campaigns, implemented a robust testing framework, and cut our CPA by 40%.",
      name: "Rachel Kim",
      role: "E-commerce Director",
      company: "Urban Home",
      rating: 5
    }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4 text-center"
      >
        <h1 className="text-4xl font-bold text-foreground">Client Testimonials</h1>
        <p className="text-xl text-muted-foreground">Don't just take my word for it.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((test, idx) => (
          <motion.div
            key={test.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="p-8 rounded-2xl bg-card/50 border border-border backdrop-blur-md relative flex flex-col group hover:border-primary/50 transition-colors"
          >
            <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/10 group-hover:text-primary/20 transition-colors" />
            
            <div className="flex gap-1 mb-6">
              {[...Array(test.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
              ))}
            </div>

            <p className="text-muted-foreground leading-relaxed flex-grow mb-8 italic">
              "{test.quote}"
            </p>

            <div className="flex items-center gap-4 mt-auto">
              <div className="w-12 h-12 rounded-full bg-secondary border border-border flex items-center justify-center font-bold text-lg text-primary">
                {test.name.charAt(0)}
              </div>
              <div>
                <div className="font-bold text-foreground">{test.name}</div>
                <div className="text-sm text-muted-foreground">{test.role}, <span className="text-primary">{test.company}</span></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
