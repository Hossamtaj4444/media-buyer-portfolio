import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, Shield, CheckCircle2, XCircle, Tag, ChevronRight, AlertCircle, Landmark, Smartphone, DollarSign, Lock } from "lucide-react";
import { Link } from "wouter";

type Step = "summary" | "billing" | "payment" | "success" | "failed";
type PaymentMethod = "stripe" | "paypal" | "paymob" | "fawry" | "vodafone";

const ORDER_ITEMS = [
  { title: "Meta Ads Mastery Course", price: 297, badge: "BESTSELLER" },
  { title: "Performance Dashboard Template", price: 49, badge: "" },
];

const PAYMENT_METHODS: { id: PaymentMethod; label: string; icon: string; note: string }[] = [
  { id: "stripe",   label: "Credit / Debit Card", icon: "💳", note: "Visa, Mastercard, Amex" },
  { id: "paypal",   label: "PayPal",              icon: "🅿️",  note: "Pay with your PayPal balance" },
  { id: "paymob",   label: "Paymob",              icon: "📱",  note: "Egypt — card & wallet" },
  { id: "fawry",    label: "Fawry",               icon: "🟠",  note: "Pay at any Fawry outlet" },
  { id: "vodafone", label: "Vodafone Cash",       icon: "📞",  note: "Vodafone mobile wallet (Egypt)" },
];

function StepIndicator({ current }: { current: Step }) {
  const steps: Step[] = ["summary", "billing", "payment"];
  const labels = ["Order Summary", "Billing Info", "Payment"];
  const idx = steps.indexOf(current);
  return (
    <div className="flex items-center justify-center gap-0 mb-8">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-all ${i <= idx ? "bg-primary text-white" : "bg-muted/30 text-muted-foreground border border-border"}`}>
            {i < idx ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
          </div>
          <span className={`ml-2 text-xs font-medium hidden sm:block ${i <= idx ? "text-foreground" : "text-muted-foreground"}`}>{labels[i]}</span>
          {i < steps.length - 1 && <div className={`w-8 sm:w-16 h-px mx-2 ${i < idx ? "bg-primary" : "bg-border"}`} />}
        </div>
      ))}
    </div>
  );
}

function OrderSummaryStep({ onNext, coupon, setCoupon, couponApplied, applyCoupon }: { onNext: () => void; coupon: string; setCoupon: (v: string) => void; couponApplied: boolean; applyCoupon: () => void; }) {
  const subtotal = ORDER_ITEMS.reduce((s, i) => s + i.price, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.2) : 0;
  const total = subtotal - discount;
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        {ORDER_ITEMS.map((item, i) => (
          <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-card/50 border border-border">
            <div>
              <p className="text-sm font-semibold text-foreground">{item.title}</p>
              {item.badge && <span className="text-xs text-primary">{item.badge}</span>}
            </div>
            <span className="text-sm font-bold text-foreground">${item.price}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input type="text" value={coupon} onChange={e => setCoupon(e.target.value.toUpperCase())} placeholder="Coupon code (try: SAVE20)"
          className="flex-1 px-4 py-2 rounded-xl border border-border bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
        <button onClick={applyCoupon} className="px-4 py-2 rounded-xl border border-primary text-primary text-sm font-medium hover:bg-primary/10 transition-colors flex items-center gap-1.5">
          <Tag className="w-4 h-4" />Apply
        </button>
      </div>
      {couponApplied && <div className="flex items-center gap-2 text-green-400 text-sm"><CheckCircle2 className="w-4 h-4" />Coupon applied! 20% off</div>}
      <div className="p-4 rounded-xl bg-card/30 border border-border space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground"><span>Subtotal</span><span>${subtotal}</span></div>
        {couponApplied && <div className="flex justify-between text-sm text-green-400"><span>Discount (20%)</span><span>−${discount}</span></div>}
        <div className="flex justify-between text-base font-black text-foreground pt-2 border-t border-border"><span>Total</span><span>${total}</span></div>
      </div>
      <button onClick={onNext} className="w-full py-3 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-all shadow-[0_0_15px_rgba(124,58,237,0.4)] flex items-center justify-center gap-2">
        Continue to Billing <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

function BillingStep({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const [form, setForm] = useState({ name: "", email: "", country: "EG", city: "", address: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm(p => ({ ...p, [k]: e.target.value }));
  const valid = form.name && form.email && form.city;
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { key: "name", label: "Full Name", placeholder: "Hossam Mohamed", type: "text" },
          { key: "email", label: "Email Address", placeholder: "hossam@example.com", type: "email" },
          { key: "city", label: "City", placeholder: "Cairo", type: "text" },
          { key: "address", label: "Address (optional)", placeholder: "Street address", type: "text" },
        ].map(f => (
          <div key={f.key} className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{f.label}</label>
            <input type={f.type} placeholder={f.placeholder} value={form[f.key as keyof typeof form]}
              onChange={set(f.key as keyof typeof form)}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
          </div>
        ))}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Country</label>
          <select value={form.country} onChange={set("country")} className="w-full px-4 py-2.5 rounded-xl border border-border bg-background/50 text-sm focus:outline-none">
            <option value="EG">🇪🇬 Egypt</option>
            <option value="SA">🇸🇦 Saudi Arabia</option>
            <option value="AE">🇦🇪 UAE</option>
            <option value="US">🇺🇸 United States</option>
            <option value="GB">🇬🇧 United Kingdom</option>
          </select>
        </div>
      </div>
      <div className="flex gap-3">
        <button onClick={onBack} className="px-5 py-2.5 rounded-xl border border-border text-muted-foreground text-sm hover:bg-muted/30 transition-colors">Back</button>
        <button onClick={onNext} disabled={!valid} className="flex-1 py-2.5 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2">
          Continue to Payment <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function PaymentStep({ onSuccess, onFailed, onBack }: { onSuccess: () => void; onFailed: () => void; onBack: () => void }) {
  const [method, setMethod] = useState<PaymentMethod>("stripe");
  const [cardNum, setCardNum] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [processing, setProcessing] = useState(false);

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => { setProcessing(false); Math.random() > 0.15 ? onSuccess() : onFailed(); }, 2500);
  };

  const formatCard = (v: string) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = (v: string) => { const d = v.replace(/\D/g, "").slice(0, 4); return d.length >= 2 ? d.slice(0, 2) + "/" + d.slice(2) : d; };

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Payment Method</label>
        <div className="grid grid-cols-1 gap-2">
          {PAYMENT_METHODS.map(pm => (
            <button key={pm.id} onClick={() => setMethod(pm.id)}
              className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all ${method === pm.id ? "border-primary/60 bg-primary/5 shadow-[0_0_12px_rgba(124,58,237,0.15)]" : "border-border bg-card/30 hover:border-primary/30"}`}>
              <span className="text-xl">{pm.icon}</span>
              <div>
                <p className="text-sm font-semibold text-foreground">{pm.label}</p>
                <p className="text-xs text-muted-foreground">{pm.note}</p>
              </div>
              <div className={`ml-auto w-4 h-4 rounded-full border-2 ${method === pm.id ? "border-primary bg-primary" : "border-muted-foreground/30"}`} />
            </button>
          ))}
        </div>
      </div>

      {method === "stripe" && (
        <div className="space-y-4 p-4 rounded-xl bg-card/30 border border-border">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-muted-foreground">Card Number</label>
            <input value={cardNum} onChange={e => setCardNum(formatCard(e.target.value))} placeholder="4242 4242 4242 4242"
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background/50 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/50" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground">Expiry</label>
              <input value={expiry} onChange={e => setExpiry(formatExpiry(e.target.value))} placeholder="MM/YY"
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background/50 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground">CVV</label>
              <input value={cvv} onChange={e => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="123"
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background/50 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </div>
          </div>
        </div>
      )}

      {method !== "stripe" && (
        <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 text-sm text-muted-foreground">
          <AlertCircle className="w-4 h-4 text-primary inline mr-2" />
          You'll be redirected to <strong className="text-foreground">{PAYMENT_METHODS.find(m => m.id === method)?.label}</strong> to complete your payment securely.
        </div>
      )}

      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Lock className="w-3.5 h-3.5 text-green-400" />
        <span>Your payment is encrypted and secured with SSL. We never store your card details.</span>
      </div>

      <div className="flex gap-3">
        <button onClick={onBack} className="px-5 py-2.5 rounded-xl border border-border text-muted-foreground text-sm hover:bg-muted/30 transition-colors">Back</button>
        <button onClick={handlePay} disabled={processing} className="flex-1 py-3 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary/90 disabled:opacity-70 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(124,58,237,0.4)]">
          {processing ? (
            <><div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />Processing…</>
          ) : (
            <><Shield className="w-4 h-4" />Pay Securely Now</>
          )}
        </button>
      </div>
    </div>
  );
}

export default function Checkout() {
  const [step, setStep] = useState<Step>("summary");
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  const applyCoupon = () => { if (coupon === "SAVE20") setCouponApplied(true); };

  if (step === "success") return (
    <div className="max-w-md mx-auto text-center py-20">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
        <CheckCircle2 className="w-24 h-24 text-green-400 mx-auto mb-6" />
      </motion.div>
      <h1 className="text-3xl font-black text-foreground mb-3">Payment Successful!</h1>
      <p className="text-muted-foreground mb-8">Your order has been confirmed. You'll receive a receipt and access link by email within a few minutes.</p>
      <div className="p-5 rounded-2xl bg-card/50 border border-border text-left space-y-3 mb-8">
        <p className="text-sm font-semibold text-foreground">Order Summary</p>
        {ORDER_ITEMS.map((item, i) => (
          <div key={i} className="flex justify-between text-sm text-muted-foreground">
            <span>{item.title}</span><span>${item.price}</span>
          </div>
        ))}
        <div className="pt-2 border-t border-border flex justify-between text-sm font-bold text-foreground">
          <span>Total Paid</span><span>${ORDER_ITEMS.reduce((s, i) => s + i.price, 0)}</span>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <Link href="/account/profile"><button className="w-full py-3 rounded-xl bg-primary text-white font-bold text-sm">Go to My Orders</button></Link>
        <Link href="/"><button className="w-full py-2.5 rounded-xl border border-border text-muted-foreground text-sm hover:bg-muted/30 transition-colors">Back to Portfolio</button></Link>
      </div>
    </div>
  );

  if (step === "failed") return (
    <div className="max-w-md mx-auto text-center py-20">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
        <XCircle className="w-24 h-24 text-red-400 mx-auto mb-6" />
      </motion.div>
      <h1 className="text-3xl font-black text-foreground mb-3">Payment Failed</h1>
      <p className="text-muted-foreground mb-8">Your payment could not be processed. Please check your card details or try a different payment method.</p>
      <div className="flex flex-col gap-3">
        <button onClick={() => setStep("payment")} className="w-full py-3 rounded-xl bg-primary text-white font-bold text-sm shadow-[0_0_15px_rgba(124,58,237,0.4)]">Try Again</button>
        <Link href="/pricing"><button className="w-full py-2.5 rounded-xl border border-border text-muted-foreground text-sm hover:bg-muted/30 transition-colors">Back to Pricing</button></Link>
      </div>
    </div>
  );

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-black text-foreground mb-2">Checkout</h1>
        <StepIndicator current={step} />

        <div className="rounded-2xl bg-card/50 border border-border backdrop-blur-md p-6">
          <AnimatePresence mode="wait">
            {step === "summary" && (
              <motion.div key="summary" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <OrderSummaryStep onNext={() => setStep("billing")} coupon={coupon} setCoupon={setCoupon} couponApplied={couponApplied} applyCoupon={applyCoupon} />
              </motion.div>
            )}
            {step === "billing" && (
              <motion.div key="billing" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <BillingStep onNext={() => setStep("payment")} onBack={() => setStep("summary")} />
              </motion.div>
            )}
            {step === "payment" && (
              <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <PaymentStep onSuccess={() => setStep("success")} onFailed={() => setStep("failed")} onBack={() => setStep("billing")} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Trust badges */}
        {step !== "success" && step !== "failed" && (
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground pt-2">
            <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-green-400" />SSL Secured</span>
            <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />14-Day Guarantee</span>
            <span className="flex items-center gap-1"><CreditCard className="w-3.5 h-3.5 text-purple-400" />Multiple Payment Methods</span>
          </div>
        )}
      </motion.div>
    </div>
  );
}
