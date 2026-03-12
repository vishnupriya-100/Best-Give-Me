import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCard } from "@/components/UploadCard";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";

export default function Upload() {
  const [isUploading, setIsUploading] = useState(false);
  const navigate = useNavigate();

  const handleUploadStart = (file: File) => {
    setIsUploading(true);
    // Simulate AI analysis delay
    setTimeout(() => {
      navigate('/quote-results');
    }, 3500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-foreground mb-2">New Quote</h1>
        <p className="text-muted-foreground">Upload your 3D CAD model to receive an instant manufacturing cost estimation.</p>
      </div>

      <AnimatePresence mode="wait">
        {isUploading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
          >
            <LoadingSkeleton />
          </motion.div>
        ) : (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <UploadCard onUploadStart={handleUploadStart} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
