import { useState } from "react";
import { motion } from "framer-motion";
import {
  Package, ShoppingCart, Users, Tag, CreditCard, BarChart2,
  Download, BookOpen, Calculator, Settings, TrendingUp, DollarSign,
  CheckCircle2, Clock, XCircle, Plus, Search, Edit2, Trash2, Eye,
  AlertTriangle
} from "lucide-react";

type AdminTab = "dashboard" | "products" | "orders" | "users" | "coupons" | "payments" | "downloads" | "courses" | "books" | "calculators";

const TABS: { id: AdminTab; label: string; icon: typeof Package }[] = [
  { id: "dashboard",   label: "Dashboard",   icon: BarChart2   },
  { id: "products",    label: "Products",    icon: Package     },
  { id: "orders",      label: "Orders",      icon: ShoppingCart },
  { id: "users",       label: "Users",       icon: Users       },
  { id: "coupons",     label: "Coupons",     icon: Tag         },
  { id: "payments",    label: "Payments",    icon: CreditCard  },
  { id: "downloads",   label: "Downloads",   icon: Download    },
  { id: "courses",     label: "Courses",     icon: BookOpen    },
  { id: "books",       label: "Books",       icon: BookOpen    },
  { id: "calculators", label: "Calculators", icon: Calculator  },
];

const STATS = [
  { label: "Total Revenue", value: "$12,840", change: "+18%", icon: DollarSign, color: "text-green-400", bg: "from-green-500/20 to-green-500/5" },
  { label: "Total Orders", value: "247", change: "+12%", icon: ShoppingCart, color: "text-blue-400", bg: "from-blue-500/20 to-blue-500/5" },
  { label: "Active Users", value: "1,830", change: "+8%", icon: Users, color: "text-purple-400", bg: "from-purple-500/20 to-purple-500/5" },
  { label: "Avg Order Value", value: "$52", change: "+5%", icon: TrendingUp, color: "text-yellow-400", bg: "from-yellow-500/20 to-yellow-500/5" },
];

const RECENT_ORDERS = [
  { id: "#HM-2024-247", user: "Ahmed K.",   product: "Meta Ads Course",    amount: 297, status: "completed" },
  { id: "#HM-2024-246", user: "Sara M.",    product: "Dashboard Template", amount: 49,  status: "completed" },
  { id: "#HM-2024-245", user: "Omar T.",    product: "AI Prompts Pack",    amount: 37,  status: "processing" },
  { id: "#HM-2024-244", user: "Layla A.",   product: "ROAS Checklist",     amount: 19,  status: "completed" },
  { id: "#HM-2024-243", user: "Hassan B.",  product: "Google Ads Course",  amount: 197, status: "refunded"   },
];

const PRODUCTS_LIST = [
  { title: "Meta Ads Mastery Course",              category: "Course",    price: 297, sales: 84,  status: "active" },
  { title: "Performance Dashboard Template",        category: "Template",  price: 49,  sales: 210, status: "active" },
  { title: "Google Ads Performance Blueprint",      category: "Course",    price: 197, sales: 52,  status: "active" },
  { title: "AI Prompts for Ad Copywriting",         category: "Digital",   price: 37,  sales: 167, status: "active" },
  { title: "ROAS Optimization Checklist",           category: "Checklist", price: 19,  sales: 520, status: "active" },
  { title: "DTC Brand Scale Case Study Bundle",     category: "Case Study",price: 97,  sales: 43,  status: "draft"  },
];

const USERS_LIST = [
  { name: "Ahmed Kamal",   email: "ahmed@example.com",  plan: "Pro",   joined: "2024-11-01", orders: 3 },
  { name: "Sara Mohamed",  email: "sara@example.com",   plan: "Elite", joined: "2024-10-15", orders: 7 },
  { name: "Omar Taha",     email: "omar@example.com",   plan: "Free",  joined: "2024-12-01", orders: 1 },
  { name: "Layla Ahmed",   email: "layla@example.com",  plan: "Pro",   joined: "2024-09-20", orders: 4 },
];

const COUPONS_LIST = [
  { code: "SAVE20",   discount: "20%",   uses: 47, limit: 100, expires: "2024-12-31", status: "active" },
  { code: "WELCOME",  discount: "10%",   uses: 312, limit: 500, expires: "2025-06-30", status: "active" },
  { code: "ELITE50",  discount: "50%",   uses: 8,  limit: 10,  expires: "2024-12-15", status: "active" },
  { code: "LAUNCH30", discount: "30%",   uses: 100, limit: 100, expires: "2024-11-01", status: "expired" },
];

const statusColor = (s: string) => s === "completed" ? "text-green-400 bg-green-400/10" : s === "processing" ? "text-yellow-400 bg-yellow-400/10" : s === "refunded" ? "text-red-400 bg-red-400/10" : s === "active" ? "text-green-400 bg-green-400/10" : s === "expired" ? "text-red-400/60 bg-red-400/5" : "text-muted-foreground bg-muted/20";

function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s, i) => (
          <div key={i} className={`p-4 rounded-xl bg-gradient-to-br ${s.bg} border border-border`}>
            <div className="flex items-center justify-between mb-3"><s.icon className={`w-5 h-5 ${s.color}`} /><span className="text-xs text-green-400 font-semibold">{s.change}</span></div>
            <p className="text-2xl font-black text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
          </div>
        ))}
      </div>
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2"><Clock className="w-4 h-4 text-muted-foreground" />Recent Orders</h3>
        <div className="space-y-2">
          {RECENT_ORDERS.map(o => (
            <div key={o.id} className="flex items-center gap-4 p-3 rounded-xl bg-card/30 border border-border">
              <span className="text-xs text-muted-foreground font-mono w-28 shrink-0">{o.id}</span>
              <span className="text-xs text-foreground w-24 shrink-0">{o.user}</span>
              <span className="text-xs text-muted-foreground flex-1 truncate">{o.product}</span>
              <span className="text-xs font-bold text-foreground">${o.amount}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${statusColor(o.status)}`}>{o.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Products() {
  const [search, setSearch] = useState("");
  const list = PRODUCTS_LIST.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" /><input placeholder="Search products…" value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-2 rounded-xl border border-border bg-background/50 text-sm focus:outline-none" /></div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90"><Plus className="w-4 h-4" />Add Product</button>
      </div>
      <div className="space-y-2">
        {list.map((p, i) => (
          <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-card/30 border border-border">
            <div className="flex-1 min-w-0"><p className="text-sm font-semibold text-foreground truncate">{p.title}</p><p className="text-xs text-muted-foreground">{p.category} · {p.sales} sales</p></div>
            <span className="text-sm font-bold text-foreground">${p.price}</span>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${statusColor(p.status)}`}>{p.status}</span>
            <div className="flex gap-1">
              <button className="p-1.5 rounded-lg hover:bg-muted/40 text-muted-foreground hover:text-primary transition-colors"><Eye className="w-4 h-4" /></button>
              <button className="p-1.5 rounded-lg hover:bg-muted/40 text-muted-foreground hover:text-blue-400 transition-colors"><Edit2 className="w-4 h-4" /></button>
              <button className="p-1.5 rounded-lg hover:bg-muted/40 text-muted-foreground hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function UsersAdmin() {
  return (
    <div className="space-y-3">
      {USERS_LIST.map((u, i) => (
        <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-card/30 border border-border">
          <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary shrink-0">{u.name[0]}</div>
          <div className="flex-1 min-w-0"><p className="text-sm font-semibold text-foreground">{u.name}</p><p className="text-xs text-muted-foreground">{u.email} · Joined {u.joined}</p></div>
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${u.plan === "Elite" ? "bg-yellow-400/10 text-yellow-400 border-yellow-400/20" : u.plan === "Pro" ? "bg-primary/10 text-primary border-primary/20" : "bg-muted/20 text-muted-foreground border-border"}`}>{u.plan}</span>
          <p className="text-xs text-muted-foreground">{u.orders} orders</p>
          <button className="p-1.5 rounded-lg hover:bg-muted/40 text-muted-foreground hover:text-primary transition-colors"><Edit2 className="w-4 h-4" /></button>
        </div>
      ))}
    </div>
  );
}

function Coupons() {
  return (
    <div className="space-y-4">
      <div className="flex justify-end"><button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90"><Plus className="w-4 h-4" />New Coupon</button></div>
      <div className="space-y-2">
        {COUPONS_LIST.map((c, i) => (
          <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-card/30 border border-border">
            <code className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-lg">{c.code}</code>
            <div className="flex-1 min-w-0"><p className="text-sm text-foreground">{c.discount} off · {c.uses}/{c.limit} used</p><p className="text-xs text-muted-foreground">Expires {c.expires}</p></div>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${statusColor(c.status)}`}>{c.status}</span>
            <div className="flex gap-1">
              <button className="p-1.5 rounded-lg hover:bg-muted/40 text-muted-foreground hover:text-blue-400"><Edit2 className="w-4 h-4" /></button>
              <button className="p-1.5 rounded-lg hover:bg-muted/40 text-muted-foreground hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const GenericTab = ({ title }: { title: string }) => (
  <div className="py-12 text-center">
    <Settings className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
    <p className="text-muted-foreground text-sm">{title} management coming soon.</p>
    <p className="text-xs text-muted-foreground/60 mt-1">This section is prepared for backend integration.</p>
  </div>
);

const TAB_CONTENT: Partial<Record<AdminTab, () => JSX.Element>> = {
  dashboard: Dashboard,
  products: Products,
  users: UsersAdmin,
  coupons: Coupons,
};

export default function Admin() {
  const [tab, setTab] = useState<AdminTab>("dashboard");
  const Content = TAB_CONTENT[tab] ?? (() => <GenericTab title={TABS.find(t => t.id === tab)?.label ?? tab} />);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle className="w-4 h-4 text-yellow-400" />
            <span className="text-xs text-yellow-400 font-medium">Admin Panel — UI Preview Only</span>
          </div>
          <h1 className="text-3xl font-black text-foreground">Admin Dashboard</h1>
        </div>
      </motion.div>

      <div className="flex gap-6 flex-col lg:flex-row">
        <div className="w-full lg:w-52 shrink-0">
          <nav className="space-y-1 p-3 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
            {TABS.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all ${tab === t.id ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground hover:bg-muted/40"}`}>
                <t.icon className="w-4 h-4 shrink-0" />{t.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex-1 min-w-0">
          <motion.div key={tab} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
            <Content />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
