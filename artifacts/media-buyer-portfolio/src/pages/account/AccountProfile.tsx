import { useState } from "react";
import { motion } from "framer-motion";
import {
  User, ShoppingBag, Download, Heart, Award, BarChart2, FileText,
  Settings, Bell, Shield, LogOut, ChevronRight, Star, BookOpen,
  Clock, Package, CheckCircle2, XCircle, Zap
} from "lucide-react";

type Tab = "overview" | "orders" | "downloads" | "wishlist" | "certificates" | "progress" | "invoices" | "settings";

const TABS: { id: Tab; label: string; icon: typeof User }[] = [
  { id: "overview",     label: "Overview",       icon: User },
  { id: "orders",       label: "My Orders",      icon: ShoppingBag },
  { id: "downloads",    label: "Downloads",      icon: Download },
  { id: "wishlist",     label: "Wishlist",       icon: Heart },
  { id: "certificates", label: "Certificates",   icon: Award },
  { id: "progress",     label: "Learning",       icon: BarChart2 },
  { id: "invoices",     label: "Invoices",       icon: FileText },
  { id: "settings",     label: "Settings",       icon: Settings },
];

const ORDERS = [
  { id: "#HM-2024-001", item: "Meta Ads Mastery Course",       amount: 297, status: "completed", date: "2024-11-15" },
  { id: "#HM-2024-002", item: "Performance Dashboard Template", amount: 49,  status: "completed", date: "2024-11-28" },
  { id: "#HM-2024-003", item: "AI Prompts for Ad Copywriting",  amount: 37,  status: "processing",date: "2024-12-01" },
];

const DOWNLOADS = [
  { title: "Meta Ads Mastery Course",        type: "Course", size: "2.4 GB", date: "2024-11-16" },
  { title: "Performance Dashboard Template", type: "Template", size: "1.2 MB", date: "2024-11-29" },
];

const WISHLIST_ITEMS = [
  { title: "Google Ads Performance Blueprint", price: 197, oldPrice: 297 },
  { title: "DTC Brand Scale Case Study Bundle", price: 97, oldPrice: 197 },
  { title: "ROAS Optimization Checklist",       price: 19, oldPrice: 39  },
];

const CERTS = [
  { title: "Meta Ads Mastery Completion",      issued: "2024-11-20", status: "issued" },
  { title: "Performance Marketing Foundation", issued: "2024-08-05", status: "issued" },
  { title: "Google Ads Excellence",            issued: null,          status: "in-progress" },
];

const COURSES = [
  { title: "Meta Ads Mastery Course",        progress: 78, modules: 24, completed: 19 },
  { title: "Performance Dashboard Mastery",  progress: 100, modules: 8, completed: 8 },
];

function Overview() {
  return (
    <div className="space-y-6">
      {/* Profile card */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-500/5 border border-primary/20 flex items-center gap-5">
        <div className="w-20 h-20 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center text-3xl font-black text-primary shrink-0">HM</div>
        <div>
          <h2 className="text-xl font-black text-foreground">Hossam Mohamed</h2>
          <p className="text-muted-foreground text-sm">hossam@example.com</p>
          <p className="text-xs text-muted-foreground mt-1">Member since November 2024</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-primary/20 text-primary border border-primary/30">Pro Member</span>
          </div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Orders", value: "3", icon: ShoppingBag, color: "text-blue-400" },
          { label: "Downloads", value: "2", icon: Download, color: "text-green-400" },
          { label: "Certificates", value: "2", icon: Award, color: "text-yellow-400" },
          { label: "Courses Active", value: "1", icon: BookOpen, color: "text-purple-400" },
        ].map((s, i) => (
          <div key={i} className="p-4 rounded-xl bg-card/50 border border-border">
            <s.icon className={`w-5 h-5 ${s.color} mb-2`} />
            <p className="text-2xl font-black text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2"><Clock className="w-4 h-4 text-muted-foreground" />Recent Activity</h3>
        <div className="space-y-2">
          {[
            { action: "Completed module 19 of Meta Ads Mastery", time: "2 hours ago", icon: CheckCircle2, color: "text-green-400" },
            { action: "Downloaded Performance Dashboard Template", time: "3 days ago", icon: Download, color: "text-blue-400" },
            { action: "Purchased AI Prompts for Ad Copywriting", time: "5 days ago", icon: Package, color: "text-purple-400" },
          ].map((a, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-card/30 border border-border">
              <a.icon className={`w-4 h-4 ${a.color} shrink-0`} />
              <span className="text-sm text-foreground flex-1">{a.action}</span>
              <span className="text-xs text-muted-foreground">{a.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Orders() {
  return (
    <div className="space-y-3">
      {ORDERS.map(order => (
        <div key={order.id} className="p-4 rounded-xl bg-card/50 border border-border flex items-center gap-4">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${order.status === "completed" ? "bg-green-500/10" : "bg-yellow-500/10"}`}>
            {order.status === "completed" ? <CheckCircle2 className="w-5 h-5 text-green-400" /> : <Clock className="w-5 h-5 text-yellow-400" />}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">{order.item}</p>
            <p className="text-xs text-muted-foreground">{order.id} · {order.date}</p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-sm font-bold text-foreground">${order.amount}</p>
            <span className={`text-xs font-medium capitalize ${order.status === "completed" ? "text-green-400" : "text-yellow-400"}`}>{order.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function Downloads() {
  return (
    <div className="space-y-3">
      {DOWNLOADS.map((d, i) => (
        <div key={i} className="p-4 rounded-xl bg-card/50 border border-border flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
            <Download className="w-5 h-5 text-blue-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">{d.title}</p>
            <p className="text-xs text-muted-foreground">{d.type} · {d.size} · Added {d.date}</p>
          </div>
          <button className="px-4 py-2 text-xs font-medium rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5" />Download
          </button>
        </div>
      ))}
      {DOWNLOADS.length === 0 && <p className="text-muted-foreground text-sm text-center py-12">No downloads yet. Purchase a product to get started.</p>}
    </div>
  );
}

function Wishlist() {
  const [items, setItems] = useState(WISHLIST_ITEMS);
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="p-4 rounded-xl bg-card/50 border border-border flex items-center gap-4">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground">{item.title}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm font-bold text-foreground">${item.price}</span>
              <span className="text-xs text-muted-foreground line-through">${item.oldPrice}</span>
              <span className="text-xs text-green-400">{Math.round((1 - item.price / item.oldPrice) * 100)}% off</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-2 text-xs font-medium rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors">Buy Now</button>
            <button onClick={() => setItems(prev => prev.filter((_, j) => j !== i))} className="p-2 rounded-lg border border-border text-muted-foreground hover:text-red-400 hover:border-red-400/30 transition-colors">
              <XCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function Certificates() {
  return (
    <div className="space-y-3">
      {CERTS.map((cert, i) => (
        <div key={i} className="p-4 rounded-xl bg-card/50 border border-border flex items-center gap-4">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${cert.status === "issued" ? "bg-yellow-500/10" : "bg-muted/20"}`}>
            <Award className={`w-5 h-5 ${cert.status === "issued" ? "text-yellow-400" : "text-muted-foreground"}`} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">{cert.title}</p>
            <p className="text-xs text-muted-foreground">{cert.status === "issued" ? `Issued ${cert.issued}` : "In progress…"}</p>
          </div>
          {cert.status === "issued" && (
            <button className="px-3 py-1.5 text-xs font-medium rounded-lg border border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/10 transition-colors">Download</button>
          )}
        </div>
      ))}
    </div>
  );
}

function LearningProgress() {
  return (
    <div className="space-y-4">
      {COURSES.map((course, i) => (
        <div key={i} className="p-5 rounded-xl bg-card/50 border border-border space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-foreground">{course.title}</p>
            <span className={`text-xs font-bold ${course.progress === 100 ? "text-green-400" : "text-primary"}`}>{course.progress}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-muted/30 overflow-hidden">
            <div className={`h-full rounded-full transition-all ${course.progress === 100 ? "bg-green-400" : "bg-primary"}`} style={{ width: `${course.progress}%` }} />
          </div>
          <p className="text-xs text-muted-foreground">{course.completed}/{course.modules} modules completed</p>
        </div>
      ))}
    </div>
  );
}

function AccountSettings() {
  const [notif, setNotif] = useState({ email: true, sms: false, browser: true });
  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-foreground">Profile Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: "Full Name", value: "Hossam Mohamed" },
            { label: "Email", value: "hossam@example.com" },
            { label: "Phone", value: "+20 100 000 0000" },
            { label: "Country", value: "Egypt 🇪🇬" },
          ].map(f => (
            <div key={f.label} className="space-y-1.5">
              <label className="text-xs text-muted-foreground">{f.label}</label>
              <input defaultValue={f.value} className="w-full px-4 py-2.5 rounded-xl border border-border bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </div>
          ))}
        </div>
        <button className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">Save Changes</button>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2"><Bell className="w-4 h-4 text-muted-foreground" />Notifications</h3>
        {([
          { key: "email", label: "Email notifications" },
          { key: "sms", label: "SMS notifications" },
          { key: "browser", label: "Browser push notifications" },
        ] as const).map(n => (
          <div key={n.key} className="flex items-center justify-between p-3 rounded-xl bg-card/30 border border-border">
            <span className="text-sm text-foreground">{n.label}</span>
            <button onClick={() => setNotif(prev => ({ ...prev, [n.key]: !prev[n.key] }))}
              className={`relative w-10 h-5 rounded-full transition-colors ${notif[n.key] ? "bg-primary" : "bg-muted/40"}`}>
              <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${notif[n.key] ? "translate-x-5" : "translate-x-0.5"}`} />
            </button>
          </div>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/20 space-y-3">
        <h3 className="text-sm font-semibold text-red-400 flex items-center gap-2"><Shield className="w-4 h-4" />Danger Zone</h3>
        <div className="flex gap-2 flex-wrap">
          <button className="px-4 py-2 text-xs font-medium rounded-lg border border-red-400/30 text-red-400 hover:bg-red-400/10 transition-colors">Change Password</button>
          <button className="px-4 py-2 text-xs font-medium rounded-lg border border-red-400/30 text-red-400 hover:bg-red-400/10 transition-colors flex items-center gap-1.5"><LogOut className="w-3.5 h-3.5" />Sign Out All Devices</button>
          <button className="px-4 py-2 text-xs font-medium rounded-lg border border-red-500/30 text-red-500 hover:bg-red-500/10 transition-colors">Delete Account</button>
        </div>
      </div>
    </div>
  );
}

const TAB_CONTENT: Record<Tab, () => JSX.Element> = {
  overview: Overview,
  orders: Orders,
  downloads: Downloads,
  wishlist: Wishlist,
  certificates: Certificates,
  progress: LearningProgress,
  invoices: () => <div className="py-12 text-center text-muted-foreground text-sm"><FileText className="w-12 h-12 mx-auto mb-4 opacity-20" />No invoices yet. Your purchase invoices will appear here.</div>,
  settings: AccountSettings,
};

export default function AccountProfile() {
  const [tab, setTab] = useState<Tab>("overview");
  const Content = TAB_CONTENT[tab];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-black text-foreground">My Account</h1>
        <p className="text-muted-foreground">Manage your orders, downloads, and account settings.</p>
      </motion.div>

      <div className="flex gap-6 flex-col lg:flex-row">
        {/* Sidebar nav */}
        <div className="w-full lg:w-56 shrink-0">
          <nav className="space-y-1 p-3 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
            {TABS.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${tab === t.id ? "bg-primary text-white shadow-[0_0_10px_rgba(124,58,237,0.3)]" : "text-muted-foreground hover:text-foreground hover:bg-muted/40"}`}>
                <t.icon className="w-4 h-4 shrink-0" />{t.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <motion.div key={tab} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md">
            <Content />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
