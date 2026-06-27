import { motion } from "framer-motion";
import { useState } from "react";
import { Calculator as CalcIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Tools() {
  // States for ROAS Calc
  const [roasRev, setRoasRev] = useState(50000);
  const [roasSpend, setRoasSpend] = useState(10000);

  // States for ROI Calc
  const [roiRev, setRoiRev] = useState(50000);
  const [roiCost, setRoiCost] = useState(15000);

  // States for CPA Calc
  const [cpaSpend, setCpaSpend] = useState(5000);
  const [cpaConv, setCpaConv] = useState(125);

  // States for CTR Calc
  const [ctrClicks, setCtrClicks] = useState(250);
  const [ctrImp, setCtrImp] = useState(10000);

  // States for Budget Calc
  const [budgCpa, setBudgCpa] = useState(45);
  const [budgTarget, setBudgTarget] = useState(100);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold text-foreground">Media Buying Tools</h1>
        <p className="text-muted-foreground">Quick calculators for essential metrics.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card/50 border border-border rounded-2xl p-6 backdrop-blur-md"
      >
        <Tabs defaultValue="roas" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 bg-secondary/50 mb-8 h-auto p-2 gap-2">
            <TabsTrigger value="roas" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2">ROAS</TabsTrigger>
            <TabsTrigger value="roi" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2">ROI</TabsTrigger>
            <TabsTrigger value="cpa" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2">CPA</TabsTrigger>
            <TabsTrigger value="ctr" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2">CTR</TabsTrigger>
            <TabsTrigger value="budget" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2">Budget</TabsTrigger>
          </TabsList>

          <TabsContent value="roas" className="space-y-6 mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Total Revenue ($)</Label>
                  <Input type="number" value={roasRev} onChange={(e) => setRoasRev(Number(e.target.value))} className="bg-secondary/50" />
                </div>
                <div className="space-y-2">
                  <Label>Ad Spend ($)</Label>
                  <Input type="number" value={roasSpend} onChange={(e) => setRoasSpend(Number(e.target.value))} className="bg-secondary/50" />
                </div>
              </div>
              <div className="flex flex-col items-center justify-center p-8 bg-secondary/30 rounded-xl border border-border">
                <div className="text-sm text-muted-foreground mb-2">Return on Ad Spend</div>
                <div className="text-5xl font-bold text-primary drop-shadow-[0_0_15px_rgba(124,58,237,0.5)]">
                  {roasSpend > 0 ? (roasRev / roasSpend).toFixed(2) : 0}x
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="roi" className="space-y-6 mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Total Revenue ($)</Label>
                  <Input type="number" value={roiRev} onChange={(e) => setRoiRev(Number(e.target.value))} className="bg-secondary/50" />
                </div>
                <div className="space-y-2">
                  <Label>Total Costs ($)</Label>
                  <Input type="number" value={roiCost} onChange={(e) => setRoiCost(Number(e.target.value))} className="bg-secondary/50" />
                </div>
              </div>
              <div className="flex flex-col items-center justify-center p-8 bg-secondary/30 rounded-xl border border-border">
                <div className="text-sm text-muted-foreground mb-2">Return on Investment</div>
                <div className="text-5xl font-bold text-green-500 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                  {roiCost > 0 ? (((roiRev - roiCost) / roiCost) * 100).toFixed(1) : 0}%
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="cpa" className="space-y-6 mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Ad Spend ($)</Label>
                  <Input type="number" value={cpaSpend} onChange={(e) => setCpaSpend(Number(e.target.value))} className="bg-secondary/50" />
                </div>
                <div className="space-y-2">
                  <Label>Total Conversions</Label>
                  <Input type="number" value={cpaConv} onChange={(e) => setCpaConv(Number(e.target.value))} className="bg-secondary/50" />
                </div>
              </div>
              <div className="flex flex-col items-center justify-center p-8 bg-secondary/30 rounded-xl border border-border">
                <div className="text-sm text-muted-foreground mb-2">Cost Per Acquisition</div>
                <div className="text-5xl font-bold text-foreground">
                  ${cpaConv > 0 ? (cpaSpend / cpaConv).toFixed(2) : 0}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="ctr" className="space-y-6 mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Total Clicks</Label>
                  <Input type="number" value={ctrClicks} onChange={(e) => setCtrClicks(Number(e.target.value))} className="bg-secondary/50" />
                </div>
                <div className="space-y-2">
                  <Label>Total Impressions</Label>
                  <Input type="number" value={ctrImp} onChange={(e) => setCtrImp(Number(e.target.value))} className="bg-secondary/50" />
                </div>
              </div>
              <div className="flex flex-col items-center justify-center p-8 bg-secondary/30 rounded-xl border border-border">
                <div className="text-sm text-muted-foreground mb-2">Click-Through Rate</div>
                <div className="text-5xl font-bold text-blue-500">
                  {ctrImp > 0 ? ((ctrClicks / ctrImp) * 100).toFixed(2) : 0}%
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="budget" className="space-y-6 mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Target CPA ($)</Label>
                  <Input type="number" value={budgCpa} onChange={(e) => setBudgCpa(Number(e.target.value))} className="bg-secondary/50" />
                </div>
                <div className="space-y-2">
                  <Label>Target Conversions</Label>
                  <Input type="number" value={budgTarget} onChange={(e) => setBudgTarget(Number(e.target.value))} className="bg-secondary/50" />
                </div>
              </div>
              <div className="flex flex-col items-center justify-center p-8 bg-secondary/30 rounded-xl border border-border">
                <div className="text-sm text-muted-foreground mb-2">Required Budget</div>
                <div className="text-5xl font-bold text-accent drop-shadow-[0_0_15px_rgba(217,70,239,0.5)]">
                  ${(budgCpa * budgTarget).toLocaleString()}
                </div>
              </div>
            </div>
          </TabsContent>

        </Tabs>
      </motion.div>
    </div>
  );
}
