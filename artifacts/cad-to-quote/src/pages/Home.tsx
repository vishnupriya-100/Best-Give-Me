import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Cpu, Layers, DollarSign } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden flex-1 flex flex-col justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-30 md:opacity-50 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/80 to-background"></div>
        </div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6 inline-block">
              AutoQuote AI Engine 2.0
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground tracking-tight mb-6 leading-tight">
              Instant Manufacturing <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Cost Estimation</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Upload 3D CAD models. Our AI instantly analyzes geometry, detects features, applies DFM rules, and generates production-ready quotes in seconds.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/upload" 
                className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center"
              >
                Start New Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link 
                to="/dashboard" 
                className="w-full sm:w-auto px-8 py-4 bg-card border border-border text-foreground rounded-xl font-semibold hover:bg-muted transition-all duration-300 flex items-center justify-center"
              >
                View Demo Dashboard
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-background relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-2xl p-8 shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Cpu className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">AI Feature Recognition</h3>
              <p className="text-muted-foreground leading-relaxed">
                Automatically identifies holes, pockets, fillets, and complex surfaces from STEP/STL files without manual input.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="bg-card border border-border rounded-2xl p-8 shadow-sm hover:shadow-md hover:accent/30 transition-all"
            >
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <DollarSign className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Transparent Breakdown</h3>
              <p className="text-muted-foreground leading-relaxed">
                Get exact cost allocations for material, setup, machining time, and overhead directly from CAD analysis.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
              className="bg-card border border-border rounded-2xl p-8 shadow-sm hover:shadow-md hover:border-green-500/30 transition-all"
            >
              <div className="w-14 h-14 bg-green-500/10 rounded-xl flex items-center justify-center mb-6">
                <Layers className="w-7 h-7 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Design Optimization</h3>
              <p className="text-muted-foreground leading-relaxed">
                Instant Design for Manufacturability (DFM) feedback highlights costly features and suggests cost-saving changes.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
