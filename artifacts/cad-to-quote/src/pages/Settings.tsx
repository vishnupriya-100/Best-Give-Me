import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, Save, Check } from "lucide-react";

export default function Settings() {
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains("dark"));
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto space-y-8"
    >
      <div>
        <h1 className="text-3xl font-display font-bold text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your workspace preferences and quoting defaults.</p>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Appearance</h3>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Dark Mode</p>
              <p className="text-sm text-muted-foreground mt-1">Switch between light and dark themes.</p>
            </div>
            <button 
              onClick={() => setIsDark(!isDark)}
              className={`w-14 h-8 rounded-full flex items-center p-1 transition-colors ${isDark ? 'bg-primary justify-end' : 'bg-muted border border-border justify-start'}`}
            >
              <motion.div layout className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm">
                {isDark ? <Moon className="w-3.5 h-3.5 text-primary" /> : <Sun className="w-3.5 h-3.5 text-muted-foreground" />}
              </motion.div>
            </button>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Default Quote Parameters</h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Default Material</label>
              <select className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none text-foreground">
                <option>Aluminum 6061</option>
                <option>Steel 304</option>
                <option>Titanium</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Default Tolerance</label>
              <select className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none text-foreground">
                <option>Standard (±0.005")</option>
                <option>Tight (±0.001")</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Currency Format</label>
              <select className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none text-foreground">
                <option>USD ($)</option>
                <option>EUR (€)</option>
                <option>GBP (£)</option>
              </select>
            </div>
          </div>
        </div>
        <div className="p-4 border-t border-border bg-muted/20 flex justify-end">
          <button 
            onClick={handleSave}
            className="px-6 py-2.5 bg-primary text-primary-foreground font-medium rounded-xl hover:opacity-90 transition-all flex items-center"
          >
            {saved ? (
              <><Check className="w-4 h-4 mr-2" /> Saved</>
            ) : (
              <><Save className="w-4 h-4 mr-2" /> Save Settings</>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
