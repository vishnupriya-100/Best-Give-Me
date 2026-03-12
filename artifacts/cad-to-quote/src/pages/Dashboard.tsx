import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FileText, TrendingDown, Clock, Activity, ArrowRight } from "lucide-react";
import { DASHBOARD_STATS, HISTORY_DATA } from "@/data/mockData";
import { formatCurrency, cn } from "@/lib/utils";

export default function Dashboard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground mb-2">Welcome back, Engineer</h1>
          <p className="text-muted-foreground">Here is an overview of your recent quotes and activity.</p>
        </div>
        <Link 
          to="/upload" 
          className="px-6 py-2.5 bg-primary text-primary-foreground font-medium rounded-xl hover:opacity-90 transition-all shadow-md shadow-primary/20 flex items-center w-fit"
        >
          New Quote
          <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-primary/10 rounded-lg"><FileText className="w-5 h-5 text-primary" /></div>
          </div>
          <p className="text-sm font-medium text-muted-foreground">Total Quotes</p>
          <h3 className="text-3xl font-bold text-foreground mt-1">{DASHBOARD_STATS.totalQuotes}</h3>
        </div>
        
        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-accent/10 rounded-lg"><Activity className="w-5 h-5 text-accent" /></div>
            <span className="text-xs font-medium text-green-500 flex items-center bg-green-500/10 px-2 py-1 rounded-md">
              <TrendingDown className="w-3 h-3 mr-1" /> 12%
            </span>
          </div>
          <p className="text-sm font-medium text-muted-foreground">Avg. Cost per Part</p>
          <h3 className="text-3xl font-bold text-foreground mt-1">{formatCurrency(DASHBOARD_STATS.avgCost)}</h3>
        </div>

        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-secondary rounded-lg"><Clock className="w-5 h-5 text-secondary-foreground" /></div>
          </div>
          <p className="text-sm font-medium text-muted-foreground">Quotes This Month</p>
          <h3 className="text-3xl font-bold text-foreground mt-1">{DASHBOARD_STATS.quotesThisMonth}</h3>
        </div>

        <div className="bg-gradient-to-br from-primary to-accent p-6 rounded-2xl shadow-lg shadow-primary/20 text-primary-foreground">
          <h3 className="text-lg font-semibold mb-2">Most Common</h3>
          <p className="text-4xl font-display font-bold mt-1 mb-4">{DASHBOARD_STATS.commonMaterial.split(' ')[0]}</p>
          <p className="text-sm opacity-80">Used in 65% of your recent projects</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <h3 className="font-semibold text-lg text-foreground">Recent Quotes</h3>
          <Link to="/history" className="text-sm text-primary hover:underline font-medium">View All</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-medium">Quote ID</th>
                <th className="px-6 py-4 font-medium">File Name</th>
                <th className="px-6 py-4 font-medium">Material</th>
                <th className="px-6 py-4 font-medium">Cost</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {HISTORY_DATA.slice(0, 3).map((row) => (
                <tr key={row.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground">{row.id}</td>
                  <td className="px-6 py-4 text-muted-foreground">{row.fileName}</td>
                  <td className="px-6 py-4 text-muted-foreground">{row.material}</td>
                  <td className="px-6 py-4 font-medium text-foreground">{formatCurrency(row.cost)}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium border",
                      row.status === "Completed" ? "bg-green-500/10 text-green-500 border-green-500/20" :
                      row.status === "In Production" ? "bg-primary/10 text-primary border-primary/20" :
                      "bg-muted text-muted-foreground border-border"
                    )}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
