import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowLeft, Send, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md space-y-6">
        <Link href="/auth/login" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />Back to Sign In
        </Link>

        <div className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md space-y-5">
          {!sent ? (
            <>
              <div className="space-y-2">
                <h1 className="text-2xl font-black text-foreground">Reset your password</h1>
                <p className="text-sm text-muted-foreground">Enter your email address and we'll send you a link to reset your password.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                </div>
                <button type="submit" disabled={loading || !email} className="w-full py-3 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary/90 disabled:opacity-60 transition-all flex items-center justify-center gap-2">
                  {loading ? <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Send className="w-4 h-4" />}
                  {loading ? "Sending…" : "Send Reset Link"}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-4 space-y-4">
              <CheckCircle2 className="w-16 h-16 text-green-400 mx-auto" />
              <div>
                <h2 className="text-xl font-black text-foreground mb-2">Check your email</h2>
                <p className="text-sm text-muted-foreground">We've sent a password reset link to <strong className="text-foreground">{email}</strong>. Check your inbox (and spam folder).</p>
              </div>
              <button onClick={() => setSent(false)} className="text-sm text-primary hover:underline">Didn't receive it? Resend</button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
