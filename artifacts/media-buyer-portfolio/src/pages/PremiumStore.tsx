import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, Eye, Star, Tag, Download, BookOpen, FileText, Code2, Zap, Filter, Search, X } from "lucide-react";

type ProductCategory = "courses" | "books" | "templates" | "tools" | "prompts" | "case-studies" | "checklists" | "digital";

interface Product {
  id: string;
  title: string;
  description: string;
  category: ProductCategory;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  featured?: boolean;
  preview: boolean;
  thumbnail: string;
}

const PRODUCTS: Product[] = [
  { id: "p1",  title: "Meta Ads Mastery Course",              description: "Full course covering advanced Meta advertising strategies, audience building, creative testing, and scaling frameworks used to manage $50M+ in spend.", category: "courses",     price: 297, oldPrice: 497, rating: 4.9, reviews: 248, badge: "BESTSELLER", featured: true, preview: true,  thumbnail: "🎓" },
  { id: "p2",  title: "Google Ads Performance Blueprint",     description: "Complete Google Ads guide: Search, Shopping, PMax, Display, and YouTube — with full campaign setup, QS optimization, and bidding strategies.", category: "courses",     price: 197, oldPrice: 297, rating: 4.8, reviews: 183, badge: "NEW",        featured: true, preview: true,  thumbnail: "📊" },
  { id: "p3",  title: "TikTok Ads Scaling Guide",             description: "End-to-end TikTok advertising playbook from creative production to algorithm optimization and scaling high-ROAS campaigns.", category: "courses",     price: 147, oldPrice: 247, rating: 4.7, reviews: 95,  badge: "HOT",        featured: false, preview: true, thumbnail: "🎵" },
  { id: "p4",  title: "Performance Marketing Bible",          description: "500-page comprehensive book covering every aspect of paid media buying, attribution, creative strategy, and data-driven scaling.", category: "books",       price: 49,  oldPrice: 79,  rating: 4.9, reviews: 312, badge: "BESTSELLER", featured: true, preview: true,  thumbnail: "📚" },
  { id: "p5",  title: "E-commerce Ads Handbook",              description: "Practical guide to profitable e-commerce advertising including ROAS management, CPA targets, and product-level bid strategies.", category: "books",       price: 37,  oldPrice: 57,  rating: 4.7, reviews: 145, badge: undefined,    featured: false, preview: false, thumbnail: "🛒" },
  { id: "p6",  title: "Meta Ads Campaign Template Pack",      description: "Complete campaign structure templates for Cold, Warm, and Retargeting traffic — pre-built ad sets, budgets, and naming conventions.", category: "templates",   price: 79,  oldPrice: 129, rating: 4.8, reviews: 201, badge: "POPULAR",    featured: true, preview: true,  thumbnail: "📋" },
  { id: "p7",  title: "Performance Dashboard (Google Sheets)", description: "Automated marketing KPI dashboard with ROAS, CPA, LTV, and CAC tracking — plug in your data and get instant insights.", category: "templates",   price: 49,  oldPrice: 99,  rating: 4.9, reviews: 388, badge: "TOP RATED",  featured: true, preview: false, thumbnail: "📈" },
  { id: "p8",  title: "Creative Brief Template System",       description: "Professional creative brief templates for Meta, Google, and TikTok campaigns — streamline your creative production process.", category: "templates",   price: 29,  oldPrice: 49,  rating: 4.6, reviews: 87,  badge: undefined,    featured: false, preview: false, thumbnail: "🎨" },
  { id: "p9",  title: "ROAS Optimization Checklist",          description: "Step-by-step 47-point checklist for diagnosing and fixing underperforming campaigns. Used by 1,000+ media buyers worldwide.", category: "checklists",  price: 19,  oldPrice: 39,  rating: 4.8, reviews: 520, badge: "BESTSELLER", featured: false, preview: true,  thumbnail: "✅" },
  { id: "p10", title: "E-commerce Launch Checklist",          description: "Complete pre-launch checklist covering pixel setup, catalog configuration, audience setup, and campaign structure for new stores.", category: "checklists",  price: 17,  oldPrice: 29,  rating: 4.7, reviews: 210, badge: undefined,    featured: false, preview: true,  thumbnail: "🚀" },
  { id: "p11", title: "AI Prompts for Ad Copywriting",        description: "300+ ChatGPT/Claude prompts for generating high-converting ad copy for Meta, Google, and TikTok across 20+ niches.", category: "prompts",     price: 37,  oldPrice: 67,  rating: 4.8, reviews: 167, badge: "NEW",        featured: true, preview: true,  thumbnail: "🤖" },
  { id: "p12", title: "DTC Brand Scale Case Study Bundle",    description: "5 real case studies showing exactly how I scaled DTC brands from $10K to $1M+ in monthly ad spend with full strategy breakdown.", category: "case-studies",price: 97,  oldPrice: 197, rating: 5.0, reviews: 43,  badge: "EXCLUSIVE",  featured: true, preview: false, thumbnail: "📄" },
  { id: "p13", title: "Facebook Pixel Mastery Toolkit",       description: "Complete pixel, events, CAPI, and server-side tracking toolkit — code snippets, guides, and GTM setup for accurate attribution.", category: "tools",       price: 59,  oldPrice: 89,  rating: 4.9, reviews: 92,  badge: undefined,    featured: false, preview: false, thumbnail: "⚡" },
  { id: "p14", title: "Media Buyer Client Report Template",   description: "Professional client reporting templates for agencies — weekly, monthly, and quarterly report designs in Google Slides and Notion.", category: "templates",   price: 39,  oldPrice: 69,  rating: 4.7, reviews: 134, badge: undefined,    featured: false, preview: true,  thumbnail: "📊" },
  { id: "p15", title: "Lead Gen Mastery Playbook",            description: "Full lead generation advertising guide covering B2B and B2C lead gen on Meta and Google — from form setup to nurture sequences.", category: "books",       price: 47,  oldPrice: 77,  rating: 4.6, reviews: 78,  badge: undefined,    featured: false, preview: false, thumbnail: "🎯" },
  { id: "p16", title: "Advanced Audience Research Kit",       description: "Audience research frameworks, spreadsheets, and workbooks for building detailed buyer personas and targeting strategies.", category: "digital",     price: 29,  oldPrice: 49,  rating: 4.8, reviews: 156, badge: "POPULAR",    featured: false, preview: false, thumbnail: "🔍" },
];

const CAT_LABELS: Record<ProductCategory, string> = {
  courses: "Courses", books: "Books", templates: "Templates", tools: "Tools",
  prompts: "AI Prompts", "case-studies": "Case Studies", checklists: "Checklists", digital: "Digital Products",
};
const CAT_ICON: Record<ProductCategory, typeof BookOpen> = {
  courses: BookOpen, books: BookOpen, templates: FileText, tools: Code2,
  prompts: Zap, "case-studies": FileText, checklists: FileText, digital: Download,
};

const cart: string[] = [];

export default function PremiumStore() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ProductCategory | "all">("all");
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartItems, setCartItems] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"popular" | "price-low" | "price-high" | "rating">("popular");

  const toggleWishlist = (id: string) => setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const addToCart = (id: string) => setCartItems(prev => prev.includes(id) ? prev : [...prev, id]);

  const filteredProducts = PRODUCTS
    .filter(p => category === "all" || p.category === category)
    .filter(p => !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return b.reviews - a.reviews;
    });

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Premium Store</h1>
          <p className="text-xl text-muted-foreground mt-1">Courses, books, templates & tools to scale your marketing.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 border border-primary/20 text-sm font-medium text-primary">
            <ShoppingCart className="w-4 h-4" />{cartItems.length} items in cart
          </div>
          <a href="/checkout" className="px-5 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors shadow-[0_0_12px_rgba(124,58,237,0.4)]">
            Checkout
          </a>
        </div>
      </motion.div>

      {/* Featured */}
      <div>
        <h2 className="text-lg font-bold text-foreground mb-4">⭐ Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PRODUCTS.filter(p => p.featured).map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="relative rounded-2xl bg-gradient-to-br from-primary/10 via-card/50 to-blue-500/5 border border-primary/30 p-5 backdrop-blur-md group">
              {p.badge && <span className="absolute top-4 right-4 px-2 py-0.5 rounded-full text-xs font-bold bg-primary text-white">{p.badge}</span>}
              <div className="text-4xl mb-3">{p.thumbnail}</div>
              <h3 className="font-bold text-foreground text-sm mb-2">{p.title}</h3>
              <p className="text-xs text-muted-foreground line-clamp-2 mb-4">{p.description}</p>
              <div className="flex items-center gap-1 mb-4">
                <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-bold text-foreground">{p.rating}</span>
                <span className="text-xs text-muted-foreground">({p.reviews})</span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xl font-black text-foreground">${p.price}</span>
                  {p.oldPrice && <span className="text-sm text-muted-foreground line-through ml-2">${p.oldPrice}</span>}
                </div>
                <button onClick={() => addToCart(p.id)} className="px-4 py-2 text-xs font-medium rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors">
                  {cartItems.includes(p.id) ? "Added ✓" : "Add to Cart"}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input type="text" placeholder="Search products…" value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-border bg-card/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
        </div>
        <select value={sortBy} onChange={e => setSortBy(e.target.value as typeof sortBy)}
          className="px-3 py-2 rounded-xl border border-border bg-card/50 text-sm text-foreground focus:outline-none">
          <option value="popular">Most Popular</option>
          <option value="rating">Highest Rated</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setCategory("all")} className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${category === "all" ? "bg-primary/20 border-primary/50 text-primary" : "border-border text-muted-foreground bg-card/30 hover:border-primary/30"}`}>
          All ({PRODUCTS.length})
        </button>
        {(Object.keys(CAT_LABELS) as ProductCategory[]).map(cat => {
          const count = PRODUCTS.filter(p => p.category === cat).length;
          if (!count) return null;
          const Icon = CAT_ICON[cat];
          return (
            <button key={cat} onClick={() => setCategory(cat)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${category === cat ? "bg-primary/20 border-primary/50 text-primary" : "border-border text-muted-foreground bg-card/30 hover:border-primary/30"}`}>
              <Icon className="w-3 h-3" />{CAT_LABELS[cat]} ({count})
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredProducts.map((p, i) => (
          <motion.div key={p.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.03 }}
            className="relative rounded-2xl bg-card/50 border border-border p-5 backdrop-blur-md hover:border-primary/40 transition-all group">
            {p.badge && (
              <span className={`absolute top-3 right-3 px-2 py-0.5 rounded-full text-xs font-bold ${p.badge === "BESTSELLER" ? "bg-yellow-400/20 text-yellow-400" : p.badge === "NEW" ? "bg-green-400/20 text-green-400" : p.badge === "EXCLUSIVE" ? "bg-purple-400/20 text-purple-400" : "bg-blue-400/20 text-blue-400"}`}>
                {p.badge}
              </span>
            )}
            <button onClick={() => toggleWishlist(p.id)} className="absolute top-3 left-3 p-1.5 rounded-lg bg-card/80 border border-border opacity-0 group-hover:opacity-100 transition-opacity hover:border-pink-400/50">
              <Heart className={`w-3.5 h-3.5 ${wishlist.includes(p.id) ? "fill-pink-400 text-pink-400" : "text-muted-foreground"}`} />
            </button>
            <div className="text-3xl mb-3">{p.thumbnail}</div>
            <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs border border-border bg-muted/20 text-muted-foreground mb-2">
              {CAT_LABELS[p.category]}
            </div>
            <h3 className="font-bold text-foreground text-sm mb-2 leading-tight">{p.title}</h3>
            <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{p.description}</p>
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, j) => <Star key={j} className={`w-3 h-3 ${j < Math.floor(p.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"}`} />)}
              <span className="text-xs text-muted-foreground ml-1">({p.reviews})</span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <div>
                <span className="text-lg font-black text-foreground">${p.price}</span>
                {p.oldPrice && <span className="text-xs text-muted-foreground line-through ml-1.5">${p.oldPrice}</span>}
                {p.oldPrice && <span className="text-xs text-green-400 ml-1">{Math.round((1 - p.price / p.oldPrice) * 100)}% off</span>}
              </div>
              <div className="flex gap-1.5">
                {p.preview && <button className="p-1.5 rounded-lg border border-border hover:border-primary/40 text-muted-foreground hover:text-primary transition-colors"><Eye className="w-3.5 h-3.5" /></button>}
                <button onClick={() => addToCart(p.id)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${cartItems.includes(p.id) ? "bg-green-500/20 text-green-400 border border-green-500/30" : "bg-primary text-white hover:bg-primary/90"}`}>
                  {cartItems.includes(p.id) ? "✓ Added" : "Buy"}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
