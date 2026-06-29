import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Lock, Eye, EyeOff, UserPlus, Chrome, Check } from "lucide-react";
import { Link } from "wouter";
import siteConfig from "@/config/site-config";

const PERKS = ["Access all 39 calculators", "Save favorites & history", "Learning mode benchmarks", "Free starter resources"];

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm(p => ({ ...p, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password) { setError("Please fill in all fields."); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setError("Authentication backend not yet connected. This is a UI preview."); }, 1200);
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-black text-primary">{siteConfig.personal.initials}</span>
          </div>
          <h1 className="text-3xl font-black text-foreground">Create your account</h1>
          <p className="text-muted-foreground text-sm">Join thousands of media buyers using these tools.</p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {PERKS.map((p, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
              <Check className="w-3.5 h-3.5 text-green-400 shrink-0" />{p}
            </div>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md space-y-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { key: "name", label: "Full Name", type: "text", placeholder: "Hossam Mohamed", Icon: User },
              { key: "email", label: "Email Address", type: "email", placeholder: "you@example.com", Icon: Mail },
            ].map(f => (
              <div key={f.key} className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{f.label}</label>
                <div className="relative">
                  <f.Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input type={f.type} value={form[f.key as keyof typeof form]} onChange={set(f.key as keyof typeof form)} placeholder={f.placeholder}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                </div>
              </div>
            ))}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input type={show ? "text" : "password"} value={form.password} onChange={set("password")} placeholder="At least 6 characters"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-border bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                <button type="button" onClick={() => setShow(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            {error && <p className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 px-3 py-2 rounded-lg">{error}</p>}
            <button type="submit" disabled={loading} className="w-full py-3 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary/90 disabled:opacity-60 transition-all shadow-[0_0_15px_rgba(124,58,237,0.3)] flex items-center justify-center gap-2">
              {loading ? <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <UserPlus className="w-4 h-4" />}
              {loading ? "Creating account…" : "Create Free Account"}
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
            <div className="relative flex justify-center text-xs text-muted-foreground bg-card/50 px-2">or</div>
          </div>

          <button className="w-full py-2.5 rounded-xl border border-border bg-card/30 text-sm font-medium text-foreground hover:border-primary/40 transition-colors flex items-center justify-center gap-2">
            <Chrome className="w-4 h-4 text-blue-400" />Sign up with Google
          </button>

          <p className="text-center text-xs text-muted-foreground">
            By creating an account you agree to our{" "}
            <span className="text-primary cursor-pointer hover:underline">Terms of Service</span>{" "}and{" "}
            <span className="text-primary cursor-pointer hover:underline">Privacy Policy</span>.
          </p>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-primary hover:underline font-medium">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
