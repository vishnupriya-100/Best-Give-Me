import { AlertTriangle, CheckCircle, Info } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface DFMSuggestionCardProps {
  title: string;
  description: string;
  savings: number;
  severity: string;
}

export function DFMSuggestionCard({ title, description, savings, severity }: DFMSuggestionCardProps) {
  const isHigh = severity === "High";
  const isMedium = severity === "Medium";
  
  return (
    <div className="bg-card border border-border hover:border-primary/50 hover:shadow-md transition-all duration-300 rounded-xl p-5 flex flex-col sm:flex-row gap-4">
      <div className="flex-shrink-0 mt-1">
        {isHigh ? (
          <AlertTriangle className="w-6 h-6 text-destructive" />
        ) : isMedium ? (
          <Info className="w-6 h-6 text-accent" />
        ) : (
          <CheckCircle className="w-6 h-6 text-green-500" />
        )}
      </div>
      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-3 mb-2">
          <h4 className="font-semibold text-foreground">{title}</h4>
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${
            isHigh ? "bg-destructive/10 text-destructive border-destructive/20" : 
            isMedium ? "bg-accent/10 text-accent border-accent/20" : 
            "bg-green-500/10 text-green-500 border-green-500/20"
          }`}>
            {severity} Impact
          </span>
        </div>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm">
            <span className="text-muted-foreground mr-2">Potential Savings:</span>
            <span className="font-semibold text-green-500">{formatCurrency(savings)}</span>
          </div>
          <button className="text-sm font-medium text-primary hover:underline">Apply Fix</button>
        </div>
      </div>
    </div>
  );
}
