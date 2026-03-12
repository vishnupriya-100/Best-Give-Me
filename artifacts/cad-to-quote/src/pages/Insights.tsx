import { motion } from "framer-motion";
import { DFMSuggestionCard } from "@/components/DFMSuggestionCard";
import { DFM_SUGGESTIONS } from "@/data/mockData";
import { Lightbulb, Settings2, SlidersHorizontal } from "lucide-react";

export default function Insights() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="space-y-8 max-w-5xl mx-auto"
    >
      <div className="mb-4">
        <h1 className="text-3xl font-display font-bold text-foreground mb-2">DFM Insights</h1>
        <p className="text-muted-foreground">Design for Manufacturability analysis for <span className="font-medium text-foreground">bracket_v2.step</span></p>
      </div>

      <div className="bg-gradient-to-r from-card to-card border border-border rounded-2xl p-6 shadow-sm flex items-start gap-4">
        <div className="p-3 bg-accent/10 rounded-xl mt-1">
          <Lightbulb className="w-6 h-6 text-accent" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Cost Reduction Potential: $405.00</h3>
          <p className="text-sm text-muted-foreground">
            Our AI analysis engine has identified features that significantly drive up machining time. Applying these recommendations will update your quote instantly.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-lg text-foreground flex items-center">
            <Settings2 className="w-5 h-5 mr-2 text-muted-foreground" />
            Actionable Recommendations
          </h3>
          <span className="text-sm text-muted-foreground">{DFM_SUGGESTIONS.length} items</span>
        </div>
        
        {DFM_SUGGESTIONS.map((sugg, i) => (
          <motion.div 
            initial={{ opacity: 0, x: -10 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ delay: i * 0.1 }}
            key={sugg.id}
          >
            <DFMSuggestionCard {...sugg} />
          </motion.div>
        ))}
      </div>
      
      <div className="pt-8 flex justify-center">
        <button className="px-8 py-3 bg-secondary text-secondary-foreground font-semibold rounded-xl hover:bg-muted border border-border transition-all flex items-center">
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          Open What-If Simulator
        </button>
      </div>
    </motion.div>
  );
}
