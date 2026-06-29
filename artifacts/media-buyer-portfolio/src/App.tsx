import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Link, useLocation } from "wouter";
import { 
  Home as HomeIcon, User, Code2, Briefcase, FolderOpen, 
  BarChart3, LayoutDashboard, Search, PieChart, 
  Target, MessageSquare, Award, BookOpen, 
  Calculator, Mail, FileText, Menu, X, Share2,
  GraduationCap, Library, Layers, Bot, BadgeCheck, FlaskConical,
  ShoppingBag, DollarSign, ShoppingCart, LogIn, UserPlus, Settings, Shield
} from "lucide-react";
import { useState, lazy, Suspense } from "react";
import siteConfig from "@/config/site-config";
import { LanguageProvider } from "@/contexts/LanguageContext";

// Pages — lazy-loaded for code splitting & performance
const Home               = lazy(() => import("@/pages/Home"));
const About              = lazy(() => import("@/pages/About"));
const Skills             = lazy(() => import("@/pages/Skills"));
const Services           = lazy(() => import("@/pages/Services"));
const Portfolio          = lazy(() => import("@/pages/Portfolio"));
const Analytics          = lazy(() => import("@/pages/Analytics"));
const MetaAds            = lazy(() => import("@/pages/MetaAds"));
const GoogleAds          = lazy(() => import("@/pages/GoogleAds"));
const KPI                = lazy(() => import("@/pages/KPI"));
const Tracking           = lazy(() => import("@/pages/Tracking"));
const Testimonials       = lazy(() => import("@/pages/Testimonials"));
const Certifications     = lazy(() => import("@/pages/Certifications"));
const Blog               = lazy(() => import("@/pages/Blog"));
const Tools              = lazy(() => import("@/pages/Tools"));
const Contact            = lazy(() => import("@/pages/Contact"));
const Resume             = lazy(() => import("@/pages/Resume"));
const SocialHub          = lazy(() => import("@/pages/SocialHub"));
const CoursesCenter      = lazy(() => import("@/pages/CoursesCenter"));
const DigitalLibrary     = lazy(() => import("@/pages/DigitalLibrary"));
const LearningHub        = lazy(() => import("@/pages/LearningHub"));
const AITools            = lazy(() => import("@/pages/AITools"));
const CertificationTracker = lazy(() => import("@/pages/CertificationTracker"));
const MarketingToolsLab  = lazy(() => import("@/pages/MarketingToolsLab"));
const Calculators        = lazy(() => import("@/pages/Calculators"));
const PremiumStore       = lazy(() => import("@/pages/PremiumStore"));
const Pricing            = lazy(() => import("@/pages/Pricing"));
const Checkout           = lazy(() => import("@/pages/Checkout"));
const Login              = lazy(() => import("@/pages/auth/Login"));
const Register           = lazy(() => import("@/pages/auth/Register"));
const ForgotPassword     = lazy(() => import("@/pages/auth/ForgotPassword"));
const AccountProfile     = lazy(() => import("@/pages/account/AccountProfile"));
const Admin              = lazy(() => import("@/pages/Admin"));

const queryClient = new QueryClient();

function Sidebar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: "Home", icon: HomeIcon },
    { href: "/about", label: "About Me", icon: User },
    { href: "/skills", label: "Skills", icon: Code2 },
    { href: "/services", label: "Services", icon: Briefcase },
    { href: "/portfolio", label: "Portfolio", icon: FolderOpen },
    { href: "/analytics", label: "Analytics", icon: BarChart3 },
    { href: "/meta-ads", label: "Meta Ads", icon: LayoutDashboard },
    { href: "/google-ads", label: "Google Ads", icon: Search },
    { href: "/kpi", label: "KPIs", icon: PieChart },
    { href: "/tracking", label: "Tracking", icon: Target },
    { href: "/testimonials", label: "Testimonials", icon: MessageSquare },
    { href: "/certifications", label: "Certifications", icon: Award },
    { href: "/blog", label: "Blog", icon: BookOpen },
    { href: "/tools", label: "Tools", icon: Calculator },
    { href: "/contact", label: "Contact", icon: Mail },
    { href: "/resume", label: "Resume", icon: FileText },
    { href: "/social", label: "Social Hub", icon: Share2 },
    { href: "/courses", label: "Courses Center", icon: GraduationCap },
    { href: "/library", label: "Digital Library", icon: Library },
    { href: "/learning", label: "Learning Hub", icon: Layers },
    { href: "/ai-tools", label: "AI Tools", icon: Bot },
    { href: "/cert-tracker", label: "Cert Tracker", icon: BadgeCheck },
    { href: "/tools-lab", label: "Tools Lab", icon: FlaskConical },
    { href: "/calculators", label: "Marketing Calculators", icon: Calculator },
    { href: "/store", label: "Premium Store", icon: ShoppingBag },
    { href: "/pricing", label: "Pricing", icon: DollarSign },
    { href: "/checkout", label: "Checkout", icon: ShoppingCart },
    { href: "/auth/login", label: "Sign In", icon: LogIn },
    { href: "/auth/register", label: "Register", icon: UserPlus },
    { href: "/account/profile", label: "My Account", icon: User },
    { href: "/admin", label: "Admin Panel", icon: Shield },
  ];

  return (
    <>
      <button 
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-card rounded-md border border-border"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-5 h-5 text-foreground" /> : <Menu className="w-5 h-5 text-foreground" />}
      </button>

      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-40 transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
        flex flex-col
      `}>
        <div className="p-6 border-b border-border">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4 border border-primary/30 shadow-[0_0_15px_rgba(124,58,237,0.3)]">
            <span className="text-xl font-bold text-primary">{siteConfig.personal.initials}</span>
          </div>
          <h2 className="text-xl font-bold text-foreground">{siteConfig.personal.name}</h2>
          <p className="text-sm text-muted-foreground">{siteConfig.personal.primaryTitle}</p>
        </div>

        <div className="flex-1 overflow-y-auto py-4 scrollbar-none">
          <nav className="space-y-1 px-3">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all
                  ${location === link.href ? 'bg-primary text-primary-foreground shadow-md' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}
                `}
                onClick={() => setIsOpen(false)}
              >
                <link.icon className={`w-4 h-4 ${location === link.href ? '' : 'opacity-70'}`} />
                <span className="text-sm font-medium">{link.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Sidebar />
      <main className="flex-1 md:ml-64 p-6 md:p-10 lg:p-12 overflow-x-hidden pt-16 md:pt-12">
        {children}
      </main>
    </div>
  );
}

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
  </div>
);

function Router() {
  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/skills" component={Skills} />
        <Route path="/services" component={Services} />
        <Route path="/portfolio" component={Portfolio} />
        <Route path="/analytics" component={Analytics} />
        <Route path="/meta-ads" component={MetaAds} />
        <Route path="/google-ads" component={GoogleAds} />
        <Route path="/kpi" component={KPI} />
        <Route path="/tracking" component={Tracking} />
        <Route path="/testimonials" component={Testimonials} />
        <Route path="/certifications" component={Certifications} />
        <Route path="/blog" component={Blog} />
        <Route path="/tools" component={Tools} />
        <Route path="/contact" component={Contact} />
        <Route path="/resume" component={Resume} />
        <Route path="/social" component={SocialHub} />
        <Route path="/courses" component={CoursesCenter} />
        <Route path="/library" component={DigitalLibrary} />
        <Route path="/learning" component={LearningHub} />
        <Route path="/ai-tools" component={AITools} />
        <Route path="/cert-tracker" component={CertificationTracker} />
        <Route path="/tools-lab" component={MarketingToolsLab} />
        <Route path="/calculators" component={Calculators} />
        <Route path="/store" component={PremiumStore} />
        <Route path="/pricing" component={Pricing} />
        <Route path="/checkout" component={Checkout} />
        <Route path="/auth/login" component={Login} />
        <Route path="/auth/register" component={Register} />
        <Route path="/auth/forgot-password" component={ForgotPassword} />
        <Route path="/account/profile" component={AccountProfile} />
        <Route path="/admin" component={Admin} />
        <Route component={NotFound} />
      </Switch>
      </Suspense>
    </Layout>
  );
}

function App() {
  return (
    <LanguageProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </LanguageProvider>
  );
}

export default App;
