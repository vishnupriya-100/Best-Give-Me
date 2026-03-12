import { motion } from "framer-motion";
import { Search, Filter, MoreHorizontal } from "lucide-react";
import { HISTORY_DATA } from "@/data/mockData";
import { formatCurrency, cn } from "@/lib/utils";

export default function History() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-display font-bold text-foreground mb-2">Quote History</h1>
        <p className="text-muted-foreground">View and manage all past manufacturing quotes and active orders.</p>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-4 border-b border-border flex flex-col sm:flex-row justify-between items-center gap-4 bg-muted/20">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search by ID or file name..." 
              className="w-full bg-background border border-border rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-foreground"
            />
          </div>
          <button className="w-full sm:w-auto px-4 py-2 bg-background border border-border text-foreground text-sm font-medium rounded-xl hover:bg-muted transition-all flex items-center justify-center">
            <Filter className="w-4 h-4 mr-2" />
            Filter Status
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-medium">Quote ID / Date</th>
                <th className="px-6 py-4 font-medium">File Name</th>
                <th className="px-6 py-4 font-medium">Material</th>
                <th className="px-6 py-4 font-medium">Qty</th>
                <th className="px-6 py-4 font-medium">Cost</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {HISTORY_DATA.map((row) => (
                <tr key={row.id} className="hover:bg-muted/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-medium text-foreground">{row.id}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{row.date}</div>
                  </td>
                  <td className="px-6 py-4 font-medium text-foreground">{row.fileName}</td>
                  <td className="px-6 py-4 text-muted-foreground">{row.material}</td>
                  <td className="px-6 py-4 text-muted-foreground">{row.quantity}</td>
                  <td className="px-6 py-4 font-semibold text-foreground">{formatCurrency(row.cost)}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium border inline-flex",
                      row.status === "Completed" ? "bg-green-500/10 text-green-500 border-green-500/20" :
                      row.status === "In Production" ? "bg-primary/10 text-primary border-primary/20" :
                      "bg-muted text-muted-foreground border-border"
                    )}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-border bg-muted/20 flex items-center justify-between text-sm text-muted-foreground">
          <span>Showing 1 to 7 of 24 entries</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 bg-background border border-border rounded-md hover:bg-muted disabled:opacity-50" disabled>Prev</button>
            <button className="px-3 py-1 bg-primary text-primary-foreground rounded-md">1</button>
            <button className="px-3 py-1 bg-background border border-border rounded-md hover:bg-muted">2</button>
            <button className="px-3 py-1 bg-background border border-border rounded-md hover:bg-muted">Next</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
