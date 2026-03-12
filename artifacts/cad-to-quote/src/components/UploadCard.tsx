import { useState, useCallback } from "react";
import { UploadCloud, File as FileIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface UploadCardProps {
  onUploadStart: (file: File) => void;
}

export function UploadCard({ onUploadStart }: UploadCardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="w-full">
      <div 
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={cn(
          "w-full rounded-2xl border-2 border-dashed p-10 transition-all duration-200 flex flex-col items-center justify-center bg-card",
          isDragging ? "border-primary bg-primary/5 scale-[1.01]" : "border-border hover:border-primary/50",
          file ? "pb-6 pt-8" : "py-16"
        )}
      >
        {file ? (
          <div className="w-full max-w-md bg-background border border-border rounded-xl p-4 flex items-center justify-between mb-8 shadow-sm">
            <div className="flex items-center overflow-hidden">
              <div className="p-3 bg-primary/10 rounded-lg mr-4">
                <FileIcon className="w-6 h-6 text-primary" />
              </div>
              <div className="truncate">
                <p className="font-semibold text-sm text-foreground truncate">{file.name}</p>
                <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB • .STEP format</p>
              </div>
            </div>
            <button 
              onClick={() => setFile(null)}
              className="p-2 hover:bg-muted rounded-full text-muted-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <>
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 shadow-inner">
              <UploadCloud className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-display font-semibold text-xl mb-2 text-foreground">Upload 3D Model</h3>
            <p className="text-muted-foreground text-sm mb-6 text-center max-w-sm">
              Drag and drop your CAD file here, or click to browse. Supports .STEP, .STL, and .IGES up to 50MB.
            </p>
          </>
        )}

        {!file && (
          <label className="cursor-pointer">
            <span className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
              Select File
            </span>
            <input 
              type="file" 
              className="hidden" 
              accept=".step,.stp,.stl,.iges,.igs" 
              onChange={handleFileChange} 
            />
          </label>
        )}
      </div>

      {file && (
        <div className="mt-8 bg-card border border-border rounded-2xl p-6 shadow-sm">
          <h4 className="font-semibold text-lg mb-4 text-foreground">Configure Parameters</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Material</label>
              <select className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all">
                <option>Aluminum 6061</option>
                <option>Steel 304</option>
                <option>Titanium Grade 5</option>
                <option>Nylon 12 (PA12)</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Quantity</label>
              <input type="number" defaultValue={10} className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Tolerance</label>
              <select className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all">
                <option>Standard (±0.005")</option>
                <option>Tight (±0.001")</option>
                <option>Loose (±0.010")</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Surface Finish</label>
              <select className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all">
                <option>As Machined (Ra 63)</option>
                <option>Smooth (Ra 32)</option>
                <option>Bead Blast</option>
                <option>Anodize (Clear/Color)</option>
              </select>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button 
              onClick={() => onUploadStart(file)}
              className="px-8 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-primary/25 flex items-center"
            >
              Generate AI Quote
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
