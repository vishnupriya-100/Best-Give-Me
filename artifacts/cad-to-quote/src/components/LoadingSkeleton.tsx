import { motion } from "framer-motion";

export function LoadingSkeleton() {
  return (
    <div className="w-full h-[60vh] flex flex-col items-center justify-center bg-card rounded-2xl border border-border shadow-sm">
      <div className="relative w-32 h-32 mb-8">
        <motion.div 
          className="absolute inset-0 border-4 border-muted rounded-full"
        />
        <motion.div 
          className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent border-l-transparent"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div 
            className="w-16 h-16 bg-primary/20 rounded-xl rotate-45 border border-primary/40 backdrop-blur-sm"
            animate={{ scale: [1, 1.1, 1], rotate: [45, 135, 225, 315, 405] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
      
      <motion.h3 
        className="text-xl font-display font-bold text-foreground mb-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Analyzing Geometry...
      </motion.h3>
      
      <motion.p 
        className="text-muted-foreground text-sm mb-8"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Running DFM checks and calculating toolpaths
      </motion.p>
      
      <div className="w-64 space-y-3">
        <motion.div 
          className="h-2 bg-primary/20 rounded-full overflow-hidden"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
        >
          <motion.div className="h-full bg-primary" animate={{ width: ["0%", "100%"] }} transition={{ duration: 2.5, ease: "easeOut" }} />
        </motion.div>
        <motion.div 
          className="h-2 bg-accent/20 rounded-full overflow-hidden"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
        >
          <motion.div className="h-full bg-accent" animate={{ width: ["0%", "100%"] }} transition={{ duration: 2, ease: "easeOut", delay: 0.5 }} />
        </motion.div>
      </div>
    </div>
  );
}
