import { motion } from "framer-motion";
import { Download, Printer, Mail, MapPin, Globe } from "lucide-react";
import { SiLinkedin } from "react-icons/si";

export default function Resume() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex justify-between items-center print:hidden">
        <h1 className="text-4xl font-bold text-foreground">Curriculum Vitae</h1>
        <div className="flex gap-4">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-secondary-foreground border border-border hover:bg-secondary/80 transition-colors font-medium"
          >
            <Printer className="w-4 h-4" /> Print
          </button>
          <a 
            href="#"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
          >
            <Download className="w-4 h-4" /> Download PDF
          </a>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border p-12 rounded-2xl print:p-0 print:border-none print:bg-transparent"
      >
        {/* Header */}
        <div className="border-b border-border/50 pb-8 mb-8">
          <h1 className="text-5xl font-black text-foreground mb-2">Alex Media Pro</h1>
          <h2 className="text-2xl text-primary font-medium mb-6">Senior Media Buyer & Performance Marketer</h2>
          
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1"><Mail className="w-4 h-4" /> alex@mediapro.com</div>
            <div className="flex items-center gap-1"><Globe className="w-4 h-4" /> mediapro.com</div>
            <div className="flex items-center gap-1"><MapPin className="w-4 h-4" /> New York, NY</div>
            <div className="flex items-center gap-1"><SiLinkedin className="w-4 h-4" /> linkedin.com/in/alexmediapro</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            <section>
              <h3 className="text-xl font-bold text-foreground mb-4 uppercase tracking-wider text-primary">Professional Summary</h3>
              <p className="text-muted-foreground leading-relaxed">
                Data-driven Senior Media Buyer with 6+ years of experience managing $50M+ in ad spend across Meta, Google, and TikTok. Proven track record of scaling direct-to-consumer and SaaS brands to 8-figures through advanced campaign structuring, deep data analysis, and conversion rate optimization.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-foreground mb-6 uppercase tracking-wider text-primary">Experience</h3>
              
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-lg font-bold text-foreground">Independent Consultant</h4>
                      <div className="text-primary font-medium">Elite Performance Marketing</div>
                    </div>
                    <div className="text-sm text-muted-foreground">2022 - Present</div>
                  </div>
                  <ul className="list-disc list-outside ml-4 text-muted-foreground space-y-2 mt-3">
                    <li>Manage $2M+ monthly ad spend across a portfolio of 8 enterprise clients.</li>
                    <li>Scaled a flagship e-commerce client from $100k/mo to $500k/mo revenue while maintaining a 4.5x blended ROAS.</li>
                    <li>Implement advanced server-side tracking architectures (CAPI, GA4) to recover up to 30% of lost signal post-iOS 14.5.</li>
                    <li>Develop and execute comprehensive cross-channel acquisition strategies utilizing Meta, Google Search/PMax, and TikTok.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-lg font-bold text-foreground">Senior Media Buyer</h4>
                      <div className="text-primary font-medium">GrowthScale Agency</div>
                    </div>
                    <div className="text-sm text-muted-foreground">2020 - 2022</div>
                  </div>
                  <ul className="list-disc list-outside ml-4 text-muted-foreground space-y-2 mt-3">
                    <li>Lead buyer for the agency's top-tier accounts, directly responsible for $15M in annual spend.</li>
                    <li>Trained and mentored a team of 4 junior media buyers in campaign architecture and optimization logic.</li>
                    <li>Pioneered the agency's dynamic creative testing framework, reducing average CPA by 22% across the agency portfolio.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-lg font-bold text-foreground">Digital Marketing Specialist</h4>
                      <div className="text-primary font-medium">Lumina Tech</div>
                    </div>
                    <div className="text-sm text-muted-foreground">2018 - 2020</div>
                  </div>
                  <ul className="list-disc list-outside ml-4 text-muted-foreground space-y-2 mt-3">
                    <li>Built the in-house paid acquisition department from the ground up.</li>
                    <li>Grew monthly recurring revenue (MRR) by 150% in 18 months through targeted LinkedIn and Google Search campaigns.</li>
                  </ul>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar Content */}
          <div className="space-y-8">
            <section>
              <h3 className="text-xl font-bold text-foreground mb-4 uppercase tracking-wider text-primary">Core Competencies</h3>
              <div className="flex flex-wrap gap-2">
                {["Meta Ads", "Google Ads", "TikTok Ads", "GA4", "Google Tag Manager", "Server-Side Tracking", "CRO", "Copywriting", "Looker Studio", "Excel/Sheets", "Media Planning", "Budget Forecasting"].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-md text-sm font-medium border border-border">
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xl font-bold text-foreground mb-4 uppercase tracking-wider text-primary">Certifications</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex flex-col">
                  <span className="font-bold text-foreground">Meta Blueprint</span>
                  <span className="text-sm">Certified Media Buying Professional</span>
                </li>
                <li className="flex flex-col">
                  <span className="font-bold text-foreground">Google Skillshop</span>
                  <span className="text-sm">Search & Measurement Certified</span>
                </li>
                <li className="flex flex-col">
                  <span className="font-bold text-foreground">TikTok Academy</span>
                  <span className="text-sm">Performance Pro</span>
                </li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-bold text-foreground mb-4 uppercase tracking-wider text-primary">Education</h3>
              <div className="text-muted-foreground">
                <div className="font-bold text-foreground">B.S. Marketing</div>
                <div>University of Business</div>
                <div className="text-sm mt-1">2014 - 2018</div>
              </div>
            </section>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
