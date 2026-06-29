import { motion } from "framer-motion";
import { Check, X, Star, Zap, Crown, Sparkles } from "lucide-react";
import { Link } from "wouter";

interface Plan {
  id: string;
  name: string;
  tagline: string;
  price: number;
  period: string;
  badge?: string;
  icon: typeof Star;
  color: string;
  features: { text: string; included: boolean }[];
  cta: string;
  popular?: boolean;
}

const PLANS: Plan[] = [
  {
    id: "starter", name: "Starter", tagline: "For beginners and curious marketers", price: 0, period: "forever", icon: Star, color: "from-slate-500 to-slate-600",
    features: [
      { text: "Access to all 39 calculators", included: true },
      { text: "Basic learning panels", included: true },
      { text: "Save 3 favorites", included: true },
      { text: "Calculation history (7 days)", included: true },
      { text: "Export results to PDF", included: false },
      { text: "Courses & books access", included: false },
      { text: "Templates library", included: false },
      { text: "Priority support", included: false },
      { text: "AI prompt library", included: false },
      { text: "Case studies access", included: false },
    ],
    cta: "Get Started Free",
  },
  {
    id: "pro", name: "Pro", tagline: "For serious media buyers and freelancers", price: 29, period: "/month", badge: "MOST POPULAR", icon: Zap, color: "from-primary to-blue-500", popular: true,
    features: [
      { text: "Access to all 39 calculators", included: true },
      { text: "Full learning mode + benchmarks", included: true },
      { text: "Unlimited favorites & pinned", included: true },
      { text: "Full calculation history", included: true },
      { text: "Export results to PDF", included: true },
      { text: "All courses & books access", included: true },
      { text: "Templates library (50+)", included: true },
      { text: "Priority email support", included: true },
      { text: "AI prompt library (300+)", included: false },
      { text: "1-on-1 consulting sessions", included: false },
    ],
    cta: "Start Pro — $29/mo",
  },
  {
    id: "elite", name: "Elite", tagline: "For agencies and high-spend advertisers", price: 99, period: "/month", badge: "BEST VALUE", icon: Crown, color: "from-yellow-500 to-amber-500",
    features: [
      { text: "Everything in Pro", included: true },
      { text: "AI prompt library (300+)", included: true },
      { text: "1-on-1 monthly consulting (1hr)", included: true },
      { text: "Case studies (full access)", included: true },
      { text: "Early access to new tools", included: true },
      { text: "Agency white-label reports", included: true },
      { text: "Slack community access", included: true },
      { text: "Custom KPI tracking setup", included: true },
      { text: "Direct Hossam review sessions", included: true },
      { text: "Priority Telegram support", included: true },
    ],
    cta: "Go Elite — $99/mo",
  },
];

const FAQS = [
  { q: "Can I cancel anytime?", a: "Yes, cancel anytime from your account settings. No long-term contracts or cancellation fees." },
  { q: "Is there a free trial for paid plans?", a: "Yes — Pro plan includes a 7-day free trial. Elite plan includes a 3-day trial." },
  { q: "Do you offer team/agency pricing?", a: "Yes, contact us for team deals (5+ seats). Custom pricing available for agencies." },
  { q: "What payment methods are accepted?", a: "Visa, Mastercard, PayPal, and local payment methods (Fawry, Vodafone Cash, Paymob) for Egypt-based users." },
  { q: "Are refunds available?", a: "Yes — 14-day money-back guarantee for all paid plans if you're not satisfied." },
];

export default function Pricing() {
  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary">
          <Sparkles className="w-4 h-4" />Premium Membership Plans
        </div>
        <h1 className="text-5xl font-black text-foreground">Simple, Transparent Pricing</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Start free, upgrade when you're ready. No hidden fees, no surprises.
        </p>
      </motion.div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PLANS.map((plan, i) => {
          const Icon = plan.icon;
          return (
            <motion.div key={plan.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl border p-6 backdrop-blur-md flex flex-col ${plan.popular ? "border-primary/50 bg-gradient-to-b from-primary/10 to-card/70 shadow-[0_0_30px_rgba(124,58,237,0.25)]" : "border-border bg-card/50"}`}>
              {plan.badge && (
                <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${plan.color} text-white shadow-lg`}>
                  {plan.badge}
                </div>
              )}
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-4 shadow-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-black text-foreground">{plan.name}</h2>
              <p className="text-sm text-muted-foreground mb-6">{plan.tagline}</p>
              <div className="mb-6">
                <span className="text-5xl font-black text-foreground">${plan.price}</span>
                <span className="text-muted-foreground text-sm ml-1">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f, j) => (
                  <li key={j} className={`flex items-start gap-2.5 text-sm ${f.included ? "text-foreground" : "text-muted-foreground/40"}`}>
                    {f.included ? <Check className="w-4 h-4 text-green-400 shrink-0 mt-0.5" /> : <X className="w-4 h-4 text-muted-foreground/30 shrink-0 mt-0.5" />}
                    {f.text}
                  </li>
                ))}
              </ul>
              <Link href="/checkout">
                <button className={`w-full py-3 rounded-xl text-sm font-bold transition-all ${plan.popular ? "bg-primary text-white hover:bg-primary/90 shadow-[0_0_15px_rgba(124,58,237,0.4)]" : plan.id === "elite" ? "bg-gradient-to-r from-yellow-500 to-amber-500 text-white hover:opacity-90" : "border border-border text-foreground hover:border-primary/50 hover:text-primary"}`}>
                  {plan.cta}
                </button>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Comparison note */}
      <div className="p-6 rounded-2xl bg-card/50 border border-border text-center">
        <p className="text-sm text-muted-foreground">🔒 <strong className="text-foreground">Secure payments</strong> via Stripe, PayPal, Paymob, Fawry & Vodafone Cash  •  🔄 <strong className="text-foreground">14-day money-back guarantee</strong>  •  ❌ <strong className="text-foreground">No long-term contracts</strong></p>
      </div>

      {/* FAQ */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground text-center">Frequently Asked Questions</h2>
        <div className="space-y-3 max-w-3xl mx-auto">
          {FAQS.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className="p-5 rounded-xl bg-card/50 border border-border">
              <h3 className="font-semibold text-foreground mb-2">{faq.q}</h3>
              <p className="text-sm text-muted-foreground">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
