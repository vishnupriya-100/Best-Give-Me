import { useState } from "react";
import { motion } from "framer-motion";
import { Sliders, RefreshCw } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function WhatIfSimulator() {
  const [material, setMaterial] = useState("Aluminum 6061");
  const [tolerance, setTolerance] = useState("Standard");
  const [quantity, setQuantity] = useState(10);
  
  // Fake calculation logic
  const baseCost = 800;
  const materialMultiplier = material === "Titanium Grade 5" ? 3.5 : material === "Steel 304" ? 1.5 : material === "Nylon 12 (PA12)" ? 0.8 : 1;
  const toleranceMultiplier = tolerance === "Tight" ? 1.4 : tolerance === "Loose" ? 0.85 : 1;
  const qtyDiscount = Math.max(0.4, 1 - (quantity * 0.005));
  
  const totalCost = baseCost * materialMultiplier * toleranceMultiplier * qtyDiscount;
  const unitCost = totalCost / Math.max(1, quantity);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <div>
        <h1 className="text-3xl font-display font-bold text-foreground mb-2">Cost Simulator</h1>
        <p className="text-muted-foreground">Adjust parameters to see how design choices impact the final price instantly.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <h3 className="font-semibold text-lg text-foreground mb-6 flex items-center">
              <Sliders className="w-5 h-5 mr-2 text-primary" />
              Adjust Parameters
            </h3>
            
            <div className="space-y-8">
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-foreground">Material</label>
                  <span className="text-sm text-primary font-medium">{material}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {["Aluminum 6061", "Steel 304", "Titanium Grade 5", "Nylon 12 (PA12)"].map(mat => (
                    <button
                      key={mat}
                      onClick={() => setMaterial(mat)}
                      className={`py-2 text-xs font-medium rounded-lg border transition-all ${
                        material === mat 
                          ? "bg-primary/10 border-primary text-primary" 
                          : "bg-background border-border text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      {mat.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-foreground">Tolerance Level</label>
                  <span className="text-sm text-primary font-medium">{tolerance}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {["Loose", "Standard", "Tight"].map(tol => (
                    <button
                      key={tol}
                      onClick={() => setTolerance(tol)}
                      className={`py-2 text-xs font-medium rounded-lg border transition-all ${
                        tolerance === tol 
                          ? "bg-primary/10 border-primary text-primary" 
                          : "bg-background border-border text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      {tol}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-4">
                  <label className="text-sm font-medium text-foreground">Production Volume</label>
                  <span className="text-sm text-primary font-medium">{quantity} units</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="1000" 
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>Prototype (1)</span>
                  <span>Low Vol (100)</span>
                  <span>Production (1k+)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 shadow-sm sticky top-24">
            <h3 className="font-semibold text-lg text-foreground mb-6">Live Estimate</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-end border-b border-primary/10 pb-4">
                <span className="text-muted-foreground text-sm">Unit Cost</span>
                <span className="text-2xl font-bold text-foreground">{formatCurrency(unitCost)}</span>
              </div>
              <div className="flex justify-between items-end pb-2">
                <span className="text-muted-foreground text-sm">Total Quote</span>
                <span className="text-4xl font-display font-bold text-primary">{formatCurrency(totalCost)}</span>
              </div>
            </div>

            <button className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center">
              <RefreshCw className="w-4 h-4 mr-2" />
              Update Original Quote
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
