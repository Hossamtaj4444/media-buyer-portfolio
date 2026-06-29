import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, Search, Bookmark, Heart, ExternalLink, Sparkles, Cpu, Brain, Wand2, Code2, Filter } from "lucide-react";
import { SiGoogle, SiMeta, SiCanva, SiOpenai } from "react-icons/si";

type Tool = {
  id: number; name: string; description: string; category: string;
  useCases: string[]; pros: string[]; website: string; gradient: string;
  icon: React.ElementType; iconColor: string; badge?: string;
};

const tools: Tool[] = [
  {
    id: 1, name: "ChatGPT", description: "OpenAI's flagship conversational AI for content creation, research, copywriting, strategy, and automation.",
    category: "AI Assistant", useCases: ["Ad Copywriting", "Content Strategy", "Research", "Automation"],
    pros: ["Versatile", "Fast", "API Available", "Plugins"], website: "https://chatgpt.com",
    gradient: "from-[#10a37f] to-[#0d8c6d]", icon: SiOpenai, iconColor: "#10a37f", badge: "Most Popular",
  },
  {
    id: 2, name: "Claude", description: "Anthropic's AI assistant with massive context window — ideal for long-form documents and nuanced analysis.",
    category: "AI Assistant", useCases: ["Long-form Analysis", "Document Review", "Code Review", "Strategy"],
    pros: ["200K context", "Thoughtful", "Safe", "Code-friendly"], website: "https://claude.ai",
    gradient: "from-[#d97706] to-[#b45309]", icon: Sparkles, iconColor: "#d97706",
  },
  {
    id: 3, name: "Google Gemini", description: "Google's multimodal AI deeply integrated with workspace tools, Search, and YouTube — great for marketing research.",
    category: "AI Assistant", useCases: ["Market Research", "Trend Analysis", "Content", "Data"],
    pros: ["Google Integration", "Real-time Search", "Multimodal", "Free tier"], website: "https://gemini.google.com",
    gradient: "from-[#4285F4] to-[#0F9D58]", icon: SiGoogle, iconColor: "#4285F4",
  },
  {
    id: 4, name: "Perplexity", description: "AI-powered answer engine that combines search with real-time web results — perfect for current data and research.",
    category: "Research", useCases: ["Real-time Research", "Competitor Analysis", "Trend Tracking", "Fact-checking"],
    pros: ["Real-time data", "Source citations", "Fast", "Free tier"], website: "https://perplexity.ai",
    gradient: "from-[#20b2aa] to-[#0891b2]", icon: Search, iconColor: "#20b2aa",
  },
  {
    id: 5, name: "Cursor AI", description: "AI-first code editor built on VS Code. Perfect for building marketing tools, scripts, tracking solutions, and automation.",
    category: "Development", useCases: ["Code Generation", "Tracking Setup", "Script Automation", "API Integration"],
    pros: ["GPT-4 built-in", "Codebase-aware", "Fast", "VS Code base"], website: "https://cursor.sh",
    gradient: "from-[#7c3aed] to-[#4c1d95]", icon: Code2, iconColor: "#7c3aed", badge: "Dev Essential",
  },
  {
    id: 6, name: "v0 by Vercel", description: "Generate full React/UI components from text prompts. Instantly prototype landing pages, dashboards, and tools.",
    category: "Development", useCases: ["UI Prototyping", "Landing Pages", "Dashboard Design", "Component Gen"],
    pros: ["Instant UI", "React-ready", "Tailwind", "Copy-paste"], website: "https://v0.dev",
    gradient: "from-[#1a1a1a] to-[#404040]", icon: Wand2, iconColor: "#ffffff",
  },
  {
    id: 7, name: "Midjourney", description: "Industry-leading AI image generation for ad creatives, social media visuals, branding, and campaign assets.",
    category: "Creative", useCases: ["Ad Creatives", "Product Images", "Brand Visuals", "Social Media"],
    pros: ["Best quality", "Highly detailed", "Style control", "Commercial use"], website: "https://midjourney.com",
    gradient: "from-[#e91e8c] to-[#a01060]", icon: Sparkles, iconColor: "#e91e8c", badge: "Creative Best",
  },
  {
    id: 8, name: "Canva AI", description: "AI-powered design suite with Magic Design, text-to-image, background removal, and auto-generated ad templates.",
    category: "Creative", useCases: ["Ad Templates", "Social Posts", "Presentations", "Video Edits"],
    pros: ["No design skills", "Fast", "Team collab", "Brand kits"], website: "https://canva.com",
    gradient: "from-[#00C4CC] to-[#0097A7]", icon: SiCanva, iconColor: "#00C4CC",
  },
  {
    id: 9, name: "Meta AI", description: "Meta's built-in AI assistant across WhatsApp, Instagram, Facebook, and Messenger — plus ad optimization insights.",
    category: "Marketing", useCases: ["Ad Insights", "Audience Research", "Content Creation", "Campaign Ideas"],
    pros: ["Platform native", "Ad integration", "Real-time", "Free"], website: "https://ai.meta.com",
    gradient: "from-[#1877F2] to-[#0d5fcc]", icon: SiMeta, iconColor: "#1877F2",
  },
  {
    id: 10, name: "Google AI Studio", description: "Google's developer playground for Gemini — build custom AI tools, prompts, and integrations for marketing workflows.",
    category: "Development", useCases: ["Custom Prompts", "API Prototyping", "Workflow Build", "Testing"],
    pros: ["Gemini API", "Free quota", "Multimodal", "Low code"], website: "https://aistudio.google.com",
    gradient: "from-[#34a853] to-[#1a7a35]", icon: SiGoogle, iconColor: "#34a853",
  },
  {
    id: 11, name: "NotebookLM", description: "Google's AI-powered research notebook. Upload documents and get instant summaries, Q&A, and insights from your sources.",
    category: "Research", useCases: ["Document Analysis", "Research Summaries", "Podcast Gen", "Study Notes"],
    pros: ["Source-grounded", "Audio summaries", "Shareable", "Free"], website: "https://notebooklm.google.com",
    gradient: "from-[#8b5cf6] to-[#6d28d9]", icon: Brain, iconColor: "#8b5cf6",
  },
];

const categories = ["All", "AI Assistant", "Creative", "Development", "Research", "Marketing"];

export default function AITools() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [bookmarked, setBookmarked] = useState<number[]>([1, 7]);
  const [favorited, setFavorited] = useState<number[]>([1, 5]);

  const filtered = tools.filter(t =>
    (category === "All" || t.category === category) &&
    (t.name.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase()))
  );

  const toggle = (id: number, list: number[], set: (v: number[]) => void) =>
    set(list.includes(id) ? list.filter(x => x !== id) : [...list, id]);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20">
            <Bot className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground">AI Tools</h1>
            <p className="text-muted-foreground">The AI stack powering modern performance marketing</p>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {[{ label: "Tools", val: `${tools.length}` }, { label: "Categories", val: `${categories.length - 1}` }, { label: "Saved", val: `${bookmarked.length}` }, { label: "Favorites", val: `${favorited.length}` }].map(s => (
            <div key={s.label} className="p-3 rounded-xl bg-card/50 border border-border text-center">
              <div className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">{s.val}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Search + Filter */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-3">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search AI tools..."
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-card/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:shadow-[0_0_0_3px_rgba(124,58,237,0.15)] transition-all" />
        </div>
        <div className="flex gap-2 flex-wrap items-center">
          <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
          {categories.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${category === cat ? "bg-primary/20 text-primary border-primary/40" : "bg-card/30 text-muted-foreground border-border hover:border-primary/30 hover:text-foreground"}`}>
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((tool, i) => {
          const Icon = tool.icon;
          return (
            <motion.div key={tool.id}
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              whileHover={{ y: -5 }}
              className="group flex flex-col p-6 rounded-2xl bg-card/50 border border-border backdrop-blur-md hover:shadow-[0_0_24px_rgba(124,58,237,0.2)] transition-all duration-300 relative overflow-hidden"
            >
              {/* Gradient accent */}
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${tool.gradient} opacity-70 group-hover:opacity-100 transition-opacity`} />

              {/* Top row */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center shadow-md`}>
                    <Icon className="w-6 h-6 text-white" style={{ color: 'white' }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-foreground">{tool.name}</h3>
                      {tool.badge && <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/20 text-primary border border-primary/30">{tool.badge}</span>}
                    </div>
                    <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full bg-secondary border border-border">{tool.category}</span>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <button onClick={() => toggle(tool.id, bookmarked, setBookmarked)} className={`p-1.5 rounded-lg transition-colors ${bookmarked.includes(tool.id) ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-primary"}`}>
                    <Bookmark className="w-4 h-4" fill={bookmarked.includes(tool.id) ? "currentColor" : "none"} />
                  </button>
                  <button onClick={() => toggle(tool.id, favorited, setFavorited)} className={`p-1.5 rounded-lg transition-colors ${favorited.includes(tool.id) ? "text-red-400 bg-red-400/10" : "text-muted-foreground hover:text-red-400"}`}>
                    <Heart className="w-4 h-4" fill={favorited.includes(tool.id) ? "currentColor" : "none"} />
                  </button>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{tool.description}</p>

              {/* Use Cases */}
              <div className="mb-3">
                <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2">Use Cases</p>
                <div className="flex flex-wrap gap-1.5">
                  {tool.useCases.map(uc => (
                    <span key={uc} className="px-2 py-0.5 rounded-full text-xs bg-primary/10 text-primary border border-primary/20">{uc}</span>
                  ))}
                </div>
              </div>

              {/* Pros */}
              <div className="mb-4">
                <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2">Pros</p>
                <div className="flex flex-wrap gap-1.5">
                  {tool.pros.map(pro => (
                    <span key={pro} className="flex items-center gap-1 text-xs text-green-400">
                      <span className="w-1 h-1 rounded-full bg-green-400" />{pro}
                    </span>
                  ))}
                </div>
              </div>

              <a href={tool.website} target="_blank" rel="noopener noreferrer"
                className="mt-auto flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-blue-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity shadow-md">
                <ExternalLink className="w-4 h-4" /> Open {tool.name}
              </a>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
