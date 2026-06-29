import { useState } from "react";
import { motion } from "framer-motion";
import { Library, Search, BookMarked, Download, Globe, Star, Bookmark, Heart, BookOpen, Filter, ChevronRight } from "lucide-react";

const categories = [
  "All", "Media Buying", "Marketing", "Advertising", "Business", "Psychology",
  "Copywriting", "Analytics", "SEO", "Tracking", "AI", "Sales", "Entrepreneurship",
  "Productivity",
];

type Book = {
  id: number; title: string; author: string; category: string;
  pages: number; language: string; rating: number; description: string;
  gradient: string; progress: number; year: number;
};

const books: Book[] = [
  { id: 1, title: "Breakthrough Advertising", author: "Eugene Schwartz", category: "Copywriting", pages: 238, language: "English", rating: 4.9, description: "The definitive guide to understanding mass desire and writing copy that truly moves people to action.", gradient: "from-amber-600 to-orange-700", progress: 80, year: 1966 },
  { id: 2, title: "Influence: The Psychology of Persuasion", author: "Robert Cialdini", category: "Psychology", pages: 336, language: "English", rating: 4.8, description: "Six universal principles of persuasion that drive human behavior and decision-making.", gradient: "from-blue-600 to-cyan-700", progress: 100, year: 1984 },
  { id: 3, title: "$100M Offers", author: "Alex Hormozi", category: "Sales", pages: 218, language: "English", rating: 4.9, description: "How to make offers so good people feel stupid saying no. Grand Slams and pricing psychology.", gradient: "from-green-600 to-emerald-700", progress: 60, year: 2021 },
  { id: 4, title: "Building a Story Brand", author: "Donald Miller", category: "Marketing", pages: 240, language: "English", rating: 4.7, description: "Clarify your message so customers will listen. The 7-part StoryBrand framework for marketing.", gradient: "from-purple-600 to-violet-700", progress: 0, year: 2017 },
  { id: 5, title: "Hacking Growth", author: "Sean Ellis", category: "Advertising", pages: 320, language: "English", rating: 4.6, description: "How the world's fastest-growing companies drive breakout success with growth hacking.", gradient: "from-red-600 to-rose-700", progress: 35, year: 2017 },
  { id: 6, title: "Thinking, Fast and Slow", author: "Daniel Kahneman", category: "Psychology", pages: 499, language: "English", rating: 4.8, description: "Two systems of thinking and how cognitive biases shape the decisions of buyers and advertisers.", gradient: "from-sky-600 to-blue-700", progress: 0, year: 2011 },
  { id: 7, title: "The Art of the Click", author: "Glenn Fisher", category: "Copywriting", pages: 256, language: "English", rating: 4.7, description: "How to harness the power of direct response copywriting and make your words sell.", gradient: "from-pink-600 to-rose-700", progress: 100, year: 2018 },
  { id: 8, title: "Zero to One", author: "Peter Thiel", category: "Entrepreneurship", pages: 224, language: "English", rating: 4.7, description: "Notes on startups and how to build the future. Monopoly theory and creating new value.", gradient: "from-teal-600 to-cyan-700", progress: 45, year: 2014 },
  { id: 9, title: "Scientific Advertising", author: "Claude Hopkins", category: "Advertising", pages: 96, language: "English", rating: 4.8, description: "The original performance marketing playbook. Testing, tracking, and accountability in ads.", gradient: "from-indigo-600 to-blue-700", progress: 100, year: 1923 },
  { id: 10, title: "Deep Work", author: "Cal Newport", category: "Productivity", pages: 304, language: "English", rating: 4.7, description: "Rules for focused success in a distracted world. How to produce elite work in less time.", gradient: "from-gray-600 to-slate-700", progress: 70, year: 2016 },
  { id: 11, title: "Contagious", author: "Jonah Berger", category: "Marketing", pages: 256, language: "English", rating: 4.6, description: "Why things catch on. The science of social transmission and viral marketing principles.", gradient: "from-yellow-600 to-amber-700", progress: 20, year: 2013 },
  { id: 12, title: "The Lean Startup", author: "Eric Ries", category: "Business", pages: 336, language: "English", rating: 4.6, description: "Build-measure-learn loops, minimum viable products, and validated learning for businesses.", gradient: "from-lime-600 to-green-700", progress: 0, year: 2011 },
];

const ITEMS = 8;

export default function DigitalLibrary() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [bookmarked, setBookmarked] = useState<number[]>([1, 3]);
  const [favorited, setFavorited] = useState<number[]>([2]);
  const [page, setPage] = useState(1);

  const filtered = books.filter(b =>
    (category === "All" || b.category === category) &&
    (b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase()))
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS));
  const paged = filtered.slice((page - 1) * ITEMS, page * ITEMS);

  const toggle = (id: number, list: number[], set: (v: number[]) => void) =>
    set(list.includes(id) ? list.filter(x => x !== id) : [...list, id]);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20">
            <Library className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground">Digital Library</h1>
            <p className="text-muted-foreground">Curated books & resources for elite marketers</p>
          </div>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-4 gap-3">
          {[{ label: "Books", val: `${books.length}` }, { label: "Read", val: `${books.filter(b => b.progress === 100).length}` }, { label: "Reading", val: `${books.filter(b => b.progress > 0 && b.progress < 100).length}` }, { label: "To Read", val: `${books.filter(b => b.progress === 0).length}` }].map(s => (
            <div key={s.label} className="p-3 rounded-xl bg-card/50 border border-border text-center">
              <div className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">{s.val}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-3">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search books, authors, topics..."
            className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-card/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:shadow-[0_0_0_3px_rgba(124,58,237,0.15)] transition-all text-sm" />
        </div>
        <div className="flex gap-2 flex-wrap items-center">
          <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
          {categories.map(cat => (
            <button key={cat} onClick={() => { setCategory(cat); setPage(1); }}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${category === cat ? "bg-primary/20 text-primary border-primary/40" : "bg-card/30 text-muted-foreground border-border hover:border-primary/30 hover:text-foreground"}`}>
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Bookshelf Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
        {paged.map((book, i) => (
          <motion.div key={book.id}
            initial={{ opacity: 0, y: 24, rotateY: -15 }} animate={{ opacity: 1, y: 0, rotateY: 0 }} transition={{ delay: i * 0.07 }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="group flex flex-col rounded-2xl bg-card/50 border border-border backdrop-blur-md overflow-hidden hover:shadow-[0_0_20px_rgba(124,58,237,0.2)] transition-all duration-300 cursor-pointer"
          >
            {/* Book Cover */}
            <div className={`h-44 bg-gradient-to-br ${book.gradient} flex flex-col items-center justify-center relative p-4`}>
              <BookOpen className="w-10 h-10 text-white/30 mb-2" />
              <p className="text-white/90 font-bold text-xs text-center leading-snug line-clamp-3">{book.title}</p>
              <div className="absolute top-2 right-2 flex gap-1">
                <button onClick={e => { e.stopPropagation(); toggle(book.id, bookmarked, setBookmarked); }}
                  className={`p-1.5 rounded-lg backdrop-blur-sm transition-colors ${bookmarked.includes(book.id) ? "bg-white/30 text-white" : "bg-black/20 text-white/60 hover:bg-white/20"}`}>
                  <Bookmark className="w-3 h-3" fill={bookmarked.includes(book.id) ? "currentColor" : "none"} />
                </button>
                <button onClick={e => { e.stopPropagation(); toggle(book.id, favorited, setFavorited); }}
                  className={`p-1.5 rounded-lg backdrop-blur-sm transition-colors ${favorited.includes(book.id) ? "bg-red-500/60 text-white" : "bg-black/20 text-white/60 hover:bg-white/20"}`}>
                  <Heart className="w-3 h-3" fill={favorited.includes(book.id) ? "currentColor" : "none"} />
                </button>
              </div>
              {book.progress === 100 && (
                <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-500/30 text-green-300 border border-green-400/30">✓ Read</div>
              )}
            </div>

            {/* Info */}
            <div className="p-3 flex flex-col gap-2 flex-1">
              <h3 className="font-bold text-foreground text-xs leading-snug line-clamp-2">{book.title}</h3>
              <p className="text-xs text-primary font-medium">{book.author}</p>
              <p className="text-[10px] text-muted-foreground line-clamp-2">{book.description}</p>
              <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />{book.rating}</span>
                <span>{book.pages} pages</span>
                <span>{book.year}</span>
              </div>
              <span className="inline-block px-2 py-0.5 rounded-full text-[10px] bg-primary/10 text-primary border border-primary/20 w-fit">{book.category}</span>
              {book.progress > 0 && book.progress < 100 && (
                <div className="space-y-1">
                  <div className="h-1 rounded-full bg-border overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${book.progress}%` }} transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-gradient-to-r from-primary to-blue-500 rounded-full" />
                  </div>
                  <p className="text-[10px] text-muted-foreground text-right">{book.progress}%</p>
                </div>
              )}
              <div className="flex gap-1.5 mt-auto pt-1">
                <button className="flex-1 flex items-center justify-center gap-1 bg-primary text-primary-foreground py-1.5 rounded-lg text-[10px] font-medium hover:bg-primary/90 transition-colors">
                  <BookMarked className="w-3 h-3" /> Read
                </button>
                <button className="p-1.5 bg-secondary border border-border rounded-lg hover:bg-secondary/80 transition-colors">
                  <Download className="w-3 h-3 text-muted-foreground" />
                </button>
                <button className="p-1.5 bg-secondary border border-border rounded-lg hover:bg-secondary/80 transition-colors">
                  <Globe className="w-3 h-3 text-muted-foreground" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pagination */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex items-center justify-center gap-2">
        <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
          className="px-4 py-2 rounded-lg bg-card/50 border border-border text-sm text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed transition-all">
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
          <button key={p} onClick={() => setPage(p)}
            className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${page === p ? "bg-primary text-primary-foreground" : "bg-card/50 border border-border text-muted-foreground hover:text-foreground"}`}>
            {p}
          </button>
        ))}
        <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}
          className="px-4 py-2 rounded-lg bg-card/50 border border-border text-sm text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed transition-all">
          Next <ChevronRight className="inline w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
}
