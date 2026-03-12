import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Download, ChevronRight, CheckCircle2, Box } from "lucide-react";
import { CostBreakdownChart } from "@/components/CostBreakdownChart";
import { DETECTED_FEATURES } from "@/data/mockData";
import { formatCurrency } from "@/lib/utils";

export default function QuoteResults() {
  const totalCost = 1000; // Mock derived from COST_BREAKDOWN

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground mb-2">Quote Generated</h1>
          <div className="flex items-center text-sm text-muted-foreground space-x-2">
            <span className="flex items-center text-green-500"><CheckCircle2 className="w-4 h-4 mr-1"/> Analysis Complete</span>
            <span>•</span>
            <span>bracket_v2.step</span>
            <span>•</span>
            <span>ID: QT-1030</span>
          </div>
        </div>
        <button className="px-5 py-2.5 bg-card border border-border text-foreground font-medium rounded-xl hover:bg-muted transition-all shadow-sm flex items-center w-fit">
          <Download className="w-4 h-4 mr-2" />
          Export PDF
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gradient-to-r from-card to-card border border-border rounded-2xl p-8 flex flex-col md:flex-row justify-between items-center shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
            <div className="z-10 text-center md:text-left mb-6 md:mb-0">
              <p className="text-muted-foreground font-medium mb-1">Estimated Unit Cost (Qty: 10)</p>
              <h2 className="text-5xl font-display font-bold text-foreground">{formatCurrency(totalCost)}</h2>
              <p className="text-sm text-muted-foreground mt-2">Lead time: 5-7 business days</p>
            </div>
            <div className="z-10 flex gap-3">
              <button className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90 shadow-lg shadow-primary/20 transition-all">
                Proceed to Order
              </button>
            </div>
          </div>
          
          <CostBreakdownChart />
        </div>

        <div className="space-y-6">
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center mb-6">
              <Box className="w-5 h-5 text-primary mr-2" />
              <h3 className="font-semibold text-lg text-foreground">Detected Features</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-border/50">
                <span className="text-muted-foreground text-sm">Blind Holes</span>
                <span className="font-semibold text-foreground bg-muted px-2.5 py-0.5 rounded-md">{DETECTED_FEATURES.holes}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-border/50">
                <span className="text-muted-foreground text-sm">Deep Pockets</span>
                <span className="font-semibold text-foreground bg-muted px-2.5 py-0.5 rounded-md">{DETECTED_FEATURES.pockets}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-border/50">
                <span className="text-muted-foreground text-sm">Surface Complexity</span>
                <span className="font-semibold text-accent bg-accent/10 px-2.5 py-0.5 rounded-md">{DETECTED_FEATURES.surfaceFinishComplexity}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Machinability Score</span>
                <div className="flex items-center">
                  <span className="font-bold text-foreground">{DETECTED_FEATURES.geometryScore}</span>
                  <span className="text-muted-foreground text-xs ml-1">/ 10</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <h3 className="font-semibold text-lg text-foreground mb-2">Design Optimization</h3>
            <p className="text-sm text-muted-foreground mb-6">We found 5 ways to reduce the cost of this part by up to $405 total.</p>
            <Link 
              to="/insights"
              className="w-full px-4 py-3 bg-secondary text-secondary-foreground hover:bg-secondary/80 font-medium rounded-xl transition-all flex items-center justify-between group"
            >
              View DFM Insights
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
