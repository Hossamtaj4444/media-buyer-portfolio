import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Code, Activity, Server, Database } from "lucide-react";

export default function Tracking() {
  const pixels = [
    { name: "Meta Pixel", id: "123456789012345", status: "Active", events: "145K/day" },
    { name: "Google Tag Manager", id: "GTM-XXXXXXX", status: "Active", events: "280K/day" },
    { name: "GA4", id: "G-XXXXXXXXXX", status: "Active", events: "310K/day" },
    { name: "Conversions API", id: "CAPI_Server", status: "Active", events: "140K/day", matchRate: "8.5/10" },
    { name: "TikTok Pixel", id: "CXXXXXXX", status: "Warning", events: "45K/day", issue: "Add to Cart firing twice" },
  ];

  const events = [
    { name: "PageView", triggers: "Web", fires: "420,500", cpa: "-" },
    { name: "ViewContent", triggers: "Web, Server", fires: "185,200", cpa: "$0.15" },
    { name: "AddToCart", triggers: "Web, Server", fires: "42,150", cpa: "$1.85" },
    { name: "InitiateCheckout", triggers: "Web, Server", fires: "18,400", cpa: "$4.20" },
    { name: "AddPaymentInfo", triggers: "Web, Server", fires: "12,200", cpa: "$6.50" },
    { name: "Purchase", triggers: "Web, Server", fires: "4,200", cpa: "$18.50" },
    { name: "Lead", triggers: "Web", fires: "2,150", cpa: "$8.20" },
  ];

  const codeSnippet = `
<!-- Meta Pixel Code -->
<script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', 'YOUR_PIXEL_ID');
  fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none"
  src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID&ev=PageView&noscript=1"
/></noscript>
<!-- End Meta Pixel Code -->
  `.trim();

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold text-foreground">Pixel & Tracking</h1>
        <p className="text-muted-foreground">Data architecture and event configurations.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pixels.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`p-6 rounded-xl border backdrop-blur-md ${p.status === 'Active' ? 'bg-card/50 border-border' : 'bg-red-500/5 border-red-500/30'}`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                {p.name.includes('Server') || p.name.includes('CAPI') ? <Server className="w-5 h-5 text-primary" /> : <Code className="w-5 h-5 text-blue-500" />}
                <h3 className="font-bold">{p.name}</h3>
              </div>
              {p.status === 'Active' ? (
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-500" />
              )}
            </div>
            <div className="text-xs font-mono text-muted-foreground mb-4 bg-secondary p-2 rounded">{p.id}</div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Events: <span className="font-bold text-foreground">{p.events}</span></span>
              {p.matchRate && <span className="text-muted-foreground">Match: <span className="font-bold text-green-400">{p.matchRate}</span></span>}
            </div>
            {p.issue && <div className="mt-2 text-xs text-red-400 font-medium bg-red-500/10 p-2 rounded border border-red-500/20">{p.issue}</div>}
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 p-6 rounded-xl bg-card border border-border backdrop-blur-md overflow-x-auto"
        >
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><Activity className="w-5 h-5 text-primary" /> Event Diagnostics (Last 7 Days)</h3>
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase border-b border-border/50">
              <tr>
                <th className="px-4 py-3">Event Name</th>
                <th className="px-4 py-3">Triggers</th>
                <th className="px-4 py-3">Total Fires</th>
                <th className="px-4 py-3 text-right">Blended CPA</th>
              </tr>
            </thead>
            <tbody>
              {events.map((e, idx) => (
                <tr key={idx} className="border-b border-border/20 hover:bg-secondary/20">
                  <td className="px-4 py-3 font-mono text-blue-400">{e.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{e.triggers}</td>
                  <td className="px-4 py-3 font-bold">{e.fires}</td>
                  <td className="px-4 py-3 text-right font-medium">{e.cpa}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-6 rounded-xl bg-card border border-border backdrop-blur-md flex flex-col"
        >
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Database className="w-5 h-5 text-accent" /> Base Pixel Code</h3>
          <div className="flex-grow bg-[#0d0d0d] rounded-lg border border-border/50 p-4 overflow-x-auto font-mono text-xs text-green-400">
            <pre><code>{codeSnippet}</code></pre>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
