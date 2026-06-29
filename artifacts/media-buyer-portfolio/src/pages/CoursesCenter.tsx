import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Search, Star, Clock, Users, Play, Bookmark, Heart, ChevronRight, Filter, BarChart2, Zap } from "lucide-react";

const categories = [
  "All", "Meta Ads", "Google Ads", "TikTok Ads", "Snapchat Ads", "Media Buying",
  "Marketing Psychology", "Creative Strategy", "Landing Pages", "Funnels",
  "Analytics", "Google Analytics 4", "Google Tag Manager", "Meta Pixel",
  "Conversions API", "Server Side Tracking", "Copywriting", "Scaling",
  "AI For Marketing", "Email Marketing", "SEO", "Responsive Design",
];

const difficulties = ["All Levels", "Beginner", "Intermediate", "Advanced"];
const sortOptions = ["Most Popular", "Highest Rated", "Newest", "Most Students"];

type Course = {
  id: number; title: string; instructor: string; category: string;
  duration: string; lessons: number; difficulty: "Beginner" | "Intermediate" | "Advanced";
  rating: number; students: number; progress: number; description: string;
  gradient: string;
};

const courses: Course[] = [
  { id: 1, title: "Meta Ads Mastery: From Zero to 8-Figure ROAS", instructor: "Hossam Mohamed", category: "Meta Ads", duration: "18h 30m", lessons: 124, difficulty: "Advanced", rating: 4.9, students: 12400, progress: 75, description: "Complete guide to Meta advertising: audience research, creative testing, scaling strategies, and advanced optimization techniques.", gradient: "from-blue-600 to-indigo-600" },
  { id: 2, title: "Google Ads Performance Max Deep Dive", instructor: "Hossam Mohamed", category: "Google Ads", duration: "12h 15m", lessons: 87, difficulty: "Intermediate", rating: 4.8, students: 8900, progress: 40, description: "Master Performance Max campaigns, Shopping ads, and search intent targeting for maximum ROI.", gradient: "from-green-500 to-emerald-600" },
  { id: 3, title: "TikTok Ads: Creative-First Strategy", instructor: "Hossam Mohamed", category: "TikTok Ads", duration: "8h 45m", lessons: 62, difficulty: "Beginner", rating: 4.7, students: 15200, progress: 0, description: "Viral creative frameworks, audience building, and scaling TikTok campaigns profitably.", gradient: "from-pink-500 to-rose-600" },
  { id: 4, title: "Server-Side Tracking Masterclass", instructor: "Hossam Mohamed", category: "Server Side Tracking", duration: "10h 20m", lessons: 73, difficulty: "Advanced", rating: 4.9, students: 4300, progress: 20, description: "iOS 14+ tracking solutions, Conversions API, GTM Server Side, and first-party data strategies.", gradient: "from-purple-600 to-violet-700" },
  { id: 5, title: "Funnel Architecture for E-Commerce", instructor: "Hossam Mohamed", category: "Funnels", duration: "14h 10m", lessons: 98, difficulty: "Intermediate", rating: 4.8, students: 7600, progress: 0, description: "Build high-converting funnels from awareness to purchase. A/B testing, upsells, and retention.", gradient: "from-orange-500 to-amber-600" },
  { id: 6, title: "GA4 & Analytics for Media Buyers", instructor: "Hossam Mohamed", category: "Google Analytics 4", duration: "9h 30m", lessons: 68, difficulty: "Intermediate", rating: 4.7, students: 6100, progress: 60, description: "GA4 setup, custom reports, attribution modeling, and connecting analytics to media performance.", gradient: "from-cyan-500 to-teal-600" },
  { id: 7, title: "Copywriting that Converts Clicks to Cash", instructor: "Hossam Mohamed", category: "Copywriting", duration: "7h 15m", lessons: 52, difficulty: "Beginner", rating: 4.8, students: 18900, progress: 100, description: "Headlines, hooks, ad copy frameworks, and psychological triggers that drive conversions.", gradient: "from-red-500 to-rose-600" },
  { id: 8, title: "AI-Powered Marketing: ChatGPT + Midjourney", instructor: "Hossam Mohamed", category: "AI For Marketing", duration: "11h 45m", lessons: 84, difficulty: "Intermediate", rating: 4.9, students: 21300, progress: 10, description: "Automate creative production, audience research, and campaign analysis using AI tools.", gradient: "from-violet-500 to-purple-700" },
];

const diffColor: Record<string, string> = {
  Beginner: "text-green-400 bg-green-400/10 border-green-400/30",
  Intermediate: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
  Advanced: "text-red-400 bg-red-400/10 border-red-400/30",
};

const ITEMS_PER_PAGE = 6;

export default function CoursesCenter() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All Levels");
  const [sort, setSort] = useState("Most Popular");
  const [bookmarked, setBookmarked] = useState<number[]>([]);
  const [favorited, setFavorited] = useState<number[]>([]);
  const [page, setPage] = useState(1);

  const filtered = courses.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.category.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || c.category === category;
    const matchDiff = difficulty === "All Levels" || c.difficulty === difficulty;
    return matchSearch && matchCat && matchDiff;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paged = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const toggle = (id: number, list: number[], setList: (v: number[]) => void) =>
    setList(list.includes(id) ? list.filter(x => x !== id) : [...list, id]);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20">
            <GraduationCap className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground">Courses Center</h1>
            <p className="text-muted-foreground">Premium marketing education to scale your skills</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[{ icon: GraduationCap, label: "Courses", val: `${courses.length}+`, color: "text-primary" }, { icon: Users, label: "Students", val: "95K+", color: "text-blue-400" }, { icon: Star, label: "Avg Rating", val: "4.8", color: "text-yellow-400" }].map(s => (
            <div key={s.label} className="p-4 rounded-xl bg-card/50 border border-border backdrop-blur-md text-center">
              <s.icon className={`w-5 h-5 mx-auto mb-1 ${s.color}`} />
              <div className={`text-xl font-bold ${s.color}`}>{s.val}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Search + Filters */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search courses, topics, skills..."
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-card/50 border border-border backdrop-blur-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:shadow-[0_0_0_3px_rgba(124,58,237,0.15)] transition-all"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-medium">DIFFICULTY:</span>
          </div>
          {difficulties.map(d => (
            <button key={d} onClick={() => { setDifficulty(d); setPage(1); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${difficulty === d ? "bg-primary text-primary-foreground border-primary" : "bg-card/50 text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"}`}>
              {d}
            </button>
          ))}
          <select value={sort} onChange={e => setSort(e.target.value)}
            className="ml-auto px-3 py-1.5 rounded-lg text-xs bg-card/50 border border-border text-foreground focus:outline-none">
            {sortOptions.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        {/* Category chips */}
        <div className="flex gap-2 flex-wrap">
          {categories.slice(0, 10).map(cat => (
            <button key={cat} onClick={() => { setCategory(cat); setPage(1); }}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${category === cat ? "bg-primary/20 text-primary border-primary/40" : "bg-card/30 text-muted-foreground border-border hover:border-primary/30 hover:text-foreground"}`}>
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paged.map((course, i) => (
          <motion.div key={course.id}
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            whileHover={{ y: -4 }}
            className="group flex flex-col rounded-2xl bg-card/50 border border-border backdrop-blur-md overflow-hidden hover:shadow-[0_0_20px_rgba(124,58,237,0.2)] transition-all duration-300"
          >
            {/* Thumbnail */}
            <div className={`h-36 bg-gradient-to-br ${course.gradient} flex items-center justify-center relative overflow-hidden`}>
              <GraduationCap className="w-16 h-16 text-white/30" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium border border-white/30 hover:bg-white/30 transition-colors">
                  <Play className="w-4 h-4" /> Preview
                </button>
              </div>
              <span className={`absolute top-3 right-3 px-2 py-0.5 rounded-full text-xs font-medium border ${diffColor[course.difficulty]}`}>
                {course.difficulty}
              </span>
              {course.progress === 100 && (
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-xs font-medium bg-green-500/20 text-green-400 border border-green-400/30">✓ Completed</span>
              )}
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 p-5 gap-3">
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">{course.category}</span>
                <div className="flex gap-1.5">
                  <button onClick={() => toggle(course.id, bookmarked, setBookmarked)} className={`p-1.5 rounded-lg transition-colors ${bookmarked.includes(course.id) ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-primary"}`}>
                    <Bookmark className="w-4 h-4" fill={bookmarked.includes(course.id) ? "currentColor" : "none"} />
                  </button>
                  <button onClick={() => toggle(course.id, favorited, setFavorited)} className={`p-1.5 rounded-lg transition-colors ${favorited.includes(course.id) ? "text-red-400 bg-red-400/10" : "text-muted-foreground hover:text-red-400"}`}>
                    <Heart className="w-4 h-4" fill={favorited.includes(course.id) ? "currentColor" : "none"} />
                  </button>
                </div>
              </div>

              <h3 className="font-bold text-foreground text-sm leading-snug line-clamp-2">{course.title}</h3>
              <p className="text-xs text-muted-foreground line-clamp-2">{course.description}</p>
              <p className="text-xs text-muted-foreground">by <span className="text-primary font-medium">{course.instructor}</span></p>

              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                <span className="text-sm font-bold text-yellow-400">{course.rating}</span>
                <span className="text-xs text-muted-foreground">({course.students.toLocaleString()} students)</span>
              </div>

              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
                <span className="flex items-center gap-1"><BarChart2 className="w-3.5 h-3.5" /> {course.lessons} lessons</span>
              </div>

              {/* Progress Bar */}
              {course.progress > 0 && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{course.progress === 100 ? "Completed" : "In Progress"}</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-border overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${course.progress}%` }} transition={{ duration: 1, delay: 0.3 }}
                      className="h-full rounded-full bg-gradient-to-r from-primary to-blue-500" />
                  </div>
                </div>
              )}

              <div className="flex gap-2 mt-auto pt-2">
                {course.progress > 0 && course.progress < 100 ? (
                  <button className="flex-1 flex items-center justify-center gap-1.5 bg-primary text-primary-foreground px-3 py-2 rounded-lg text-xs font-medium hover:bg-primary/90 transition-colors">
                    <Play className="w-3.5 h-3.5" /> Continue
                  </button>
                ) : (
                  <button className="flex-1 flex items-center justify-center gap-1.5 bg-primary text-primary-foreground px-3 py-2 rounded-lg text-xs font-medium hover:bg-primary/90 transition-colors">
                    <Play className="w-3.5 h-3.5" /> {course.progress === 100 ? "Rewatch" : "Start"}
                  </button>
                )}
                <button className="flex items-center justify-center gap-1.5 bg-secondary border border-border px-3 py-2 rounded-lg text-xs font-medium text-foreground hover:bg-secondary/80 transition-colors">
                  <Zap className="w-3.5 h-3.5" /> Enroll
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pagination */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex items-center justify-center gap-2">
        <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
          className="px-4 py-2 rounded-lg bg-card/50 border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
          <button key={p} onClick={() => setPage(p)}
            className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${page === p ? "bg-primary text-primary-foreground" : "bg-card/50 border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"}`}>
            {p}
          </button>
        ))}
        <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}
          className="px-4 py-2 rounded-lg bg-card/50 border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
          Next <ChevronRight className="inline w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
}
